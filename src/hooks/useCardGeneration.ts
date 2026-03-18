import { useState, useCallback } from 'react';
import type { CardData } from '@/types/card';
import { useWizardStore } from '@/store/useWizardStore';
import { useCardStore } from '@/store/useCardStore';
import { imageToBase64, generateId } from '@/utils/imageUtils';
import { generateCard } from '@/services/cardService';

interface UseCardGenerationReturn {
  generate: () => Promise<void>;
  isGenerating: boolean;
  progress: string;
  error: string | null;
  generatedCard: CardData | null;
}

export function useCardGeneration(): UseCardGenerationReturn {
  const [isGenerating, setIsGenerating] = useState(false);
  const [progress, setProgress] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [generatedCard, setGeneratedCard] = useState<CardData | null>(null);

  const { photoUri, playerInfo, stats, style } = useWizardStore();
  const addCard = useCardStore((state) => state.addCard);

  const generate = useCallback(async () => {
    if (!photoUri || !playerInfo || !stats || !style) {
      setError('Missing required card data. Please complete all wizard steps.');
      return;
    }

    setIsGenerating(true);
    setError(null);
    setGeneratedCard(null);

    try {
      setProgress('Preparing your photo...');
      console.log('[CardGen] Starting generation...');
      console.log('[CardGen] PhotoUri:', photoUri?.substring(0, 50));
      const photoBase64 = await imageToBase64(photoUri);
      console.log('[CardGen] Base64 length:', photoBase64.length);

      setProgress('Removing background...');
      // Brief pause so the user sees the progress step
      await new Promise((resolve) => setTimeout(resolve, 500));

      setProgress('Generating card art...');
      const { imageUrl } = await generateCard({
        photoBase64,
        playerInfo,
        stats,
        style,
      });

      setProgress('Finalizing your card...');
      const card: CardData = {
        id: generateId(),
        playerInfo,
        stats,
        style,
        photoUri,
        generatedImageUrl: imageUrl,
        createdAt: Date.now(),
      };

      await addCard(card);
      setGeneratedCard(card);
      setProgress('');
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'An unexpected error occurred';
      setError(message);
      setProgress('');
    } finally {
      setIsGenerating(false);
    }
  }, [photoUri, playerInfo, stats, style, addCard]);

  return {
    generate,
    isGenerating,
    progress,
    error,
    generatedCard,
  };
}

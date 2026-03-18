import { useState, useCallback } from 'react';
import type { RefObject } from 'react';
import { captureRef } from 'react-native-view-shot';
import * as Sharing from 'expo-sharing';
import * as MediaLibrary from 'expo-media-library';

interface UseShareCardReturn {
  shareCard: (viewRef: RefObject<any>) => Promise<void>;
  saveCardToLibrary: (viewRef: RefObject<any>) => Promise<void>;
  isSaving: boolean;
}

export function useShareCard(): UseShareCardReturn {
  const [isSaving, setIsSaving] = useState(false);

  const shareCard = useCallback(async (viewRef: RefObject<any>) => {
    setIsSaving(true);
    try {
      const uri = await captureRef(viewRef, {
        format: 'png',
        quality: 1,
      });

      const isAvailable = await Sharing.isAvailableAsync();
      if (!isAvailable) {
        throw new Error('Sharing is not available on this device');
      }

      await Sharing.shareAsync(uri, {
        mimeType: 'image/png',
        dialogTitle: 'Share your trading card',
      });
    } catch (error) {
      console.error('Failed to share card:', error);
      throw error;
    } finally {
      setIsSaving(false);
    }
  }, []);

  const saveCardToLibrary = useCallback(async (viewRef: RefObject<any>) => {
    setIsSaving(true);
    try {
      const { status } = await MediaLibrary.requestPermissionsAsync();
      if (status !== 'granted') {
        throw new Error(
          'Permission to access media library was denied. Please grant access in your device settings.'
        );
      }

      const uri = await captureRef(viewRef, {
        format: 'png',
        quality: 1,
      });

      await MediaLibrary.saveToLibraryAsync(uri);
    } catch (error) {
      console.error('Failed to save card to library:', error);
      throw error;
    } finally {
      setIsSaving(false);
    }
  }, []);

  return {
    shareCard,
    saveCardToLibrary,
    isSaving,
  };
}

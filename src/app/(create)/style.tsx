import React from 'react';
import { ScrollView, Text, View } from 'react-native';
import { router } from 'expo-router';
import { useWizardStore } from '@/store/useWizardStore';
import StylePicker from '@/components/card/StylePicker';
import CardFrame from '@/components/card/CardFrame';
import Button from '@/components/ui/Button';
import type { CardData } from '@/types/card';

export default function StyleStep() {
  const style = useWizardStore((s) => s.style);
  const setStyle = useWizardStore((s) => s.setStyle);
  const nextStep = useWizardStore((s) => s.nextStep);
  const prevStep = useWizardStore((s) => s.prevStep);
  const photoUri = useWizardStore((s) => s.photoUri);
  const playerInfo = useWizardStore((s) => s.playerInfo);
  const stats = useWizardStore((s) => s.stats);

  const handleGenerate = () => {
    nextStep();
    router.push('/(create)/generating');
  };

  const handleBack = () => {
    prevStep();
    router.back();
  };

  // Build a preview card from wizard data
  const previewCard: CardData | null =
    style && playerInfo && stats && photoUri
      ? {
          id: 'preview',
          playerInfo,
          stats,
          style,
          photoUri,
          generatedImageUrl: null,
          createdAt: Date.now(),
        }
      : null;

  return (
    <View className="flex-1 bg-zinc-950">
      <ScrollView
        className="flex-1 px-5"
        contentContainerStyle={{ paddingTop: 24, paddingBottom: 24 }}
        showsVerticalScrollIndicator={false}
      >
        <Text className="text-white text-2xl font-bold mb-2">
          Card Style
        </Text>
        <Text className="text-zinc-400 text-base mb-8">
          Pick a style for your trading card.
        </Text>

        <StylePicker selectedStyle={style} onSelectStyle={setStyle} />

        {/* Card Preview */}
        {previewCard && (
          <View className="mt-8 items-center">
            <Text className="text-zinc-400 text-sm mb-4">Preview</Text>
            <CardFrame card={previewCard} size="md" />
          </View>
        )}
      </ScrollView>

      {/* Bottom Buttons */}
      <View className="flex-row gap-3 px-5 pb-8">
        <Button
          title="Back"
          onPress={handleBack}
          variant="secondary"
          size="lg"
          className="flex-1"
        />
        <Button
          title="Generate Card"
          onPress={handleGenerate}
          disabled={!style}
          size="lg"
          className="flex-1"
        />
      </View>
    </View>
  );
}

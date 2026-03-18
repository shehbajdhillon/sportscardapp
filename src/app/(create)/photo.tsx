import React from 'react';
import { Text, View } from 'react-native';
import { router } from 'expo-router';
import { useWizardStore } from '@/store/useWizardStore';
import PhotoUploader from '@/components/wizard/PhotoUploader';
import Button from '@/components/ui/Button';

export default function PhotoStep() {
  const photoUri = useWizardStore((s) => s.photoUri);
  const setPhotoUri = useWizardStore((s) => s.setPhotoUri);
  const nextStep = useWizardStore((s) => s.nextStep);

  const handleNext = () => {
    nextStep();
    router.push('/(create)/player-info');
  };

  return (
    <View className="flex-1 bg-zinc-950 px-5">
      <View className="flex-1 pt-6">
        <Text className="text-white text-2xl font-bold mb-2">
          Player Photo
        </Text>
        <Text className="text-zinc-400 text-base mb-8">
          Upload a photo of the player for your trading card.
        </Text>

        <PhotoUploader photoUri={photoUri} onPhotoSelected={setPhotoUri} />
      </View>

      <View className="pb-8">
        <Button
          title="Next"
          onPress={handleNext}
          disabled={!photoUri}
          size="lg"
          className="w-full"
        />
      </View>
    </View>
  );
}

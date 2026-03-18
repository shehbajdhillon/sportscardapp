import React from 'react';
import { Pressable, View } from 'react-native';
import { Stack, router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useWizardStore } from '@/store/useWizardStore';
import ProgressBar from '@/components/ui/ProgressBar';

export default function CreateLayout() {
  const currentStep = useWizardStore((s) => s.currentStep);
  const insets = useSafeAreaInsets();

  return (
    <View className="flex-1 bg-zinc-950" style={{ paddingTop: insets.top }}>
      {/* Header with close button and progress bar */}
      <View className="px-4 pt-3 pb-2">
        <Pressable
          onPress={() => router.back()}
          className="self-start p-2 -ml-2 mb-2 active:opacity-60"
        >
          <Ionicons name="close" size={24} color="#A1A1AA" />
        </Pressable>
        <ProgressBar currentStep={currentStep} totalSteps={4} />
      </View>

      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: '#09090B' },
          animation: 'slide_from_right',
        }}
      >
        <Stack.Screen name="photo" />
        <Stack.Screen name="player-info" />
        <Stack.Screen name="stats" />
        <Stack.Screen name="style" />
        <Stack.Screen
          name="generating"
          options={{ gestureEnabled: false }}
        />
      </Stack>
    </View>
  );
}

import React, { useEffect, useRef } from 'react';
import { ActivityIndicator, Text, View } from 'react-native';
import { router } from 'expo-router';
import { useCardGeneration } from '@/hooks/useCardGeneration';
import Button from '@/components/ui/Button';

export default function GeneratingScreen() {
  const { generate, isGenerating, progress, error, generatedCard } =
    useCardGeneration();
  const hasStarted = useRef(false);

  useEffect(() => {
    if (!hasStarted.current) {
      hasStarted.current = true;
      generate();
    }
  }, []);

  useEffect(() => {
    if (generatedCard) {
      router.replace(`/card/${generatedCard.id}`);
    }
  }, [generatedCard]);

  const handleRetry = () => {
    hasStarted.current = false;
    generate();
  };

  return (
    <View className="flex-1 bg-zinc-950 items-center justify-center px-8">
      {error ? (
        /* Error State */
        <View className="items-center">
          <View className="bg-red-950 rounded-full p-5 mb-6">
            <Text className="text-red-400 text-4xl">!</Text>
          </View>
          <Text className="text-zinc-100 text-xl font-semibold mb-2 text-center">
            Generation Failed
          </Text>
          <Text className="text-zinc-400 text-base text-center mb-8">
            {error}
          </Text>
          <Button title="Try Again" onPress={handleRetry} size="lg" />
        </View>
      ) : (
        /* Loading State */
        <View className="items-center">
          <ActivityIndicator size="large" color="#7C3AED" className="mb-8" />
          <Text className="text-zinc-100 text-xl font-semibold mb-3">
            Creating your card
          </Text>
          {progress ? (
            <Text className="text-zinc-400 text-base text-center">
              {progress}
            </Text>
          ) : null}
        </View>
      )}
    </View>
  );
}

import React, { useEffect, useRef } from 'react';
import { Animated, Text, View } from 'react-native';

interface ProgressBarProps {
  currentStep: number;
  totalSteps: number;
}

export default function ProgressBar({ currentStep, totalSteps }: ProgressBarProps) {
  const animatedWidth = useRef(new Animated.Value(0)).current;

  const progress = Math.min(currentStep / totalSteps, 1);

  useEffect(() => {
    Animated.timing(animatedWidth, {
      toValue: progress,
      duration: 300,
      useNativeDriver: false,
    }).start();
  }, [progress, animatedWidth]);

  return (
    <View className="w-full px-1">
      <View className="h-2 w-full bg-zinc-800 rounded-full overflow-hidden">
        <Animated.View
          className="h-full bg-primary-500 rounded-full"
          style={{
            width: animatedWidth.interpolate({
              inputRange: [0, 1],
              outputRange: ['0%', '100%'],
            }),
          }}
        />
      </View>
      <Text className="text-zinc-400 text-xs text-center mt-2">
        Step {currentStep} of {totalSteps}
      </Text>
    </View>
  );
}

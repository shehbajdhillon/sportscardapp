import React from 'react';
import { Text, View } from 'react-native';

interface StepIndicatorProps {
  currentStep: number;
  totalSteps: number;
}

const STEP_LABELS = ['Photo', 'Info', 'Stats', 'Style'];

export default function StepIndicator({ currentStep, totalSteps }: StepIndicatorProps) {
  return (
    <View className="flex-row items-start justify-center py-3 px-4">
      {Array.from({ length: totalSteps }, (_, i) => {
        const step = i + 1;
        const isCurrent = step === currentStep;
        const isCompleted = step < currentStep;
        const isUpcoming = step > currentStep;

        return (
          <View key={step} className="items-center mx-3">
            {/* Dot */}
            <View
              className={`rounded-full items-center justify-center ${
                isCurrent
                  ? 'w-5 h-5 bg-primary-500'
                  : isCompleted
                    ? 'w-4 h-4 bg-primary-600'
                    : 'w-4 h-4 border-2 border-zinc-600 bg-transparent'
              }`}
            >
              {isCompleted && (
                <Text className="text-white text-[8px] font-bold">✓</Text>
              )}
            </View>

            {/* Label */}
            <Text
              className={`text-[10px] mt-1.5 font-medium ${
                isCurrent
                  ? 'text-primary-400'
                  : isCompleted
                    ? 'text-zinc-400'
                    : 'text-zinc-600'
              }`}
            >
              {STEP_LABELS[i] ?? `Step ${step}`}
            </Text>

            {/* Connecting line (not on the last item) */}
            {step < totalSteps && (
              <View
                className={`absolute top-2 left-[calc(50%+10px)] w-6 h-0.5 ${
                  isCompleted ? 'bg-primary-600' : 'bg-zinc-700'
                }`}
              />
            )}
          </View>
        );
      })}
    </View>
  );
}

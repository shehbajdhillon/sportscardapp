import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  View,
} from 'react-native';
import { router } from 'expo-router';
import { useWizardStore } from '@/store/useWizardStore';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';

export default function StatsStep() {
  const stats = useWizardStore((s) => s.stats);
  const setStats = useWizardStore((s) => s.setStats);
  const nextStep = useWizardStore((s) => s.nextStep);
  const prevStep = useWizardStore((s) => s.prevStep);

  const [ppg, setPpg] = useState(stats?.ppg ?? '');
  const [rpg, setRpg] = useState(stats?.rpg ?? '');
  const [apg, setApg] = useState(stats?.apg ?? '');
  const [fgPct, setFgPct] = useState(stats?.fgPct ?? '');
  const [threePct, setThreePct] = useState(stats?.threePct ?? '');
  const [rating, setRating] = useState(stats?.rating ?? '');
  const [season, setSeason] = useState(stats?.season ?? '2025-26');

  const hasAnyStat =
    ppg.trim().length > 0 ||
    rpg.trim().length > 0 ||
    apg.trim().length > 0 ||
    rating.trim().length > 0;

  const handleNext = () => {
    setStats({
      ppg: ppg.trim(),
      rpg: rpg.trim(),
      apg: apg.trim(),
      fgPct: fgPct.trim(),
      threePct: threePct.trim(),
      rating: rating.trim(),
      season: season.trim(),
    });
    nextStep();
    router.push('/(create)/style');
  };

  const handleBack = () => {
    prevStep();
    router.back();
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      className="flex-1 bg-zinc-950"
    >
      <ScrollView
        className="flex-1 px-5"
        contentContainerStyle={{ paddingTop: 24, paddingBottom: 24 }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <Text className="text-white text-2xl font-bold mb-2">
          Player Stats
        </Text>
        <Text className="text-zinc-400 text-base mb-8">
          Enter season statistics for the card.
        </Text>

        <View className="gap-5">
          {/* Season */}
          <Input
            label="Season"
            placeholder="e.g. 2025-26"
            value={season}
            onChangeText={setSeason}
            maxLength={7}
          />

          {/* Main stats row */}
          <View className="flex-row gap-3">
            <View className="flex-1">
              <Input
                label="PPG"
                placeholder="0.0"
                value={ppg}
                onChangeText={setPpg}
                keyboardType="decimal-pad"
                maxLength={5}
              />
            </View>
            <View className="flex-1">
              <Input
                label="RPG"
                placeholder="0.0"
                value={rpg}
                onChangeText={setRpg}
                keyboardType="decimal-pad"
                maxLength={5}
              />
            </View>
            <View className="flex-1">
              <Input
                label="APG"
                placeholder="0.0"
                value={apg}
                onChangeText={setApg}
                keyboardType="decimal-pad"
                maxLength={5}
              />
            </View>
          </View>

          {/* Shooting percentages */}
          <View className="flex-row gap-3">
            <View className="flex-1">
              <Input
                label="FG%"
                placeholder="0.0"
                value={fgPct}
                onChangeText={setFgPct}
                keyboardType="decimal-pad"
                maxLength={5}
              />
            </View>
            <View className="flex-1">
              <Input
                label="3P%"
                placeholder="0.0"
                value={threePct}
                onChangeText={setThreePct}
                keyboardType="decimal-pad"
                maxLength={5}
              />
            </View>
          </View>

          {/* Overall Rating */}
          <Input
            label="Overall Rating (1-99)"
            placeholder="e.g. 95"
            value={rating}
            onChangeText={(text) => {
              const num = parseInt(text, 10);
              if (text === '' || (num >= 0 && num <= 99)) {
                setRating(text);
              }
            }}
            keyboardType="number-pad"
            maxLength={2}
          />
        </View>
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
          title="Next"
          onPress={handleNext}
          disabled={!hasAnyStat}
          size="lg"
          className="flex-1"
        />
      </View>
    </KeyboardAvoidingView>
  );
}

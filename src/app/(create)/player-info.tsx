import React, { useState, useEffect } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  View,
} from 'react-native';
import { router } from 'expo-router';
import { useWizardStore } from '@/store/useWizardStore';
import { POSITIONS } from '@/constants/positions';
import type { Position } from '@/types/card';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';

export default function PlayerInfoStep() {
  const playerInfo = useWizardStore((s) => s.playerInfo);
  const setPlayerInfo = useWizardStore((s) => s.setPlayerInfo);
  const nextStep = useWizardStore((s) => s.nextStep);
  const prevStep = useWizardStore((s) => s.prevStep);

  const [name, setName] = useState(playerInfo?.name ?? '');
  const [team, setTeam] = useState(playerInfo?.team ?? '');
  const [jerseyNumber, setJerseyNumber] = useState(
    playerInfo?.jerseyNumber ?? ''
  );
  const [position, setPosition] = useState<Position | null>(
    playerInfo?.position ?? null
  );

  const isValid = name.trim().length > 0 && team.trim().length > 0;

  const handleNext = () => {
    if (!isValid || !position) return;
    setPlayerInfo({
      name: name.trim(),
      team: team.trim(),
      jerseyNumber: jerseyNumber.trim(),
      position,
    });
    nextStep();
    router.push('/(create)/stats');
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
          Player Info
        </Text>
        <Text className="text-zinc-400 text-base mb-8">
          Enter the player details for the card.
        </Text>

        <View className="gap-5">
          <Input
            label="Player Name"
            placeholder="e.g. LeBron James"
            value={name}
            onChangeText={setName}
            maxLength={40}
          />

          <Input
            label="Team"
            placeholder="e.g. Los Angeles Lakers"
            value={team}
            onChangeText={setTeam}
            maxLength={40}
          />

          <Input
            label="Jersey Number"
            placeholder="e.g. 23"
            value={jerseyNumber}
            onChangeText={setJerseyNumber}
            keyboardType="number-pad"
            maxLength={3}
          />

          {/* Position Selector */}
          <View>
            <Text className="text-zinc-300 text-sm font-medium mb-2 ml-1">
              Position
            </Text>
            <View className="flex-row flex-wrap gap-2">
              {POSITIONS.map((pos) => (
                <Pressable
                  key={pos.value}
                  onPress={() => setPosition(pos.value)}
                  className={`px-4 py-3 rounded-xl border ${
                    position === pos.value
                      ? 'bg-primary-600 border-primary-500'
                      : 'bg-zinc-800 border-zinc-700'
                  } active:opacity-80`}
                >
                  <Text
                    className={`text-sm font-semibold ${
                      position === pos.value ? 'text-white' : 'text-zinc-300'
                    }`}
                  >
                    {pos.value}
                  </Text>
                </Pressable>
              ))}
            </View>
          </View>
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
          disabled={!isValid || !position}
          size="lg"
          className="flex-1"
        />
      </View>
    </KeyboardAvoidingView>
  );
}

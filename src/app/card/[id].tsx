import React, { useRef } from 'react';
import { Alert, Pressable, ScrollView, Text, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import ViewShot from 'react-native-view-shot';
import { useCardStore } from '@/store/useCardStore';
import { useShareCard } from '@/hooks/useShareCard';
import CardFrame from '@/components/card/CardFrame';
import Button from '@/components/ui/Button';

export default function CardDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const getCard = useCardStore((s) => s.getCard);
  const deleteCard = useCardStore((s) => s.deleteCard);
  const card = id ? getCard(id) : undefined;
  const { shareCard, saveCardToLibrary, isSaving } = useShareCard();
  const cardRef = useRef<any>(null);
  const insets = useSafeAreaInsets();

  if (!card) {
    return (
      <View className="flex-1 bg-zinc-950 items-center justify-center">
        <Text className="text-zinc-400 text-lg">Card not found</Text>
        <Pressable onPress={() => router.back()} className="mt-4">
          <Text className="text-primary-500 text-base font-semibold">
            Go Back
          </Text>
        </Pressable>
      </View>
    );
  }

  const handleShare = async () => {
    try {
      await shareCard(cardRef);
    } catch {
      Alert.alert('Error', 'Failed to share card. Please try again.');
    }
  };

  const handleSave = async () => {
    try {
      await saveCardToLibrary(cardRef);
      Alert.alert('Saved', 'Card saved to your photo library.');
    } catch (err: any) {
      Alert.alert('Error', err?.message ?? 'Failed to save card.');
    }
  };

  const handleDelete = () => {
    Alert.alert(
      'Delete Card',
      'Are you sure you want to delete this card? This action cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            await deleteCard(card.id);
            router.replace('/');
          },
        },
      ]
    );
  };

  return (
    <View
      className="flex-1 bg-zinc-950"
      style={{ paddingTop: insets.top }}
    >
      {/* Header */}
      <View className="flex-row items-center justify-between px-4 pt-3 pb-2">
        <Pressable
          onPress={() => router.back()}
          className="p-2 -ml-2 active:opacity-60"
        >
          <Ionicons name="chevron-back" size={24} color="#A1A1AA" />
        </Pressable>
        <Text className="text-zinc-100 text-lg font-semibold">
          {card.playerInfo.name}
        </Text>
        <View className="w-10" />
      </View>

      <ScrollView
        className="flex-1"
        contentContainerStyle={{
          alignItems: 'center',
          paddingVertical: 24,
          paddingHorizontal: 20,
          paddingBottom: 40,
        }}
        showsVerticalScrollIndicator={false}
      >
        {/* Card capture area */}
        <ViewShot ref={cardRef} options={{ format: 'png', quality: 1 }}>
          <CardFrame card={card} size="lg" />
        </ViewShot>

        {/* Action Buttons */}
        <View className="w-full mt-8 gap-3">
          <Button
            title="Share"
            onPress={handleShare}
            size="lg"
            loading={isSaving}
            className="w-full"
          />
          <Button
            title="Save to Photos"
            onPress={handleSave}
            variant="secondary"
            size="lg"
            loading={isSaving}
            className="w-full"
          />
          <Button
            title="Delete"
            onPress={handleDelete}
            variant="ghost"
            size="lg"
            className="w-full"
          />
        </View>
      </ScrollView>
    </View>
  );
}

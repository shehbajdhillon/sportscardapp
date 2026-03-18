import React, { useEffect } from 'react';
import { FlatList, Pressable, Text, View } from 'react-native';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useCardStore } from '@/store/useCardStore';
import { useWizardStore } from '@/store/useWizardStore';
import CardPreview from '@/components/card/CardPreview';

export default function HomeScreen() {
  const { cards, isLoading, loadCards } = useCardStore();
  const resetWizard = useWizardStore((s) => s.reset);
  const insets = useSafeAreaInsets();

  useEffect(() => {
    loadCards();
  }, []);

  const handleCreateCard = () => {
    resetWizard();
    router.push('/(create)/photo');
  };

  const handleCardPress = (card: { id: string }) => {
    router.push(`/card/${card.id}`);
  };

  return (
    <View className="flex-1 bg-zinc-950" style={{ paddingTop: insets.top }}>
      {/* Header */}
      <View className="px-5 pt-4 pb-3">
        <Text className="text-white text-3xl font-bold tracking-tight">
          CardCraft
        </Text>
        <Text className="text-zinc-500 text-sm mt-1">
          Your trading card collection
        </Text>
      </View>

      {cards.length === 0 && !isLoading ? (
        /* Empty State */
        <View className="flex-1 items-center justify-center px-8">
          <View className="bg-zinc-900 rounded-full p-6 mb-6">
            <Ionicons name="layers-outline" size={48} color="#71717A" />
          </View>
          <Text className="text-zinc-100 text-xl font-semibold mb-2">
            No cards yet
          </Text>
          <Text className="text-zinc-500 text-center text-base mb-8">
            Create your first custom trading card and start building your
            collection.
          </Text>
          <Pressable
            onPress={handleCreateCard}
            className="bg-primary-600 px-8 py-4 rounded-2xl active:opacity-80"
          >
            <Text className="text-white font-semibold text-lg">
              Create Your First Card
            </Text>
          </Pressable>
        </View>
      ) : (
        /* Card Gallery */
        <FlatList
          data={cards}
          numColumns={2}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ paddingHorizontal: 12, paddingBottom: 100 }}
          columnWrapperStyle={{ gap: 12 }}
          ItemSeparatorComponent={() => <View className="h-3" />}
          renderItem={({ item }) => (
            <View className="flex-1">
              <CardPreview card={item} onPress={() => handleCardPress(item)} />
            </View>
          )}
          showsVerticalScrollIndicator={false}
        />
      )}

      {/* FAB */}
      {cards.length > 0 && (
        <Pressable
          onPress={handleCreateCard}
          className="absolute bottom-8 right-6 bg-primary-600 w-16 h-16 rounded-full items-center justify-center shadow-lg active:opacity-80"
          style={{ marginBottom: insets.bottom }}
        >
          <Ionicons name="add" size={32} color="#FFFFFF" />
        </Pressable>
      )}
    </View>
  );
}

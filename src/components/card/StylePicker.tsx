import React from 'react';
import { FlatList, Pressable, Text, View } from 'react-native';

import type { CardStyle } from '@/types/card';
import { CARD_STYLES, type CardStyleConfig } from '@/constants/cardStyles';

interface StylePickerProps {
  selectedStyle: CardStyle | null;
  onSelectStyle: (style: CardStyle) => void;
}

const selectedBorderColors: Record<CardStyle, string> = {
  classic: 'border-amber-400',
  holographic: 'border-cyan-400',
  rookie: 'border-yellow-400',
  allstar: 'border-orange-400',
  street: 'border-lime-400',
};

const previewBgColors: Record<CardStyle, string> = {
  classic: 'bg-[#1B2A4A]',
  holographic: 'bg-purple-800',
  rookie: 'bg-yellow-800',
  allstar: 'bg-red-800',
  street: 'bg-zinc-800',
};

const previewAccentColors: Record<CardStyle, string> = {
  classic: 'bg-amber-500',
  holographic: 'bg-cyan-400',
  rookie: 'bg-yellow-500',
  allstar: 'bg-orange-500',
  street: 'bg-lime-500',
};

const nameTextColors: Record<CardStyle, string> = {
  classic: 'text-amber-300',
  holographic: 'text-cyan-300',
  rookie: 'text-yellow-300',
  allstar: 'text-orange-300',
  street: 'text-lime-300',
};

function StyleTile({
  styleConfig,
  isSelected,
  onPress,
}: {
  styleConfig: CardStyleConfig;
  isSelected: boolean;
  onPress: () => void;
}) {
  const { id, name, description } = styleConfig;
  const selectedBorder = selectedBorderColors[id];
  const previewBg = previewBgColors[id];
  const accentBg = previewAccentColors[id];
  const nameColor = nameTextColors[id];

  return (
    <Pressable
      onPress={onPress}
      className={`w-36 rounded-2xl p-3 mr-3 border-2 ${
        isSelected ? selectedBorder : 'border-zinc-700'
      } bg-zinc-900 active:opacity-80`}
    >
      {/* Color preview area */}
      <View className={`h-16 rounded-xl ${previewBg} items-center justify-center mb-2 overflow-hidden`}>
        <View className={`w-8 h-8 rounded-full ${accentBg} opacity-80`} />
        {/* Secondary accent strip */}
        <View className={`absolute bottom-0 left-0 right-0 h-1.5 ${accentBg}`} />
      </View>

      {/* Style name */}
      <Text className={`text-sm font-bold ${nameColor} mb-0.5`} numberOfLines={1}>
        {name}
      </Text>

      {/* Description */}
      <Text className="text-zinc-500 text-[10px] leading-tight" numberOfLines={2}>
        {description}
      </Text>

      {/* Selected indicator */}
      {isSelected && (
        <View className={`mt-2 h-1 rounded-full ${accentBg}`} />
      )}
    </Pressable>
  );
}

export default function StylePicker({ selectedStyle, onSelectStyle }: StylePickerProps) {
  const renderItem = ({ item }: { item: CardStyleConfig }) => (
    <StyleTile
      styleConfig={item}
      isSelected={selectedStyle === item.id}
      onPress={() => onSelectStyle(item.id)}
    />
  );

  return (
    <FlatList
      data={CARD_STYLES}
      renderItem={renderItem}
      keyExtractor={(item) => item.id}
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerClassName="px-4 py-2"
    />
  );
}

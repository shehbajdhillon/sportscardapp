import React from 'react';
import { Pressable, Text, View } from 'react-native';

import type { CardData } from '@/types/card';
import CardFrame from '@/components/card/CardFrame';

interface CardPreviewProps {
  card: CardData;
  onPress: () => void;
}

export default function CardPreview({ card, onPress }: CardPreviewProps) {
  return (
    <Pressable
      onPress={onPress}
      className="items-center active:opacity-80"
    >
      <View className="shadow-lg shadow-black/40">
        <CardFrame card={card} size="sm" />
      </View>
      <Text
        className="text-zinc-300 text-xs font-medium mt-2 text-center"
        numberOfLines={1}
      >
        {card.playerInfo.name}
      </Text>
    </Pressable>
  );
}

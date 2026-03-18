import React from 'react';
import { Text, View } from 'react-native';

import type { CardStyle, PlayerStats } from '@/types/card';

interface StatsOverlayProps {
  stats: PlayerStats;
  style: CardStyle;
}

const styleTextColors: Record<CardStyle, string> = {
  classic: 'text-amber-300',
  holographic: 'text-cyan-300',
  rookie: 'text-yellow-400',
  allstar: 'text-orange-300',
  street: 'text-lime-400',
};

const styleLabelColors: Record<CardStyle, string> = {
  classic: 'text-zinc-400',
  holographic: 'text-purple-300',
  rookie: 'text-zinc-400',
  allstar: 'text-red-300',
  street: 'text-pink-400',
};

const styleDividerColors: Record<CardStyle, string> = {
  classic: 'bg-amber-600',
  holographic: 'bg-cyan-600',
  rookie: 'bg-yellow-600',
  allstar: 'bg-orange-600',
  street: 'bg-lime-600',
};

export default function StatsOverlay({ stats, style }: StatsOverlayProps) {
  const valueColor = styleTextColors[style];
  const labelColor = styleLabelColors[style];
  const dividerColor = styleDividerColors[style];

  return (
    <View className="w-full px-2 py-1.5">
      {/* Primary stats row */}
      <View className="flex-row items-center justify-center">
        <View className="items-center flex-1">
          <Text className={`text-sm font-bold ${valueColor}`}>{stats.ppg}</Text>
          <Text className={`text-[10px] ${labelColor}`}>PPG</Text>
        </View>
        <View className={`w-px h-5 ${dividerColor}`} />
        <View className="items-center flex-1">
          <Text className={`text-sm font-bold ${valueColor}`}>{stats.rpg}</Text>
          <Text className={`text-[10px] ${labelColor}`}>RPG</Text>
        </View>
        <View className={`w-px h-5 ${dividerColor}`} />
        <View className="items-center flex-1">
          <Text className={`text-sm font-bold ${valueColor}`}>{stats.apg}</Text>
          <Text className={`text-[10px] ${labelColor}`}>APG</Text>
        </View>
      </View>

      {/* Secondary stats row */}
      <View className="flex-row items-center justify-center mt-1">
        <View className="items-center flex-1">
          <Text className={`text-xs font-semibold ${valueColor}`}>
            {stats.fgPct}%
          </Text>
          <Text className={`text-[10px] ${labelColor}`}>FG%</Text>
        </View>
        <View className={`w-px h-4 ${dividerColor}`} />
        <View className="items-center flex-1">
          <Text className={`text-xs font-semibold ${valueColor}`}>
            {stats.threePct}%
          </Text>
          <Text className={`text-[10px] ${labelColor}`}>3P%</Text>
        </View>
      </View>
    </View>
  );
}

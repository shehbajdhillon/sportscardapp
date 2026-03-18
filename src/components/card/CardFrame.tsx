import React from 'react';
import { Text, View } from 'react-native';
import { Image } from 'expo-image';

import type { CardData, CardStyle } from '@/types/card';
import StatsOverlay from '@/components/card/StatsOverlay';

interface CardFrameProps {
  card: CardData;
  size?: 'sm' | 'md' | 'lg';
}

const sizeConfig = {
  sm: { width: 150, height: 200, imageH: 96, nameFontSize: 'text-xs', teamFontSize: 'text-[9px]', badgeFontSize: 'text-[8px]', numberFontSize: 'text-sm' },
  md: { width: 240, height: 320, imageH: 160, nameFontSize: 'text-sm', teamFontSize: 'text-xs', badgeFontSize: 'text-[10px]', numberFontSize: 'text-lg' },
  lg: { width: 300, height: 400, imageH: 200, nameFontSize: 'text-base', teamFontSize: 'text-sm', badgeFontSize: 'text-xs', numberFontSize: 'text-xl' },
};

// Style-specific border and accent classes
const styleBorderClasses: Record<CardStyle, string> = {
  classic: 'border-[#1B2A4A]',
  holographic: 'border-purple-600',
  rookie: 'border-yellow-500',
  allstar: 'border-red-600',
  street: 'border-lime-500',
};

const styleOuterBgClasses: Record<CardStyle, string> = {
  classic: 'bg-[#1B2A4A]',
  holographic: 'bg-purple-900',
  rookie: 'bg-yellow-900',
  allstar: 'bg-red-900',
  street: 'bg-zinc-900',
};

const styleInnerBgClasses: Record<CardStyle, string> = {
  classic: 'bg-[#0F1A2E]',
  holographic: 'bg-[#1A0A2E]',
  rookie: 'bg-[#1A1400]',
  allstar: 'bg-[#1A0505]',
  street: 'bg-[#0A0A0A]',
};

const styleNameColors: Record<CardStyle, string> = {
  classic: 'text-amber-300',
  holographic: 'text-cyan-300',
  rookie: 'text-yellow-400',
  allstar: 'text-orange-300',
  street: 'text-lime-400',
};

const styleTeamColors: Record<CardStyle, string> = {
  classic: 'text-zinc-300',
  holographic: 'text-purple-300',
  rookie: 'text-amber-200',
  allstar: 'text-red-300',
  street: 'text-pink-400',
};

const styleAccentBgClasses: Record<CardStyle, string> = {
  classic: 'bg-amber-700',
  holographic: 'bg-cyan-700',
  rookie: 'bg-yellow-700',
  allstar: 'bg-red-700',
  street: 'bg-lime-700',
};

const styleAccentTextClasses: Record<CardStyle, string> = {
  classic: 'text-white',
  holographic: 'text-white',
  rookie: 'text-black',
  allstar: 'text-white',
  street: 'text-black',
};

const styleRatingBg: Record<CardStyle, string> = {
  classic: 'bg-amber-600',
  holographic: 'bg-purple-600',
  rookie: 'bg-yellow-500',
  allstar: 'bg-orange-600',
  street: 'bg-pink-600',
};

export default function CardFrame({ card, size = 'md' }: CardFrameProps) {
  const cfg = sizeConfig[size];
  const { playerInfo, stats, style } = card;
  const imageUri = card.generatedImageUrl || card.photoUri;

  const borderClass = styleBorderClasses[style];
  const outerBg = styleOuterBgClasses[style];
  const innerBg = styleInnerBgClasses[style];
  const nameColor = styleNameColors[style];
  const teamColor = styleTeamColors[style];
  const accentBg = styleAccentBgClasses[style];
  const accentText = styleAccentTextClasses[style];
  const ratingBg = styleRatingBg[style];

  return (
    <View
      className={`rounded-2xl border-2 ${borderClass} ${outerBg} overflow-hidden`}
      style={{ width: cfg.width, height: cfg.height }}
    >
      {/* Top section: Player name & team */}
      <View className="px-3 pt-2 pb-1.5 items-center">
        <Text
          className={`${cfg.nameFontSize} font-bold ${nameColor} text-center`}
          numberOfLines={1}
        >
          {playerInfo.name}
        </Text>
        <Text
          className={`${cfg.teamFontSize} ${teamColor} text-center`}
          numberOfLines={1}
        >
          {playerInfo.team}
        </Text>
      </View>

      {/* Center: Player image */}
      <View className={`mx-2 rounded-lg overflow-hidden ${innerBg}`} style={{ height: cfg.imageH }}>
        {imageUri ? (
          <Image
            source={{ uri: imageUri }}
            style={{ width: '100%', height: '100%' }}
            contentFit="cover"
          />
        ) : (
          <View className="flex-1 items-center justify-center bg-zinc-800">
            <Text className="text-zinc-500 text-xs">No Image</Text>
          </View>
        )}
      </View>

      {/* Bottom section: Stats, badges */}
      <View className="flex-1 px-2 pt-1 pb-2 justify-between">
        {/* Stats overlay */}
        <StatsOverlay stats={stats} style={style} />

        {/* Badges row */}
        <View className="flex-row items-center justify-between px-1">
          {/* Jersey number */}
          <Text className={`${cfg.numberFontSize} font-extrabold ${nameColor}`}>
            #{playerInfo.jerseyNumber}
          </Text>

          {/* Position badge */}
          <View className={`px-2 py-0.5 rounded-md ${accentBg}`}>
            <Text className={`${cfg.badgeFontSize} font-bold ${accentText}`}>
              {playerInfo.position}
            </Text>
          </View>

          {/* Rating badge */}
          <View className={`px-2 py-0.5 rounded-md ${ratingBg}`}>
            <Text className={`${cfg.badgeFontSize} font-bold text-white`}>
              {stats.rating}
            </Text>
          </View>

          {/* Rookie badge (only for rookie style) */}
          {style === 'rookie' && (
            <View className="px-2 py-0.5 rounded-md bg-red-600">
              <Text className={`${cfg.badgeFontSize} font-bold text-white`}>
                ROOKIE
              </Text>
            </View>
          )}
        </View>

        {/* All-Star decorations */}
        {style === 'allstar' && (
          <View className="flex-row justify-center mt-0.5">
            <Text className="text-yellow-400 text-[10px]">★ ★ ★ ALL-STAR ★ ★ ★</Text>
          </View>
        )}
      </View>
    </View>
  );
}

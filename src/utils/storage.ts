import AsyncStorage from '@react-native-async-storage/async-storage';
import type { CardData } from '@/types/card';

const CARDS_STORAGE_KEY = '@sportscardapp/cards';

export async function saveCards(cards: CardData[]): Promise<void> {
  const json = JSON.stringify(cards);
  await AsyncStorage.setItem(CARDS_STORAGE_KEY, json);
}

export async function loadCards(): Promise<CardData[]> {
  const json = await AsyncStorage.getItem(CARDS_STORAGE_KEY);
  if (!json) {
    return [];
  }
  return JSON.parse(json) as CardData[];
}

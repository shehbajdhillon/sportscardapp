import { create } from 'zustand';
import type { CardData } from '@/types/card';
import { saveCards, loadCards as loadCardsFromStorage } from '@/utils/storage';

interface CardState {
  cards: CardData[];
  isLoading: boolean;
}

interface CardActions {
  loadCards: () => Promise<void>;
  addCard: (card: CardData) => Promise<void>;
  deleteCard: (id: string) => Promise<void>;
  getCard: (id: string) => CardData | undefined;
}

export const useCardStore = create<CardState & CardActions>((set, get) => ({
  cards: [],
  isLoading: false,

  loadCards: async () => {
    set({ isLoading: true });
    try {
      const cards = await loadCardsFromStorage();
      set({ cards, isLoading: false });
    } catch (error) {
      console.error('Failed to load cards:', error);
      set({ isLoading: false });
    }
  },

  addCard: async (card) => {
    const updatedCards = [...get().cards, card];
    set({ cards: updatedCards });
    try {
      await saveCards(updatedCards);
    } catch (error) {
      console.error('Failed to save cards:', error);
    }
  },

  deleteCard: async (id) => {
    const updatedCards = get().cards.filter((card) => card.id !== id);
    set({ cards: updatedCards });
    try {
      await saveCards(updatedCards);
    } catch (error) {
      console.error('Failed to persist card deletion:', error);
    }
  },

  getCard: (id) => {
    return get().cards.find((card) => card.id === id);
  },
}));

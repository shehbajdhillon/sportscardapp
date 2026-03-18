import { create } from 'zustand';
import type { CardStyle, PlayerInfo, PlayerStats } from '@/types/card';

interface WizardState {
  photoUri: string | null;
  playerInfo: PlayerInfo | null;
  stats: PlayerStats | null;
  style: CardStyle | null;
  currentStep: number;
}

interface WizardActions {
  setPhotoUri: (uri: string) => void;
  setPlayerInfo: (info: PlayerInfo) => void;
  setStats: (stats: PlayerStats) => void;
  setStyle: (style: CardStyle) => void;
  nextStep: () => void;
  prevStep: () => void;
  reset: () => void;
}

const initialState: WizardState = {
  photoUri: null,
  playerInfo: null,
  stats: null,
  style: null,
  currentStep: 1,
};

export const useWizardStore = create<WizardState & WizardActions>((set) => ({
  ...initialState,

  setPhotoUri: (uri) => set({ photoUri: uri }),

  setPlayerInfo: (info) => set({ playerInfo: info }),

  setStats: (stats) => set({ stats }),

  setStyle: (style) => set({ style }),

  nextStep: () =>
    set((state) => ({
      currentStep: Math.min(state.currentStep + 1, 4),
    })),

  prevStep: () =>
    set((state) => ({
      currentStep: Math.max(state.currentStep - 1, 1),
    })),

  reset: () => set(initialState),
}));

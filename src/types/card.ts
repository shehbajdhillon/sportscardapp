export type CardStyle = 'classic' | 'holographic' | 'rookie' | 'allstar' | 'street';

export type Position = 'PG' | 'SG' | 'SF' | 'PF' | 'C';

export interface PlayerInfo {
  name: string;
  team: string;
  jerseyNumber: string;
  position: Position;
}

export interface PlayerStats {
  ppg: string;
  rpg: string;
  apg: string;
  fgPct: string;
  threePct: string;
  rating: string;
  season: string;
}

export interface CardData {
  id: string;
  playerInfo: PlayerInfo;
  stats: PlayerStats;
  style: CardStyle;
  photoUri: string;
  generatedImageUrl: string | null;
  createdAt: number;
}

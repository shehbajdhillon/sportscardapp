import type { CardStyle, PlayerInfo, PlayerStats } from '@/types/card';
import { apiRequest } from '@/services/api';

interface GenerateCardParams {
  photoBase64: string;
  playerInfo: PlayerInfo;
  stats: PlayerStats;
  style: CardStyle;
}

interface GenerateCardResponse {
  imageUrl: string;
}

export async function generateCard(
  params: GenerateCardParams
): Promise<GenerateCardResponse> {
  return apiRequest<GenerateCardResponse>('/api/generate-card', {
    method: 'POST',
    body: JSON.stringify({
      photoBase64: params.photoBase64,
      playerInfo: params.playerInfo,
      stats: params.stats,
      style: params.style,
    }),
  });
}

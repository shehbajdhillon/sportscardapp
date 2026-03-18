import type { CardStyle } from '@/types/card';

export interface CardStyleConfig {
  id: CardStyle;
  name: string;
  description: string;
  colors: {
    primary: string;
    secondary: string;
    accent: string;
  };
  promptTemplate: string;
}

export const CARD_STYLES: CardStyleConfig[] = [
  {
    id: 'classic',
    name: 'Classic',
    description: 'Traditional Topps-style card with a clean, timeless design.',
    colors: {
      primary: '#1B2A4A',
      secondary: '#FFFFFF',
      accent: '#D4AF37',
    },
    promptTemplate:
      'A traditional classic Topps-style basketball trading card design with a clean navy blue border, white inner frame, and gold foil accents. Professional sports photography composition with a solid color background. Vintage card aesthetic with crisp typography areas.',
  },
  {
    id: 'holographic',
    name: 'Holographic',
    description: 'Prismatic rainbow finish with a futuristic metallic look.',
    colors: {
      primary: '#7B2FBE',
      secondary: '#00E5FF',
      accent: '#C0C0C0',
    },
    promptTemplate:
      'A holographic prismatic basketball trading card design with iridescent rainbow reflections and metallic silver foil textures. Futuristic cyber aesthetic with glowing neon cyan and purple edges. Shimmering light refractions across the surface like a premium chase card.',
  },
  {
    id: 'rookie',
    name: 'Rookie',
    description: 'Golden glow with a prestigious rookie badge emblem.',
    colors: {
      primary: '#D4AF37',
      secondary: '#1A1A1A',
      accent: '#CC0000',
    },
    promptTemplate:
      'A premium rookie basketball trading card design with luxurious gold foil borders and a glowing golden aura. Features a prominent "ROOKIE" badge emblem in red and gold. Black matte background with metallic gold leaf accents. Prestigious first-year card aesthetic.',
  },
  {
    id: 'allstar',
    name: 'All-Star',
    description: 'Explosive design with flames, stars, and superhero energy.',
    colors: {
      primary: '#DC2626',
      secondary: '#F97316',
      accent: '#2563EB',
    },
    promptTemplate:
      'An explosive All-Star basketball trading card design with dynamic flames, bursting stars, and superhero comic book energy. Vibrant red and orange fire effects radiating outward with electric blue lightning accents. Bold action-packed composition with dramatic lighting.',
  },
  {
    id: 'street',
    name: 'Street',
    description: 'Urban graffiti-inspired streetball aesthetic.',
    colors: {
      primary: '#84CC16',
      secondary: '#1A1A1A',
      accent: '#EC4899',
    },
    promptTemplate:
      'An urban streetball basketball trading card design with graffiti art style, spray paint textures, and raw street culture aesthetics. Lime green and hot pink neon accents on dark concrete and brick wall backgrounds. Gritty blacktop court vibes with hand-drawn lettering style.',
  },
];

export function getCardStyle(id: CardStyle): CardStyleConfig | undefined {
  return CARD_STYLES.find((style) => style.id === id);
}

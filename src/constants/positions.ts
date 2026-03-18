import type { Position } from '@/types/card';

export interface PositionOption {
  value: Position;
  label: string;
}

export const POSITIONS: PositionOption[] = [
  { value: 'PG', label: 'Point Guard' },
  { value: 'SG', label: 'Shooting Guard' },
  { value: 'SF', label: 'Small Forward' },
  { value: 'PF', label: 'Power Forward' },
  { value: 'C', label: 'Center' },
];

import type { DistrictId } from '../types/game';

export interface DistrictCompletionStats {
  gemsEarned: number;
  correctCount: number;
  totalCount: number;
  maxStreak: number;
}

export interface DistrictGameProps {
  hearts: number;
  gems: number;
  muted: boolean;
  onToggleMute: () => void;
  onBackToMap: () => void;
  onLoseHeart: () => number; // returns remaining hearts
  onEarnGems: (amount: number) => void;
  onSpendGems: (amount: number) => boolean;
  onRecordMistake: (districtId: DistrictId, prompt: string) => void;
  onOutOfHearts: () => void;
  onWin: (stats: DistrictCompletionStats) => void;
}

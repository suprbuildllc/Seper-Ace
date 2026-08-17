export type SymbolType =
  | 'A'
  | 'K'
  | 'Q'
  | 'J'
  | 'S'
  | 'G'
  | 'SC';

export interface SymbolInfo {
  type: SymbolType;
  name: string;
  tier: 'special' | 'high' | 'mid' | 'low';
  color: string;
  bgGradient: string;
  borderStroke: string;
  rankColor: string;
  payouts: {
    3: number;
    4: number;
    5: number;
  };
  description: string;
}

export interface GridCell {
  id: string;
  symbol: SymbolType;
  isGoldenCard: boolean; // Golden card turns into Golden Wild (G) when in winning combo
  isWild: boolean;       // True for 'G' (Golden Wild)
  isWinning?: boolean;
  isConverting?: boolean;
  isNew?: boolean;
  colIndex: number;
  rowIndex: number;
}

export interface WaysHit {
  symbol: SymbolType;
  matchedCols: number; // 3, 4, or 5
  ways: number;        // product of symbol count across matching adjacent reels
  multiplier: number;  // combo multiplier
  payout: number;
  cellIds: string[];
}

export interface CascadeStep {
  stepIndex: number;
  grid: GridCell[][];
  waysHits: WaysHit[];
  winAmount: number;
  comboMultiplier: number;
  conversions: { col: number; row: number; symbol: SymbolType }[];
  droppedColumns?: number[];
  droppedCells?: { col: number; row: number }[];
  nextGrid?: GridCell[][];
}

export interface SpinResult {
  spinId: string;
  bet: number;
  initialGrid: GridCell[][];
  finalGrid: GridCell[][];
  cascades: CascadeStep[];
  totalWin: number;
  scattersCount: number;
  freeSpinsAwarded: number;
  isFreeSpin: boolean;
}

export interface SpinHistoryItem {
  id: string;
  timestamp: number;
  bet: number;
  win: number;
  ways: number;
  cascadesCount: number;
  maxMultiplier: number;
  isFreeSpin: boolean;
  freeSpinsAwarded: number;
  isBonusBuy: boolean;
}

export type WinCelebrationTier = 'BIG_WIN' | 'MEGA_WIN' | 'SUPER_WIN' | null;

import { CascadeStep, GridCell, SpinResult, SymbolType, WaysHit } from '../types';
import { MULTIPLIER_BASE, MULTIPLIER_FREE, REEL_WEIGHTS, SYMBOLS } from './symbols';

// Generate unique ID
let cellCounter = 0;
export function makeCellId(): string {
  return `cell_${Date.now()}_${++cellCounter}_${Math.random().toString(36).substring(2, 7)}`;
}

// Select random symbol by weights
export function drawRandomSymbol(weights = REEL_WEIGHTS): SymbolType {
  let totalWeight = 0;
  for (const sym in weights) {
    totalWeight += weights[sym as SymbolType];
  }

  let random = Math.random() * totalWeight;
  for (const sym in weights) {
    const s = sym as SymbolType;
    const w = weights[s];
    if (random < w) {
      return s;
    }
    random -= w;
  }
  return 'S';
}

// 5x4 Grid Initialization (5 columns, 4 rows each = 1024 ways)
export function generateInitialGrid(): GridCell[][] {
  const grid: GridCell[][] = [];

  for (let col = 0; col < 5; col++) {
    const columnCells: GridCell[] = [];
    for (let row = 0; row < 4; row++) {
      const sym = drawRandomSymbol();
      // Golden cards appear on reels 2, 3, 4 (cols 1, 2, 3) for paying card symbols
      const isGolden =
        col >= 1 &&
        col <= 3 &&
        sym !== 'SC' &&
        sym !== 'G' &&
        Math.random() < 0.22;

      columnCells.push({
        id: makeCellId(),
        symbol: sym,
        isGoldenCard: isGolden,
        isWild: sym === 'G',
        colIndex: col,
        rowIndex: row,
        isNew: true,
      });
    }
    grid.push(columnCells);
  }

  return grid;
}

// Clone grid helper
export function cloneGrid(grid: GridCell[][]): GridCell[][] {
  return grid.map((col, cIdx) =>
    col.map((cell, rIdx) => ({
      ...cell,
      colIndex: cIdx,
      rowIndex: rIdx,
    }))
  );
}

// Evaluate 1024-ways matching on 5x4 grid
export function evaluateGridWays(grid: GridCell[][], bet: number): { waysHits: WaysHit[]; winningCellIds: Set<string> } {
  const payingSymbols: SymbolType[] = ['A', 'K', 'Q', 'J', 'S'];
  const waysHits: WaysHit[] = [];
  const winningCellIds = new Set<string>();

  for (const sym of payingSymbols) {
    let matchedCols = 0;
    const colCounts: number[] = [];
    const matchedCellsInCols: GridCell[][] = [];

    for (let col = 0; col < 5; col++) {
      const matchingCells = grid[col].filter(
        (cell) => cell.symbol === sym || cell.isWild || cell.symbol === 'G'
      );

      if (matchingCells.length > 0) {
        matchedCols++;
        colCounts.push(matchingCells.length);
        matchedCellsInCols.push(matchingCells);
      } else {
        break; // Ways must connect left-to-right from reel 1 (col 0)
      }
    }

    if (matchedCols >= 3) {
      const ways = colCounts.reduce((acc, count) => acc * count, 1);
      const payoutTier = Math.min(matchedCols, 5) as 3 | 4 | 5;
      const baseMultiplier = SYMBOLS[sym].payouts[payoutTier] || 0;
      const payout = bet * baseMultiplier * (ways / 10); // Standard SuperAce ways multiplier

      const cellIds: string[] = [];
      matchedCellsInCols.forEach((colCells) => {
        colCells.forEach((c) => {
          cellIds.push(c.id);
          winningCellIds.add(c.id);
        });
      });

      waysHits.push({
        symbol: sym,
        matchedCols,
        ways,
        multiplier: baseMultiplier,
        payout,
        cellIds,
      });
    }
  }

  return { waysHits, winningCellIds };
}

// Execute full spin simulation including all cascade drops
export function executeSpin(
  bet: number,
  isFreeSpin = false,
  forcedScatters = 0
): SpinResult {
  let currentGrid = generateInitialGrid();

  // If forced scatters (e.g. from buy bonus)
  if (forcedScatters >= 3) {
    let placed = 0;
    const colsToPick = [0, 1, 2, 3, 4].sort(() => Math.random() - 0.5);
    for (const c of colsToPick) {
      if (placed < forcedScatters && currentGrid[c].length > 0) {
        const r = Math.floor(Math.random() * currentGrid[c].length);
        currentGrid[c][r].symbol = 'SC';
        currentGrid[c][r].isGoldenCard = false;
        currentGrid[c][r].isWild = false;
        placed++;
      }
    }
  }

  // Count initial scatters
  let scattersCount = 0;
  for (const col of currentGrid) {
    for (const cell of col) {
      if (cell.symbol === 'SC') {
        scattersCount++;
      }
    }
  }

  let freeSpinsAwarded = 0;
  let scatterPayout = 0;
  if (scattersCount >= 3) {
    freeSpinsAwarded = 10;
    scatterPayout = bet * (scattersCount === 3 ? 2.0 : scattersCount === 4 ? 5.0 : 10.0);
  }

  const multLadder = isFreeSpin ? MULTIPLIER_FREE : MULTIPLIER_BASE;
  const cascades: CascadeStep[] = [];
  let totalWin = scatterPayout;
  let cascadeStepIndex = 0;

  // Cascade evaluation loop
  while (cascadeStepIndex < 20) {
    const { waysHits, winningCellIds } = evaluateGridWays(currentGrid, bet);

    if (waysHits.length === 0) {
      break;
    }

    const currentMultiplier = multLadder[Math.min(cascadeStepIndex, multLadder.length - 1)];

    let stepWin = 0;
    waysHits.forEach((hit) => {
      stepWin += hit.payout * currentMultiplier;
    });
    totalWin += stepWin;

    // Track conversions for Golden Card -> Golden Wild (G)
    const conversions: { col: number; row: number; symbol: SymbolType }[] = [];
    const stepGridSnapshot = cloneGrid(currentGrid);

    for (let c = 0; c < stepGridSnapshot.length; c++) {
      for (let r = 0; r < stepGridSnapshot[c].length; r++) {
        const cell = stepGridSnapshot[c][r];
        if (winningCellIds.has(cell.id)) {
          cell.isWinning = true;
          if (cell.isGoldenCard) {
            conversions.push({ col: c, row: r, symbol: 'G' });
            cell.isConverting = true;
          }
        }
      }
    }

    cascades.push({
      stepIndex: cascadeStepIndex,
      grid: stepGridSnapshot,
      waysHits,
      winAmount: stepWin,
      comboMultiplier: currentMultiplier,
      conversions,
    });

    // Cascade / Drop:
    // 1. Golden cards in winning combo transform to Golden Wild ('G') in place.
    // 2. Regular winning cards are destroyed and removed.
    // 3. Surviving cards drop to the bottom.
    // 4. New random cards drop in from the top.
    const nextGrid: GridCell[][] = [];
    const droppedColumns: number[] = [];
    const droppedCells: { col: number; row: number }[] = [];

    for (let c = 0; c < 5; c++) {
      const col = currentGrid[c];
      const survivors: GridCell[] = [];

      for (let r = 0; r < col.length; r++) {
        const cell = col[r];
        if (winningCellIds.has(cell.id)) {
          if (cell.isGoldenCard) {
            // Converts to Golden Wild ('G') and stays!
            survivors.push({
              ...cell,
              symbol: 'G',
              isWild: true,
              isGoldenCard: false,
              isWinning: false,
              isConverting: false,
            });
          }
        } else {
          // Not winning, survives
          survivors.push({
            ...cell,
            isWinning: false,
            isConverting: false,
            isNew: false,
          });
        }
      }

      // Fill empty top positions with new random cards
      const missingCount = Math.max(0, 4 - survivors.length);
      if (missingCount > 0) {
        droppedColumns.push(c);
      }

      const newCells: GridCell[] = [];
      for (let i = 0; i < missingCount; i++) {
        const sym = drawRandomSymbol();
        const isGolden =
          c >= 1 &&
          c <= 3 &&
          sym !== 'SC' &&
          sym !== 'G' &&
          Math.random() < 0.22;

        newCells.push({
          id: makeCellId(),
          symbol: sym,
          isGoldenCard: isGolden,
          isWild: sym === 'G',
          colIndex: c,
          rowIndex: i,
          isNew: true,
        });

        droppedCells.push({ col: c, row: i });
      }

      const combinedCol = [...newCells, ...survivors];
      combinedCol.forEach((cell, rIdx) => {
        cell.rowIndex = rIdx;
        cell.colIndex = c;
      });

      nextGrid.push(combinedCol);
    }

    // Attach dropped info and nextGrid to current cascade step
    cascades[cascades.length - 1].droppedColumns = droppedColumns;
    cascades[cascades.length - 1].droppedCells = droppedCells;
    cascades[cascades.length - 1].nextGrid = nextGrid;

    currentGrid = nextGrid;
    cascadeStepIndex++;
  }

  return {
    spinId: `spin_${Date.now()}_${Math.random().toString(36).substring(2, 8)}`,
    bet,
    initialGrid: cascades.length > 0 ? cascades[0].grid : currentGrid,
    finalGrid: currentGrid,
    cascades,
    totalWin: Math.round(totalWin * 100) / 100,
    scattersCount,
    freeSpinsAwarded,
    isFreeSpin,
  };
}

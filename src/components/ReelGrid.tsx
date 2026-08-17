import React, { useRef, useEffect } from 'react';
import { GridCell, WaysHit } from '../types';
import { SpinningReelColumn } from './SpinningReelColumn';
import { WinningWaysLinePath } from './WinningWaysLinePath';
import { FireflyParticleCanvas } from './FireflyParticleCanvas';
import { WinMultiplierOverlay } from './WinMultiplierOverlay';
import { GridEnergyRipple } from './GridEnergyRipple';
import { WaysToWinOverlay } from './WaysToWinOverlay';
import { PreviousWinFloatOverlay } from './PreviousWinFloatOverlay';

interface ReelGridProps {
  grid: GridCell[][];
  spinningColumns: boolean[];
  waysHits?: WaysHit[];
  isSpinning?: boolean;
  spinCount?: number;
  cascadeDepth?: number;
  comboMultiplier?: number;
  isFreeSpinsActive?: boolean;
  activeRippleColumns?: number[];
  activeRippleCells?: { col: number; row: number }[];
  rippleTriggerKey?: number;
  lastSpinWin?: number;
  onQuickStop?: () => void;
}

export const ReelGrid: React.FC<ReelGridProps> = ({
  grid,
  spinningColumns,
  waysHits = [],
  isSpinning = false,
  spinCount = 0,
  cascadeDepth = 0,
  comboMultiplier = 1,
  isFreeSpinsActive = false,
  activeRippleColumns = [],
  activeRippleCells = [],
  rippleTriggerKey = 0,
  lastSpinWin = 0,
  onQuickStop,
}) => {
  const isAnyColSpinning = spinningColumns.some(Boolean) || isSpinning;
  const gridContainerRef = useRef<HTMLDivElement | null>(null);

  const handleGridClick = () => {
    if (isAnyColSpinning && onQuickStop) {
      onQuickStop();
    }
  };

  return (
    <div
      id="grid"
      ref={gridContainerRef}
      onClick={handleGridClick}
      className={`relative w-full flex-1 min-h-[380px] max-h-[500px] sm:max-h-[540px] flex flex-col items-center justify-center px-2 py-0.5 select-none ${
        isAnyColSpinning ? 'cursor-pointer' : ''
      }`}
    >
      {/* Floating text overlay showing previous round win before next round */}
      <PreviousWinFloatOverlay lastWin={lastSpinWin} isSpinning={isSpinning} />

      {/* 5-Reel Gold Baroque Navy Frame */}
      <div className="relative w-full h-full max-w-[460px] min-h-[360px] max-h-[480px] sm:max-h-[520px] bg-[#071019]/70 border-2 border-[#a07830] rounded-lg p-1.5 shadow-[0_8px_24px_rgba(0,0,0,0.95),inset_0_0_16px_rgba(0,0,0,0.9)] flex flex-col justify-between overflow-hidden">
        {/* Ambient Firefly/Gold Sparkles */}
        <FireflyParticleCanvas
          comboMultiplier={comboMultiplier}
          isFreeSpinsActive={isFreeSpinsActive}
        />

        {/* Vibrant Grid Background Energy Ripple on Cascade Symbol Drops */}
        <GridEnergyRipple
          activeColumns={activeRippleColumns}
          activeCells={activeRippleCells}
          triggerKey={rippleTriggerKey}
          cascadeDepth={cascadeDepth}
          isFreeSpinsActive={isFreeSpinsActive}
        />

        {/* Gold Filigree Corner Accents */}
        <div className="absolute top-0.5 left-0.5 w-3 h-3 border-t-2 border-l-2 border-[#ffd25e] pointer-events-none z-30" />
        <div className="absolute top-0.5 right-0.5 w-3 h-3 border-t-2 border-r-2 border-[#ffd25e] pointer-events-none z-30" />
        <div className="absolute bottom-0.5 left-0.5 w-3 h-3 border-b-2 border-l-2 border-[#ffd25e] pointer-events-none z-30" />
        <div className="absolute bottom-0.5 right-0.5 w-3 h-3 border-b-2 border-r-2 border-[#ffd25e] pointer-events-none z-30" />

        {/* Animated Multiplier Pop Overlay */}
        <WinMultiplierOverlay
          comboMultiplier={comboMultiplier}
          cascadeDepth={cascadeDepth}
          isFreeSpinsActive={isFreeSpinsActive}
        />

        {/* Dynamic Ways to Win Count Overlay during cascades */}
        <WaysToWinOverlay
          waysHits={waysHits}
          cascadeDepth={cascadeDepth}
          comboMultiplier={comboMultiplier}
          isFreeSpinsActive={isFreeSpinsActive}
        />

        {/* Visual Line Path connecting winning symbols */}
        {!isAnyColSpinning && waysHits && waysHits.length > 0 && (
          <WinningWaysLinePath
            grid={grid}
            waysHits={waysHits}
            cascadeDepth={cascadeDepth}
          />
        )}

        {/* 5-Column Reel Grid Layout */}
        <div className="relative w-full h-full grid grid-cols-5 gap-1 bg-[#060a12]/60 rounded p-1 border border-[#1e2e48]/60 z-10 overflow-visible">
          {grid.map((columnCells, colIdx) => (
            <SpinningReelColumn
              key={`col_${colIdx}`}
              colIdx={colIdx}
              cells={columnCells}
              isSpinning={spinningColumns[colIdx]}
              hasEnergyRipple={activeRippleColumns.includes(colIdx)}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

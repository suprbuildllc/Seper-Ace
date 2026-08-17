import React from 'react';
import { motion } from 'motion/react';
import { Sparkles } from 'lucide-react';
import { MULTIPLIER_BASE, MULTIPLIER_FREE } from '../utils/symbols';

interface MultiplierBarProps {
  currentMultiplier: number;
  isFreeSpinsActive: boolean;
  freeSpinsRemaining: number;
  scattersCount: number;
}

export const MultiplierBar: React.FC<MultiplierBarProps> = ({
  currentMultiplier,
  isFreeSpinsActive,
  freeSpinsRemaining,
  scattersCount,
}) => {
  const ladder = isFreeSpinsActive ? MULTIPLIER_FREE : MULTIPLIER_BASE;

  return (
    <div className="relative w-full z-20 px-3 py-1 flex flex-col items-center select-none">
      {/* 1. Multiplier Pill Track */}
      <div className="w-full max-w-[440px] h-10 bg-[#0a1424] border-2 border-[#a07830] rounded-full flex items-center justify-between overflow-hidden shadow-[0_4px_12px_rgba(0,0,0,0.8),inset_0_2px_4px_rgba(0,0,0,0.9)]">
        {ladder.map((mult, idx) => {
          const isSelected = currentMultiplier === mult;
          const isFirst = idx === 0;
          const isLast = idx === ladder.length - 1;

          return (
            <div
              key={`mult_${mult}_${idx}`}
              className={`relative flex-1 h-full flex items-center justify-center font-['Georgia'] font-black text-lg transition-all ${
                idx > 0 ? 'border-l border-[#1e2e48]' : ''
              } ${
                isSelected
                  ? 'bg-gradient-to-b from-[#ffe9a8] via-[#f6b01a] to-[#d07810] text-[#7a1000] shadow-[0_0_15px_rgba(246,176,26,0.8)]'
                  : 'text-[#7a6430] bg-[#0d1726]/60'
              } ${isFirst && isSelected ? 'rounded-l-full' : ''} ${
                isLast && isSelected ? 'rounded-r-full' : ''
              }`}
            >
              {isSelected && (
                <motion.div
                  layoutId="activeMultiplierGlow"
                  className="absolute inset-0 bg-white/20 animate-pulse pointer-events-none"
                />
              )}
              <span className="relative z-10 tracking-tight leading-none drop-shadow-sm">
                ×{mult}
              </span>
            </div>
          );
        })}
      </div>

      {/* 2. Scatter Line / Free Pill Hint Row */}
      <div className="w-full flex items-center justify-center mt-1.5 min-h-[22px]">
        {isFreeSpinsActive ? (
          /* Gold Free Round Pill */
          <motion.div
            animate={{ scale: [1, 1.04, 1] }}
            transition={{ repeat: Infinity, duration: 1.2, ease: 'easeInOut' }}
            id="freePill"
            className="px-3.5 py-0.5 rounded-full bg-gradient-to-r from-[#ffe9a8] via-[#f6b01a] to-[#d07810] border border-[#fffbe8] shadow-[0_0_12px_rgba(246,176,26,0.8)] flex items-center gap-1.5"
          >
            <Sparkles className="w-3 h-3 text-[#7a1000] animate-spin" />
            <span className="font-['MStiffHei_PRC_UltraBold'] font-black text-xs text-[#7a1000] uppercase tracking-wider">
              FREE ROUNDS: {freeSpinsRemaining} REMAINING
            </span>
          </motion.div>
        ) : scattersCount > 0 ? (
          /* Scatter collection feedback */
          <div className="flex items-center gap-1.5 text-xs text-[#f6d478] font-medium">
            <div className="w-4 h-4 rounded-full bg-red-800 border border-yellow-300 flex items-center justify-center text-[9px] font-bold text-yellow-100 shadow-[0_0_6px_#ef4444]">
              $
            </div>
            <span className="text-[#ffd25e] font-bold">
              {scattersCount}/3 Scatters Landed!
            </span>
          </div>
        ) : (
          /* Default SuperAce scatter hint */
          <div className="flex items-center gap-1.5 text-xs text-[#f6d478] font-medium tracking-tight">
            <div className="w-3.5 h-3.5 rounded-full bg-gradient-to-tr from-amber-600 to-yellow-300 border border-yellow-100 flex items-center justify-center text-[8px] font-black text-stone-950 shadow-[0_0_6px_rgba(245,158,11,0.8)]">
              $
            </div>
            <span>Collect 3 $ to receive 10 rounds</span>
          </div>
        )}
      </div>
    </div>
  );
};

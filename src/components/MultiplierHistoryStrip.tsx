import React from 'react';
import { motion } from 'motion/react';
import { Flame } from 'lucide-react';

interface MultiplierHistoryStripProps {
  recentMultipliers: number[]; // e.g. [1, 3, 5]
  isFreeSpinsActive: boolean;
}

export const MultiplierHistoryStrip: React.FC<MultiplierHistoryStripProps> = ({
  recentMultipliers,
  isFreeSpinsActive,
}) => {
  // Always ensure at least 3 items to show clean historical slots
  const displayed = recentMultipliers.slice(-3);
  while (displayed.length < 3) {
    displayed.unshift(1);
  }

  const getMultiplierStyle = (mult: number) => {
    if (mult >= 5) {
      return {
        bg: 'bg-gradient-to-r from-amber-600 via-yellow-500 to-amber-500 text-yellow-950 font-black border-yellow-200 shadow-[0_0_10px_rgba(250,204,21,0.8)]',
        label: `×${mult}`,
      };
    }
    if (mult >= 3) {
      return {
        bg: 'bg-gradient-to-r from-purple-800 to-fuchsia-700 text-yellow-100 font-extrabold border-fuchsia-400/80 shadow-[0_0_8px_rgba(217,70,239,0.5)]',
        label: `×${mult}`,
      };
    }
    if (mult === 2) {
      return {
        bg: 'bg-gradient-to-r from-cyan-900 to-blue-800 text-cyan-200 font-bold border-cyan-400/60 shadow-[0_0_6px_rgba(6,182,212,0.4)]',
        label: `×${mult}`,
      };
    }
    return {
      bg: 'bg-[#0f1a2a]/80 text-slate-400 font-semibold border-[#1e2f47]/60',
      label: `×1`,
    };
  };

  return (
    <div className="w-full max-w-[440px] flex items-center justify-between px-2 py-0.5 mt-0.5 bg-gradient-to-r from-[#070f1a]/95 via-[#0e1c2e]/95 to-[#070f1a]/95 rounded border border-[#1b2b42]/80 select-none shadow-[inset_0_1px_2px_rgba(0,0,0,0.6)] shrink-0">
      {/* Label */}
      <div className="flex items-center gap-1 text-[9px] uppercase font-bold tracking-wider text-amber-200/80">
        <Flame className={`w-2.5 h-2.5 ${isFreeSpinsActive ? 'text-amber-400 animate-pulse' : 'text-amber-500/80'}`} />
        <span>Recent Mults:</span>
      </div>

      {/* Multiplier Badges Strip */}
      <div className="flex items-center gap-1">
        {displayed.map((mult, idx) => {
          const style = getMultiplierStyle(mult);
          const isLatest = idx === displayed.length - 1;
          return (
            <motion.div
              key={`mult-badge-${idx}-${mult}`}
              initial={{ scale: 0.8, opacity: 0.5 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 400, damping: 25 }}
              className={`px-1.5 py-0 rounded text-[10px] font-bold border tabular-nums transition-all ${style.bg} ${
                isLatest && mult > 1 ? 'ring-1 ring-yellow-400/50' : ''
              }`}
            >
              {style.label}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

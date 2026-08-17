import React from 'react';
import { motion } from 'motion/react';
import { Trophy, Flame, ChevronRight, Users } from 'lucide-react';
import { TournamentData } from '../types';

interface TournamentTickerProps {
  tournament: TournamentData;
  onOpenTournament: () => void;
  recentOvertakeMessage?: string | null;
}

export const TournamentTicker: React.FC<TournamentTickerProps> = ({
  tournament,
  onOpenTournament,
  recentOvertakeMessage,
}) => {
  const formatTime = (secs: number) => {
    const h = Math.floor(secs / 3600);
    const m = Math.floor((secs % 3600) / 60);
    const s = secs % 60;
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="relative w-full max-w-[460px] px-2 py-0.5 z-20 select-none">
      {/* Overtake Toast alert if player just climbed rank */}
      {recentOvertakeMessage && (
        <motion.div
          initial={{ y: -10, opacity: 0, scale: 0.95 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          exit={{ y: -10, opacity: 0 }}
          className="absolute -top-6 left-2 right-2 py-1 px-3 bg-gradient-to-r from-emerald-600 to-teal-700 border border-emerald-300 rounded-full text-white text-[11px] font-black flex items-center justify-center gap-1.5 shadow-[0_0_15px_rgba(16,185,129,0.8)] z-30 pointer-events-none"
        >
          <Flame className="w-3 h-3 text-yellow-300 animate-bounce" />
          <span>{recentOvertakeMessage}</span>
        </motion.div>
      )}

      {/* Main Tournament Ticker Strip */}
      <button
        onClick={onOpenTournament}
        className="w-full h-7 px-2.5 rounded-md bg-[#0a1220]/90 hover:bg-[#111c30] border border-[#1e2e48] hover:border-[#38bdf8] flex items-center justify-between text-xs cursor-pointer shadow-sm transition-all text-white group"
      >
        <div className="flex items-center gap-1.5 overflow-hidden">
          <div className="w-4 h-4 rounded bg-gradient-to-tr from-amber-500 to-yellow-300 flex items-center justify-center text-[9px] text-stone-950 font-black shadow-sm">
            <Trophy className="w-2.5 h-2.5 text-amber-950" />
          </div>
          <span className="font-bold text-[11px] text-sky-400 truncate max-w-[130px] sm:max-w-[160px]">
            {tournament.title}
          </span>
          <span className="text-[10px] px-1.5 py-0.2 rounded bg-amber-950/80 border border-amber-500/50 text-amber-300 font-mono font-bold">
            Rank #{tournament.playerRank}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="font-mono text-[10px] text-zinc-400 font-semibold hidden xs:inline">
            {tournament.playerScore.toLocaleString()} pts
          </span>
          <span className="text-[10px] text-emerald-400 font-mono font-bold">
            ${tournament.firstPrize.toLocaleString()} Top
          </span>
          <ChevronRight className="w-3.5 h-3.5 text-zinc-400 group-hover:text-white transition-colors" />
        </div>
      </button>
    </div>
  );
};

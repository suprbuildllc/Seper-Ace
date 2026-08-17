import React from 'react';
import { motion } from 'motion/react';
import { X, Sparkles, Zap, DollarSign } from 'lucide-react';
import { SYMBOLS } from '../../utils/symbols';
import { SymbolArtwork } from '../SymbolArtwork';
import { SymbolType } from '../../types';

interface PaytableModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PaytableModal: React.FC<PaytableModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const symbolList: SymbolType[] = ['A', 'K', 'Q', 'J', 'S', 'G', 'SC'];

  return (
    <div className="fixed inset-0 bg-black/80 z-[70] flex items-center justify-center p-3 backdrop-blur-sm select-none">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="w-full max-w-md max-h-[85vh] bg-gradient-to-b from-[#132036] to-[#0a1424] border-2 border-[#b98a2e] rounded-2xl flex flex-col shadow-[0_12px_36px_rgba(0,0,0,0.95)] overflow-hidden"
      >
        {/* Header */}
        <div className="p-4 border-b border-[#22304a] flex items-center justify-between bg-[#0a1526]">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-[#f6b01a]" />
            <h2 className="font-['MStiffHei_PRC_UltraBold'] font-extrabold text-lg text-[#fff6d8] uppercase tracking-wide">
              Paytable & Rules
            </h2>
          </div>
          <button
            onClick={onClose}
            aria-label="Close"
            className="w-8 h-8 rounded-full btn-dark flex items-center justify-center text-[#cfd6e4] hover:text-white cursor-pointer active:scale-95"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4 text-xs">
          {/* 1024 Ways Rule Banner */}
          <div className="p-3 rounded-xl bg-[#0d1728] border border-[#a07830]/60 flex flex-col gap-1 shadow-inner">
            <span className="font-['MStiffHei_PRC_UltraBold'] font-black text-sm text-[#f6d478] uppercase">
              1,024 Ways to Win & Cascades
            </span>
            <p className="text-[#cfd6e4] leading-relaxed">
              Match 3 or more symbols on adjacent reels starting from the leftmost reel. Winning symbols are eliminated and new cards cascade down for consecutive wins!
            </p>
          </div>

          {/* Golden Wild Feature */}
          <div className="p-3 rounded-xl bg-[#0d1728] border border-[#a07830]/60 flex flex-col gap-1.5 shadow-inner">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-yellow-400 animate-ping" />
              <span className="font-['MStiffHei_PRC_UltraBold'] font-black text-sm text-[#f6d478] uppercase">
                Golden Card to Golden Wild
              </span>
            </div>
            <p className="text-[#cfd6e4] leading-relaxed">
              Golden cards can appear on reels 2, 3, and 4. When involved in a winning payway, the golden card converts into a <strong>Golden Wild (WILD)</strong> and stays on the reels for the next cascade!
            </p>
          </div>

          {/* Multiplier Ladder */}
          <div className="p-3 rounded-xl bg-[#0d1728] border border-[#a07830]/60 flex flex-col gap-2 shadow-inner">
            <span className="font-['MStiffHei_PRC_UltraBold'] font-black text-sm text-[#f6d478] uppercase">
              Multiplier Elimination Ladder
            </span>
            <div className="grid grid-cols-2 gap-2 text-center">
              <div className="p-2 rounded bg-[#132036] border border-[#1e2e48]">
                <div className="text-[10px] text-[#aab] font-bold">BASE GAME</div>
                <div className="font-['Georgia'] font-black text-sm text-[#f6d478]">
                  ×1 → ×2 → ×3 → ×5
                </div>
              </div>
              <div className="p-2 rounded bg-[#132036] border border-[#1e2e48]">
                <div className="text-[10px] text-red-300 font-bold">FREE ROUNDS</div>
                <div className="font-['Georgia'] font-black text-sm text-yellow-300">
                  ×2 → ×4 → ×6 → ×10
                </div>
              </div>
            </div>
          </div>

          {/* Symbol Payouts List */}
          <div className="flex flex-col gap-2">
            <span className="font-['MStiffHei_PRC_UltraBold'] font-black text-sm text-[#f6d478] uppercase">
              Symbol Payouts (x Bet)
            </span>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {symbolList.map((symKey) => {
                const info = SYMBOLS[symKey];
                return (
                  <div
                    key={symKey}
                    className="p-2.5 rounded-xl bg-[#0d1728] border border-[#1e2e48] flex items-center gap-3"
                  >
                    <div
                      className={`w-11 h-14 shrink-0 rounded overflow-hidden shadow-md ${
                        symKey === 'SC'
                          ? 'card-scatter'
                          : symKey === 'G'
                          ? 'card-gold'
                          : 'card-glass'
                      }`}
                    >
                      <SymbolArtwork
                        symbol={symKey}
                        isWild={symKey === 'G'}
                      />
                    </div>

                    <div className="flex-1 flex flex-col">
                      <span className="font-bold text-sm text-white">
                        {info.name}
                      </span>
                      <div className="flex items-center gap-2 font-['Georgia'] text-[11px] text-[#f6d478] font-bold mt-0.5">
                        <span>5: {info.payouts[5]}x</span>
                        <span>4: {info.payouts[4]}x</span>
                        <span>3: {info.payouts[3]}x</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-3 border-t border-[#22304a] bg-[#0a1526] flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2 rounded-xl bg-gradient-to-b from-[#ffe9a8] via-[#f2b83c] to-[#d07810] text-[#7a1000] font-black text-xs uppercase tracking-wider cursor-pointer active:scale-95"
          >
            Close
          </button>
        </div>
      </motion.div>
    </div>
  );
};

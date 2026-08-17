import React from 'react';
import { motion } from 'motion/react';
import { X, Sparkles, ShoppingCart } from 'lucide-react';

interface BuyBonusModalProps {
  isOpen: boolean;
  bet: number;
  balance: number;
  onClose: () => void;
  onConfirmBuy: () => void;
}

export const BuyBonusModal: React.FC<BuyBonusModalProps> = ({
  isOpen,
  bet,
  balance,
  onClose,
  onConfirmBuy,
}) => {
  if (!isOpen) return null;

  const cost = bet * 50;
  const canAfford = balance >= cost;

  return (
    <div className="fixed inset-0 bg-black/80 z-[70] flex items-center justify-center p-3 backdrop-blur-sm select-none">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="w-full max-w-sm bg-gradient-to-b from-[#132036] to-[#0a1424] border-2 border-[#b98a2e] rounded-2xl p-4 flex flex-col items-center text-center shadow-[0_12px_36px_rgba(0,0,0,0.95)]"
      >
        {/* Header */}
        <div className="w-full flex items-center justify-between pb-2 border-b border-[#22304a]">
          <div className="flex items-center gap-1.5 text-[#ff7a45]">
            <ShoppingCart className="w-4 h-4" />
            <span className="font-['MStiffHei_PRC_UltraBold'] font-extrabold text-sm text-[#fff6d8] uppercase">
              BUY BONUS ROUNDS
            </span>
          </div>
          <button
            onClick={onClose}
            aria-label="Close"
            className="w-7 h-7 rounded-full btn-dark flex items-center justify-center text-[#cfd6e4] hover:text-white cursor-pointer active:scale-95"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Feature Icon & Info */}
        <div className="my-4 flex flex-col items-center">
          <div className="w-14 h-14 rounded-full bg-gradient-to-b from-[#ff7a45] to-[#c01e0e] border-2 border-[#ffd25e] flex items-center justify-center shadow-[0_0_20px_rgba(239,68,68,0.7)] mb-2">
            <Sparkles className="w-7 h-7 text-[#fff6d8]" />
          </div>

          <h3 className="font-['Georgia'] font-black text-xl text-[#f6d478] uppercase">
            10 Free Rounds
          </h3>
          <p className="text-xs text-[#cfd6e4] mt-1 max-w-[260px]">
            Guaranteed 3+ Scatters landing with boosted <strong>×2, ×4, ×6, ×10</strong> cascade multipliers!
          </p>
        </div>

        {/* Cost Details */}
        <div className="w-full p-3 rounded-xl bg-[#0d1728] border border-[#1e2e48] flex flex-col gap-1 mb-4">
          <div className="flex justify-between items-center text-xs">
            <span className="text-[#aab]">Current Bet:</span>
            <span className="font-bold text-white">${bet.toFixed(2)}</span>
          </div>
          <div className="flex justify-between items-center text-xs">
            <span className="text-[#aab]">Multiplier:</span>
            <span className="font-bold text-[#f6b01a]">50×</span>
          </div>
          <div className="pt-2 mt-1 border-t border-[#1e2e48] flex justify-between items-center text-sm font-bold">
            <span className="text-[#e8d9b0]">Feature Cost:</span>
            <span className="text-base text-yellow-300">${cost.toFixed(2)}</span>
          </div>
        </div>

        {/* Actions */}
        <div className="w-full flex gap-2">
          <button
            onClick={onClose}
            className="flex-1 py-2.5 rounded-xl btn-dark text-xs font-bold text-[#aab] uppercase hover:text-white cursor-pointer active:scale-95"
          >
            Cancel
          </button>

          <button
            onClick={() => {
              if (canAfford) {
                onConfirmBuy();
                onClose();
              }
            }}
            disabled={!canAfford}
            className="flex-1 py-2.5 rounded-xl bg-gradient-to-b from-[#ff7a45] to-[#c01e0e] border border-[#ffd25e] text-white font-black text-xs uppercase tracking-wider shadow-[0_2px_10px_rgba(192,30,14,0.7)] active:scale-95 disabled:opacity-40 cursor-pointer"
          >
            {canAfford ? 'Confirm Buy' : 'Low Balance'}
          </button>
        </div>
      </motion.div>
    </div>
  );
};

import React from 'react';
import { Menu, ShoppingCart, Settings } from 'lucide-react';

interface HeaderBarProps {
  onOpenMenu: () => void;
  onOpenBuyBonus: () => void;
  onOpenSettings: () => void;
  isFreeSpinsActive?: boolean;
}

export const HeaderBar: React.FC<HeaderBarProps> = ({
  onOpenMenu,
  onOpenBuyBonus,
  onOpenSettings,
  isFreeSpinsActive = false,
}) => {
  return (
    <header className="relative w-full z-20 pt-2 pb-1 px-3 flex items-center justify-between select-none">
      {/* 1. Left: Menu Button */}
      <button
        id="menuBtn"
        onClick={onOpenMenu}
        aria-label="Open Menu"
        className="w-9 h-9 btn-dark flex items-center justify-center text-[#f6d478] hover:border-[#f6b01a] active:scale-95 transition-all cursor-pointer"
      >
        <Menu className="w-5 h-5 text-[#f6d478]" />
      </button>

      {/* 2. Center: Logo & Brand Wrap */}
      <div className="flex flex-col items-center justify-center">
        {/* NexBet65 Brand Badge Pill */}
        <div className="bg-[#111111] border border-[#333333] px-2 py-0.5 rounded-full flex items-center gap-0.5 shadow-sm">
          <span className="font-sans font-black italic text-[10px] text-white tracking-tight">
            NexBet
          </span>
          <span className="font-sans font-black italic text-[10px] text-[#f6a41c]">
            65
          </span>
        </div>

        {/* SuperAce Sheen Title */}
        <div className="title-superace uppercase mt-0.5">
          SuperAce
        </div>
      </div>

      {/* 3. Right: BUY BONUS Button or Settings */}
      <div className="flex items-center gap-1.5">
        <button
          id="buyBtn"
          onClick={onOpenBuyBonus}
          disabled={isFreeSpinsActive}
          aria-label="Buy Bonus"
          className="h-8 px-2.5 rounded-full bg-gradient-to-b from-[#ff7a45] to-[#c01e0e] border border-[#ffd25e] shadow-[0_2px_8px_rgba(192,30,14,0.7)] flex items-center gap-1 text-white active:scale-95 hover:brightness-110 disabled:opacity-50 cursor-pointer transition-all"
        >
          <ShoppingCart className="w-3.5 h-3.5 text-[#fff6d8]" />
          <span className="font-['MStiffHei_PRC_UltraBold'] font-black text-[9px] text-white tracking-wider uppercase">
            BUY BONUS
          </span>
        </button>
      </div>
    </header>
  );
};

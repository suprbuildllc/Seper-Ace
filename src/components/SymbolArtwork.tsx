import React from 'react';
import { SymbolType } from '../types';

interface SymbolArtworkProps {
  symbol: SymbolType;
  isGoldenCard?: boolean;
  isWild?: boolean;
  isWinning?: boolean;
  isConverting?: boolean;
}

export const SymbolArtwork: React.FC<SymbolArtworkProps> = ({
  symbol,
  isGoldenCard = false,
  isWild = false,
  isWinning = false,
  isConverting = false,
}) => {
  // 1. Golden Wild Coin Medallion (G or isWild)
  if (symbol === 'G' || isWild) {
    return (
      <div className="relative w-full h-full flex items-center justify-center p-0.5 select-none overflow-hidden">
        <svg viewBox="0 0 100 125" className="w-full h-full filter drop-shadow-[0_3px_8px_rgba(0,0,0,0.85)]">
          <defs>
            <radialGradient id="gCoinBase" cx="50%" cy="40%" r="55%">
              <stop offset="0%" stopColor="#fffdf0" />
              <stop offset="20%" stopColor="#fef08a" />
              <stop offset="48%" stopColor="#eab308" />
              <stop offset="78%" stopColor="#b45309" />
              <stop offset="100%" stopColor="#713f12" />
            </radialGradient>
            <linearGradient id="gCoinRim3D" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fffdf0" />
              <stop offset="25%" stopColor="#fde047" />
              <stop offset="50%" stopColor="#ca8a04" />
              <stop offset="80%" stopColor="#78350f" />
              <stop offset="100%" stopColor="#fef08a" />
            </linearGradient>
            <linearGradient id="gWildBannerGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#b91c1c" />
              <stop offset="40%" stopColor="#7f1d1d" />
              <stop offset="100%" stopColor="#450a0a" />
            </linearGradient>
            <linearGradient id="gGoldText" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="45%" stopColor="#fef08a" />
              <stop offset="100%" stopColor="#eab308" />
            </linearGradient>
            <filter id="wildGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="2" stdDeviation="2" floodColor="#000000" floodOpacity="0.8" />
            </filter>
          </defs>

          {/* Outer Coin Rim with Milled Teeth */}
          <circle cx="50" cy="56" r="44" fill="#713f12" />
          <circle cx="50" cy="56" r="43" fill="url(#gCoinRim3D)" stroke="#451a03" strokeWidth="1" />
          
          {/* Milled Edge Notches */}
          <g stroke="#92400e" strokeWidth="1.5" opacity="0.6">
            {[0, 15, 30, 45, 60, 75, 90, 105, 120, 135, 150, 165, 180, 195, 210, 225, 240, 255, 270, 285, 300, 315, 330, 345].map((angle) => (
              <line
                key={angle}
                x1="50"
                y1="13"
                x2="50"
                y2="17"
                transform={`rotate(${angle} 50 56)`}
              />
            ))}
          </g>

          {/* Main Coin Face */}
          <circle cx="50" cy="56" r="39" fill="url(#gCoinBase)" stroke="#ca8a04" strokeWidth="1.2" />
          <circle cx="50" cy="56" r="35" fill="none" stroke="#fef08a" strokeWidth="1" strokeDasharray="2 1.5" opacity="0.8" />

          {/* Sunburst Flare Beams */}
          <g opacity="0.3" fill="#ffffff">
            {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((angle) => (
              <polygon key={angle} points="50,22 52.5,42 47.5,42" transform={`rotate(${angle} 50 56)`} />
            ))}
          </g>

          {/* Center 3D Royal Spade Relief */}
          <g filter="url(#wildGlow)">
            {/* Spade Drop Shadow Base */}
            <path
              d="M 50 28 C 41 40 30 50 30 61 C 30 70 37 76 45 76 C 47.5 76 49 74.5 50 73.5 C 51 74.5 52.5 76 55 76 C 63 76 70 70 70 61 C 70 50 59 40 50 28 Z"
              fill="#581c87"
            />
            {/* 3D Gold Spade Body */}
            <path
              d="M 50 30 C 42 41 32 51 32 61 C 32 68 38 74 45 74 C 47.5 74 49 73 50 72 C 51 73 52.5 74 55 74 C 62 74 68 68 68 61 C 68 51 58 41 50 30 Z"
              fill="url(#gCoinRim3D)"
              stroke="#fef08a"
              strokeWidth="1"
            />
            {/* Spade Stem */}
            <polygon points="50,68 44,83 56,83" fill="#581c87" />
            <polygon points="50,70 46,81 54,81" fill="url(#gCoinRim3D)" />
            {/* Crown Atop Spade */}
            <polygon points="40,46 43,38 47,43 50,36 53,43 57,38 60,46" fill="#fef08a" stroke="#854d0e" strokeWidth="0.8" />
            <circle cx="50" cy="36" r="1.5" fill="#ef4444" />
          </g>

          {/* 3D Red Enamel WILD Plaque */}
          <g filter="url(#wildGlow)">
            {/* Outer Gold Plaque Frame */}
            <rect x="12" y="80" width="76" height="24" rx="4" fill="#ca8a04" stroke="#fef08a" strokeWidth="1.5" />
            {/* Inner Red Enamel Center */}
            <rect x="14" y="82" width="72" height="20" rx="3" fill="url(#gWildBannerGrad)" />
            {/* Gold Corner Rivets */}
            <circle cx="16" cy="84" r="1.2" fill="#fef08a" />
            <circle cx="84" cy="84" r="1.2" fill="#fef08a" />
            <circle cx="16" cy="100" r="1.2" fill="#fef08a" />
            <circle cx="84" cy="100" r="1.2" fill="#fef08a" />
            {/* WILD Bold Dimensional Typography */}
            <text
              x="50"
              y="97.5"
              textAnchor="middle"
              fill="url(#gGoldText)"
              fontSize="16"
              fontWeight="900"
              fontFamily="Georgia, serif"
              letterSpacing="2.5"
              stroke="#450a0a"
              strokeWidth="0.8"
            >
              WILD
            </text>
          </g>
        </svg>
      </div>
    );
  }

  // 2. Scatter Symbol (SC) — Royal Ruby Gem Medallion with Gold $
  if (symbol === 'SC') {
    return (
      <div className="relative w-full h-full flex items-center justify-center p-0.5 select-none overflow-hidden">
        <svg viewBox="0 0 100 125" className="w-full h-full filter drop-shadow-[0_4px_10px_rgba(225,29,72,0.8)] animate-scatter-pulse">
          <defs>
            <radialGradient id="scRubyBg" cx="50%" cy="38%" r="60%">
              <stop offset="0%" stopColor="#f43f5e" />
              <stop offset="35%" stopColor="#be123c" />
              <stop offset="70%" stopColor="#881337" />
              <stop offset="100%" stopColor="#31030d" />
            </radialGradient>
            <radialGradient id="scCoinGrad" cx="50%" cy="36%" r="55%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="25%" stopColor="#fef08a" />
              <stop offset="55%" stopColor="#eab308" />
              <stop offset="85%" stopColor="#a16207" />
              <stop offset="100%" stopColor="#713f12" />
            </radialGradient>
            <linearGradient id="scRibbonGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#78350f" />
              <stop offset="30%" stopColor="#451a03" />
              <stop offset="100%" stopColor="#1e0b02" />
            </linearGradient>
            <filter id="scGoldGlow">
              <feDropShadow dx="0" dy="2" stdDeviation="2.5" floodColor="#000000" floodOpacity="0.9" />
            </filter>
          </defs>

          {/* Crimson Royal Bezel Frame with Gold Studs */}
          <circle cx="50" cy="52" r="44" fill="#31030d" stroke="#ca8a04" strokeWidth="2.5" />
          <circle cx="50" cy="52" r="41" fill="url(#scRubyBg)" stroke="#ffd25e" strokeWidth="1.2" />

          {/* Outer Gem Studs */}
          {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
            <circle
              key={angle}
              cx="50"
              cy="11"
              r="2"
              fill="#fde047"
              stroke="#713f12"
              strokeWidth="0.6"
              transform={`rotate(${angle} 50 52)`}
            />
          ))}

          {/* Center Minted Gold Dollar Medallion */}
          <g filter="url(#scGoldGlow)">
            <circle cx="50" cy="48" r="28" fill="url(#scCoinGrad)" stroke="#713f12" strokeWidth="1.8" />
            <circle cx="50" cy="48" r="24.5" fill="none" stroke="#fef08a" strokeWidth="1" strokeDasharray="2 1.5" />

            {/* Radiant Rays */}
            <g opacity="0.35" fill="#ffffff">
              {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
                <polygon key={angle} points="50,26 51.5,38 48.5,38" transform={`rotate(${angle} 50 48)`} />
              ))}
            </g>

            {/* 3D Deep Gold Embossed $ Sign */}
            <text
              x="50"
              y="60"
              textAnchor="middle"
              fill="#713f12"
              fontSize="34"
              fontWeight="900"
              fontFamily="Georgia, serif"
            >
              $
            </text>
            <text
              x="50"
              y="58.5"
              textAnchor="middle"
              fill="#fffdf0"
              fontSize="33"
              fontWeight="900"
              fontFamily="Georgia, serif"
            >
              $
            </text>
          </g>

          {/* SCATTER Ribbon Plaque at Bottom */}
          <g filter="url(#scGoldGlow)">
            <path
              d="M 12 85 L 88 85 L 82 105 L 18 105 Z"
              fill="url(#scRibbonGrad)"
              stroke="#ffd25e"
              strokeWidth="1.5"
            />
            <path d="M 16 87 L 84 87" stroke="#fef08a" strokeWidth="0.8" opacity="0.7" />
            <text
              x="50"
              y="100"
              textAnchor="middle"
              fill="#fef08a"
              fontSize="12.5"
              fontWeight="900"
              fontFamily="Arial, sans-serif"
              letterSpacing="2"
              stroke="#451a03"
              strokeWidth="0.6"
            >
              SCATTER
            </text>
          </g>
        </svg>
      </div>
    );
  }

  // 3. Regular Playing Cards (A, K, Q, J, S)
  // Determine Card Rank & Micro Suit Configuration
  const isAce = symbol === 'A';
  const isKing = symbol === 'K';
  const isQueen = symbol === 'Q';
  const isJack = symbol === 'J';
  const isSpade = symbol === 'S';

  const rankText = isSpade ? '10' : symbol;
  const rankColor = isGoldenCard
    ? 'text-[#713f12]'
    : isAce
    ? 'text-[#0f172a]'
    : isKing
    ? 'text-[#0e2a6d]'
    : isQueen
    ? 'text-[#991b1b]'
    : isJack
    ? 'text-[#14532d]'
    : 'text-[#1e293b]';

  return (
    <div className="relative w-full h-full flex items-center justify-center p-0.5 select-none overflow-hidden">
      {/* Real Card Inner Hairline Border */}
      <div
        className={`absolute inset-[3px] rounded-[4px] pointer-events-none z-5 border ${
          isGoldenCard
            ? 'border-[#92400e]/30'
            : 'border-[#475569]/20'
        }`}
      />

      {/* Top-Left Authentic Card Index (Rank + Suit Pip) */}
      <div className="absolute top-1 left-1.5 z-10 flex flex-col items-center pointer-events-none leading-none">
        <span
          className={`font-['MStiffHei_PRC_UltraBold'] font-extrabold ${
            isSpade ? 'text-[11px]' : 'text-[13px]'
          } ${rankColor} drop-shadow-[0_1px_1px_rgba(255,255,255,0.8)]`}
        >
          {rankText}
        </span>
        {/* Micro Suit Pip */}
        <span
          className={`text-[9px] -mt-0.5 ${
            isQueen ? 'text-[#dc2626]' : isJack ? 'text-[#16a34a]' : 'text-[#1e293b]'
          }`}
        >
          {isQueen ? '♥' : isJack ? '♣' : '♠'}
        </span>
      </div>

      {/* Bottom-Right Inverted Authentic Card Index */}
      <div className="absolute bottom-1 right-1.5 z-10 flex flex-col items-center pointer-events-none leading-none rotate-180">
        <span
          className={`font-['MStiffHei_PRC_UltraBold'] font-extrabold ${
            isSpade ? 'text-[11px]' : 'text-[13px]'
          } ${rankColor} drop-shadow-[0_1px_1px_rgba(255,255,255,0.8)]`}
        >
          {rankText}
        </span>
        {/* Micro Suit Pip */}
        <span
          className={`text-[9px] -mt-0.5 ${
            isQueen ? 'text-[#dc2626]' : isJack ? 'text-[#16a34a]' : 'text-[#1e293b]'
          }`}
        >
          {isQueen ? '♥' : isJack ? '♣' : '♠'}
        </span>
      </div>

      {/* Centerpiece Vector Illustration with Rich Realism */}
      <div className="w-full h-full flex items-center justify-center p-2 z-6">
        {/* === ACE OF SPADES / SUPER ACE === */}
        {isAce && (
          <svg viewBox="0 0 100 120" className="w-full h-full filter drop-shadow-[0_2px_5px_rgba(0,0,0,0.55)]">
            <defs>
              <linearGradient id="aceSpadeGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#334155" />
                <stop offset="35%" stopColor="#1e293b" />
                <stop offset="80%" stopColor="#0f172a" />
                <stop offset="100%" stopColor="#020617" />
              </linearGradient>
              <linearGradient id="aceGoldFiligree" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="25%" stopColor="#fde047" />
                <stop offset="60%" stopColor="#ca8a04" />
                <stop offset="100%" stopColor="#854d0e" />
              </linearGradient>
              <radialGradient id="aceSolarRays" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#fef08a" stopOpacity="0.6" />
                <stop offset="60%" stopColor="#ca8a04" stopOpacity="0.2" />
                <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Radiating Guilloche Solar Backdrop */}
            <circle cx="50" cy="56" r="36" fill="url(#aceSolarRays)" />
            <g stroke="url(#aceGoldFiligree)" strokeWidth="0.6" opacity="0.45">
              {[0, 20, 40, 60, 80, 100, 120, 140, 160, 180, 200, 220, 240, 260, 280, 300, 320, 340].map((angle) => (
                <line key={angle} x1="50" y1="26" x2="50" y2="34" transform={`rotate(${angle} 50 56)`} />
              ))}
            </g>

            {/* Grand Masterwork 3D Spade Base */}
            <path
              d="M 50 16 C 36 34 20 48 20 64 C 20 78 32 86 44 86 C 47.5 86 49.5 84 50 83 C 50.5 84 52.5 86 56 86 C 68 86 80 78 80 64 C 80 48 64 34 50 16 Z"
              fill="url(#aceSpadeGrad)"
              stroke="url(#aceGoldFiligree)"
              strokeWidth="1.8"
            />
            {/* Spade Stem */}
            <polygon points="50,72 40,96 60,96" fill="url(#aceSpadeGrad)" stroke="url(#aceGoldFiligree)" strokeWidth="1.2" />

            {/* Inner Victorian Filigree Scrollwork */}
            <path
              d="M 50 26 C 41 38 30 48 30 62 C 30 71 36 77 44 77 C 47 77 49 75.5 50 74.5 C 51 75.5 53 77 56 77 C 64 77 70 71 70 62 C 70 48 59 38 50 26 Z"
              fill="none"
              stroke="url(#aceGoldFiligree)"
              strokeWidth="1.4"
            />

            {/* Baroque Vine Scrolls Inside */}
            <path d="M 50 36 Q 42 48 40 60 Q 46 64 48 54" fill="none" stroke="url(#aceGoldFiligree)" strokeWidth="1" />
            <path d="M 50 36 Q 58 48 60 60 Q 54 64 52 54" fill="none" stroke="url(#aceGoldFiligree)" strokeWidth="1" />

            {/* Center Royal Crown Emblem */}
            <polygon points="40,54 44,44 48,49 50,42 52,49 56,44 60,54" fill="url(#aceGoldFiligree)" stroke="#854d0e" strokeWidth="0.6" />
            <circle cx="50" cy="42" r="1.6" fill="#ef4444" />
            <circle cx="44" cy="44" r="1.2" fill="#3b82f6" />
            <circle cx="56" cy="44" r="1.2" fill="#3b82f6" />

            {/* Central Star Gem */}
            <circle cx="50" cy="58" r="4" fill="#ffffff" />
            <circle cx="50" cy="58" r="2.5" fill="#facc15" />

            {/* Gold Ribbon Underneath with "SUPER ACE" */}
            <path d="M 24 100 L 76 100 L 70 112 L 30 112 Z" fill="#713f12" stroke="#fef08a" strokeWidth="1" />
            <text
              x="50"
              y="109"
              textAnchor="middle"
              fill="#fef08a"
              fontSize="7.5"
              fontWeight="900"
              fontFamily="Georgia, serif"
              letterSpacing="1.2"
            >
              SUPER ACE
            </text>
          </svg>
        )}

        {/* === KING (K) — ROYAL EMPEROR WITH CROWN & SWORD === */}
        {isKing && (
          <svg viewBox="0 0 100 120" className="w-full h-full filter drop-shadow-[0_2px_5px_rgba(0,0,0,0.5)]">
            <defs>
              <linearGradient id="kRobeGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#1e3a8a" />
                <stop offset="50%" stopColor="#172554" />
                <stop offset="100%" stopColor="#0f172a" />
              </linearGradient>
              <linearGradient id="kGoldCrown" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="30%" stopColor="#fde047" />
                <stop offset="70%" stopColor="#ca8a04" />
                <stop offset="100%" stopColor="#854d0e" />
              </linearGradient>
              <linearGradient id="kSteelSword" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#e2e8f0" />
                <stop offset="50%" stopColor="#ffffff" />
                <stop offset="100%" stopColor="#94a3b8" />
              </linearGradient>
            </defs>

            {/* Royal Imperial Robe */}
            <path
              d="M 20 106 L 80 106 L 74 60 L 26 60 Z"
              fill="url(#kRobeGrad)"
              stroke="#3b82f6"
              strokeWidth="1.2"
            />
            {/* White Ermine Fur Collar with Black Spots */}
            <path d="M 28 60 Q 50 74 72 60 Q 50 66 28 60 Z" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="0.8" />
            <circle cx="42" cy="65" r="1" fill="#0f172a" />
            <circle cx="50" cy="67" r="1.2" fill="#0f172a" />
            <circle cx="58" cy="65" r="1" fill="#0f172a" />

            {/* King Noble Face */}
            <ellipse cx="50" cy="50" rx="14" ry="16" fill="#ffedd5" stroke="#ea580c" strokeWidth="0.8" />
            
            {/* Noble Beard & Mustache */}
            <path
              d="M 38 52 C 38 68 44 76 50 76 C 56 76 62 68 62 52 C 58 56 54 58 50 58 C 46 58 42 56 38 52 Z"
              fill="#f1f5f9"
              stroke="#cbd5e1"
              strokeWidth="0.8"
            />
            {/* Mustache */}
            <path d="M 42 52 Q 50 57 58 52 Q 50 54 42 52 Z" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="0.6" />
            
            {/* Eyes & Brows */}
            <path d="M 42 45 Q 46 43 48 45" stroke="#475569" strokeWidth="1.2" fill="none" />
            <path d="M 52 45 Q 54 43 58 45" stroke="#475569" strokeWidth="1.2" fill="none" />
            <circle cx="45" cy="48" r="1.4" fill="#0f172a" />
            <circle cx="55" cy="48" r="1.4" fill="#0f172a" />
            <circle cx="45.5" cy="47.5" r="0.5" fill="#ffffff" />
            <circle cx="55.5" cy="47.5" r="0.5" fill="#ffffff" />

            {/* Imperial 3D Gold Crown */}
            <polygon
              points="32,38 36,18 43,28 50,14 57,28 64,18 68,38"
              fill="url(#kGoldCrown)"
              stroke="#713f12"
              strokeWidth="1.2"
            />
            {/* Crown Jewels */}
            <circle cx="50" cy="15" r="2.5" fill="#ef4444" stroke="#7f1d1d" strokeWidth="0.6" />
            <circle cx="36" cy="19" r="2" fill="#3b82f6" stroke="#1e3a8a" strokeWidth="0.6" />
            <circle cx="64" cy="19" r="2" fill="#3b82f6" stroke="#1e3a8a" strokeWidth="0.6" />
            <circle cx="50" cy="34" r="1.8" fill="#10b981" />
            <circle cx="42" cy="34" r="1.5" fill="#ef4444" />
            <circle cx="58" cy="34" r="1.5" fill="#ef4444" />

            {/* Ceremonial Sword on Right */}
            <g filter="drop-shadow(0 2px 3px rgba(0,0,0,0.5))">
              <line x1="78" y1="26" x2="78" y2="100" stroke="url(#kSteelSword)" strokeWidth="3.2" strokeLinecap="round" />
              <line x1="70" y1="42" x2="86" y2="42" stroke="url(#kGoldCrown)" strokeWidth="3.5" strokeLinecap="round" />
              <circle cx="78" cy="103" r="3.5" fill="url(#kGoldCrown)" />
              <circle cx="78" cy="42" r="1.6" fill="#ef4444" />
            </g>
          </svg>
        )}

        {/* === QUEEN (Q) — ROYAL EMPRESS WITH TIARA & ROSE === */}
        {isQueen && (
          <svg viewBox="0 0 100 120" className="w-full h-full filter drop-shadow-[0_2px_5px_rgba(0,0,0,0.5)]">
            <defs>
              <linearGradient id="qGownGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#be123c" />
                <stop offset="50%" stopColor="#881337" />
                <stop offset="100%" stopColor="#4c0519" />
              </linearGradient>
              <linearGradient id="qGoldHair" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#fef08a" />
                <stop offset="40%" stopColor="#eab308" />
                <stop offset="100%" stopColor="#854d0e" />
              </linearGradient>
              <linearGradient id="qTiaraGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="35%" stopColor="#fde047" />
                <stop offset="80%" stopColor="#ca8a04" />
                <stop offset="100%" stopColor="#854d0e" />
              </linearGradient>
            </defs>

            {/* Crimson Velvet Royal Gown */}
            <path
              d="M 22 106 L 78 106 L 72 62 L 28 62 Z"
              fill="url(#qGownGrad)"
              stroke="#fb7185"
              strokeWidth="1.2"
            />
            {/* Golden Lace Collar */}
            <path d="M 32 62 Q 50 74 68 62" stroke="#fef08a" strokeWidth="2" fill="none" />
            <circle cx="50" cy="71" r="2" fill="#fef08a" />

            {/* Flowing Golden Curls */}
            <path d="M 34 40 Q 26 56 28 78 Q 36 70 36 56 Z" fill="url(#qGoldHair)" />
            <path d="M 66 40 Q 74 56 72 78 Q 64 70 64 56 Z" fill="url(#qGoldHair)" />

            {/* Queen Graceful Face */}
            <ellipse cx="50" cy="50" rx="13" ry="15" fill="#fff1f2" stroke="#f43f5e" strokeWidth="0.8" />
            
            {/* Delicate Features, Blush, Rose Lips */}
            <circle cx="40" cy="54" r="3.5" fill="#fecdd3" opacity="0.6" />
            <circle cx="60" cy="54" r="3.5" fill="#fecdd3" opacity="0.6" />
            {/* Eyes */}
            <path d="M 42 46 Q 46 44 48 46" stroke="#475569" strokeWidth="1.2" fill="none" />
            <path d="M 52 46 Q 54 44 58 46" stroke="#475569" strokeWidth="1.2" fill="none" />
            <circle cx="45" cy="48" r="1.3" fill="#0f172a" />
            <circle cx="55" cy="48" r="1.3" fill="#0f172a" />
            <circle cx="45.4" cy="47.6" r="0.4" fill="#ffffff" />
            <circle cx="55.4" cy="47.6" r="0.4" fill="#ffffff" />
            {/* Red Lips */}
            <path d="M 46 58 Q 50 61 54 58 Q 50 63 46 58 Z" fill="#e11d48" />

            {/* Jeweled Diamond Tiara */}
            <polygon
              points="34,38 40,24 47,30 50,20 53,30 60,24 66,38"
              fill="url(#qTiaraGrad)"
              stroke="#713f12"
              strokeWidth="1"
            />
            <circle cx="50" cy="21" r="2.2" fill="#38bdf8" stroke="#0284c7" strokeWidth="0.5" />
            <circle cx="40" cy="25" r="1.8" fill="#f43f5e" stroke="#be123c" strokeWidth="0.5" />
            <circle cx="60" cy="25" r="1.8" fill="#f43f5e" stroke="#be123c" strokeWidth="0.5" />

            {/* Glowing Royal Crimson Rose */}
            <g filter="drop-shadow(0 2px 4px rgba(225,29,72,0.6))">
              <circle cx="76" cy="86" r="8" fill="#e11d48" stroke="#be123c" strokeWidth="1" />
              <circle cx="76" cy="86" r="5" fill="#f43f5e" />
              <circle cx="75" cy="85" r="2" fill="#ffffff" opacity="0.6" />
              <path d="M 76 94 L 76 106" stroke="#16a34a" strokeWidth="2.2" strokeLinecap="round" />
              <path d="M 76 100 Q 82 98 84 102" stroke="#16a34a" strokeWidth="1.5" fill="none" />
            </g>
          </svg>
        )}

        {/* === JACK (J) — ROYAL KNIGHT IN ARMOR === */}
        {isJack && (
          <svg viewBox="0 0 100 120" className="w-full h-full filter drop-shadow-[0_2px_5px_rgba(0,0,0,0.5)]">
            <defs>
              <linearGradient id="jArmorGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#f8fafc" />
                <stop offset="40%" stopColor="#cbd5e1" />
                <stop offset="80%" stopColor="#64748b" />
                <stop offset="100%" stopColor="#334155" />
              </linearGradient>
              <linearGradient id="jTunicGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#15803d" />
                <stop offset="60%" stopColor="#166534" />
                <stop offset="100%" stopColor="#052e16" />
              </linearGradient>
              <linearGradient id="jPlumeGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#4ade80" />
                <stop offset="50%" stopColor="#16a34a" />
                <stop offset="100%" stopColor="#14532d" />
              </linearGradient>
            </defs>

            {/* Emerald Knight Tunic & Breastplate */}
            <path
              d="M 22 106 L 78 106 L 72 60 L 28 60 Z"
              fill="url(#jTunicGrad)"
              stroke="#22c55e"
              strokeWidth="1.2"
            />
            {/* Steel Gorget / Chestplate */}
            <path
              d="M 34 60 L 66 60 L 58 84 L 42 84 Z"
              fill="url(#jArmorGrad)"
              stroke="#ca8a04"
              strokeWidth="1.2"
            />
            {/* Gold Fleur-de-lis Crest on Armor */}
            <circle cx="50" cy="70" r="2.5" fill="#facc15" />
            <polygon points="50,64 47,72 53,72" fill="#facc15" />

            {/* Gallant Jack Face */}
            <ellipse cx="50" cy="48" rx="13" ry="15" fill="#ffedd5" stroke="#ea580c" strokeWidth="0.8" />
            {/* Eyes */}
            <path d="M 42 44 Q 46 42 48 44" stroke="#334155" strokeWidth="1.2" fill="none" />
            <path d="M 52 44 Q 54 42 58 44" stroke="#334155" strokeWidth="1.2" fill="none" />
            <circle cx="45" cy="47" r="1.3" fill="#0f172a" />
            <circle cx="55" cy="47" r="1.3" fill="#0f172a" />
            <path d="M 46 56 Q 50 58 54 56" stroke="#c2410c" strokeWidth="1.2" fill="none" />

            {/* Steel Knight Helm */}
            <path
              d="M 34 40 C 34 26 42 20 50 20 C 58 20 66 26 66 40 Z"
              fill="url(#jArmorGrad)"
              stroke="#334155"
              strokeWidth="1.2"
            />
            <line x1="38" y1="36" x2="62" y2="36" stroke="#ca8a04" strokeWidth="1.5" />

            {/* Flowing Emerald Plume */}
            <path
              d="M 50 20 Q 72 8 82 22 Q 68 22 50 24"
              fill="url(#jPlumeGrad)"
              stroke="#15803d"
              strokeWidth="1"
            />

            {/* Steel Halberd / Axe on Right */}
            <g filter="drop-shadow(0 2px 3px rgba(0,0,0,0.5))">
              <line x1="80" y1="20" x2="80" y2="106" stroke="#ca8a04" strokeWidth="3" />
              <polygon points="80,30 92,18 92,44" fill="url(#jArmorGrad)" stroke="#334155" strokeWidth="1" />
              <polygon points="80,24 84,12 80,10" fill="url(#jArmorGrad)" />
            </g>
          </svg>
        )}

        {/* === 10 / SPADE (S) — ORNATE 3D CHISELED SPADE === */}
        {isSpade && (
          <svg viewBox="0 0 100 120" className="w-full h-full filter drop-shadow-[0_2px_5px_rgba(0,0,0,0.5)]">
            <defs>
              <linearGradient id="sObsidianGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#475569" />
                <stop offset="45%" stopColor="#1e293b" />
                <stop offset="85%" stopColor="#0f172a" />
                <stop offset="100%" stopColor="#020617" />
              </linearGradient>
              <linearGradient id="sEdgeBevel" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#cbd5e1" />
                <stop offset="50%" stopColor="#64748b" />
                <stop offset="100%" stopColor="#1e293b" />
              </linearGradient>
            </defs>

            {/* 3D Chiseled Spade Body */}
            <path
              d="M 50 20 C 38 38 24 50 24 64 C 24 76 34 84 45 84 C 47.5 84 49 82.5 50 81.5 C 51 82.5 52.5 84 55 84 C 66 84 76 76 76 64 C 76 50 62 38 50 20 Z"
              fill="url(#sObsidianGrad)"
              stroke="url(#sEdgeBevel)"
              strokeWidth="2"
            />
            {/* Spade Base */}
            <polygon points="50,72 42,94 58,94" fill="url(#sObsidianGrad)" stroke="url(#sEdgeBevel)" strokeWidth="1.5" />

            {/* 3D Bevel Facet Ridge (Left Light / Right Shadow) */}
            <path
              d="M 50 20 C 38 38 24 50 24 64 C 24 76 34 84 45 84 C 47.5 84 49 82.5 50 81.5 L 50 20 Z"
              fill="#ffffff"
              opacity="0.12"
            />

            {/* Center Ornate Medallion */}
            <circle cx="50" cy="56" r="10" fill="#0f172a" stroke="#94a3b8" strokeWidth="1.2" />
            <circle cx="50" cy="56" r="6" fill="#64748b" opacity="0.5" />
            <circle cx="50" cy="56" r="2" fill="#ffffff" />
          </svg>
        )}
      </div>
    </div>
  );
};

import React from 'react';
import { SymbolType } from '../types';

interface SymbolArtworkProps {
  symbol: SymbolType;
  isGoldenCard?: boolean;
  isWild?: boolean;
  isGoldenJoker?: boolean;
  isExpandedWild?: boolean;
  isWinning?: boolean;
  isConverting?: boolean;
  megaWidth?: number;
  megaHeight?: number;
}

export const SymbolArtwork: React.FC<SymbolArtworkProps> = ({
  symbol,
  isGoldenCard = false,
  isWild = false,
  isGoldenJoker = false,
  isExpandedWild = false,
  isWinning = false,
  isConverting = false,
  megaWidth,
  megaHeight,
}) => {
  // 1. Golden Joker Wild (JK or isGoldenJoker or isExpandedWild)
  if (symbol === 'JK' || isGoldenJoker || isExpandedWild) {
    return (
      <div className="relative w-full h-full flex items-center justify-center p-0.5 select-none overflow-hidden">
        <svg viewBox="0 0 100 130" className="w-full h-full filter drop-shadow-[0_4px_12px_rgba(236,72,153,0.85)]">
          <defs>
            <radialGradient id="jkCoinBase" cx="50%" cy="40%" r="55%">
              <stop offset="0%" stopColor="#fff1f2" />
              <stop offset="25%" stopColor="#fbcfe8" />
              <stop offset="55%" stopColor="#ec4899" />
              <stop offset="85%" stopColor="#be185d" />
              <stop offset="100%" stopColor="#500724" />
            </radialGradient>
            <linearGradient id="jkGoldBorder" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="25%" stopColor="#fde047" />
              <stop offset="50%" stopColor="#eab308" />
              <stop offset="80%" stopColor="#854d0e" />
              <stop offset="100%" stopColor="#fef08a" />
            </linearGradient>
            <linearGradient id="jkBannerGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#db2777" />
              <stop offset="50%" stopColor="#9d174d" />
              <stop offset="100%" stopColor="#4c0519" />
            </linearGradient>
            <linearGradient id="jkJesterCap" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#9333ea" />
              <stop offset="50%" stopColor="#db2777" />
              <stop offset="100%" stopColor="#f59e0b" />
            </linearGradient>
            <filter id="jkGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="2" stdDeviation="2.5" floodColor="#000000" floodOpacity="0.9" />
            </filter>
          </defs>

          {/* Outer Gold Rim with Diamond Studs */}
          <circle cx="50" cy="54" r="44" fill="#500724" stroke="url(#jkGoldBorder)" strokeWidth="2.5" />
          <circle cx="50" cy="54" r="41" fill="url(#jkCoinBase)" stroke="#ffd25e" strokeWidth="1.2" />

          {/* Outer Gem Studs */}
          {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
            <circle
              key={angle}
              cx="50"
              cy="13"
              r="2"
              fill="#fde047"
              stroke="#500724"
              strokeWidth="0.6"
              transform={`rotate(${angle} 50 54)`}
            />
          ))}

          {/* 3-Peaked Royal Jester Cap */}
          <g filter="url(#jkGlow)">
            {/* Left Cap Horn with Bell */}
            <path
              d="M 50 42 C 40 30 25 22 18 34 C 15 40 22 45 32 44 Z"
              fill="url(#jkJesterCap)"
              stroke="#ffd25e"
              strokeWidth="1.2"
            />
            <circle cx="18" cy="34" r="3.2" fill="#fde047" stroke="#854d0e" strokeWidth="0.8" />
            <circle cx="18" cy="34" r="1" fill="#ffffff" />

            {/* Right Cap Horn with Bell */}
            <path
              d="M 50 42 C 60 30 75 22 82 34 C 85 40 78 45 68 44 Z"
              fill="url(#jkJesterCap)"
              stroke="#ffd25e"
              strokeWidth="1.2"
            />
            <circle cx="82" cy="34" r="3.2" fill="#fde047" stroke="#854d0e" strokeWidth="0.8" />
            <circle cx="82" cy="34" r="1" fill="#ffffff" />

            {/* Center Cap Horn with Crowned Bell */}
            <path
              d="M 40 44 C 45 25 45 16 50 14 C 55 16 55 25 60 44 Z"
              fill="url(#jkGoldBorder)"
              stroke="#854d0e"
              strokeWidth="1.2"
            />
            <circle cx="50" cy="14" r="3.5" fill="#fde047" stroke="#854d0e" strokeWidth="0.8" />
            <circle cx="50" cy="14" r="1.2" fill="#ef4444" />

            {/* Joker Face */}
            <ellipse cx="50" cy="54" rx="16" ry="17" fill="#fff1f2" stroke="#500724" strokeWidth="1.4" />

            {/* Joker Royal Harlequin Eye Mask */}
            <path
              d="M 36 48 Q 43 45 50 49 Q 57 45 64 48 Q 66 55 60 56 Q 50 52 40 56 Q 34 55 36 48 Z"
              fill="#831843"
              stroke="#ffd25e"
              strokeWidth="1"
            />
            <circle cx="43" cy="51" r="1.8" fill="#fde047" />
            <circle cx="57" cy="51" r="1.8" fill="#fde047" />

            {/* Cheek Diamond Tattoo */}
            <polygon points="40,58 41.5,60.5 40,63 38.5,60.5" fill="#db2777" />
            <polygon points="60,58 61.5,60.5 60,63 58.5,60.5" fill="#db2777" />

            {/* Mischievous Grinning Smile with Red Lips */}
            <path
              d="M 40 64 Q 50 74 60 64 Q 50 67 40 64 Z"
              fill="#ffffff"
              stroke="#500724"
              strokeWidth="1.2"
            />
            <path d="M 38 63 Q 50 76 62 63" stroke="#e11d48" strokeWidth="1.2" fill="none" />

            {/* Ruffled Golden Jester Collar with Bells */}
            <polygon points="34,70 42,78 50,70 58,78 66,70 58,82 42,82" fill="url(#jkGoldBorder)" stroke="#854d0e" strokeWidth="1" />
            <circle cx="42" cy="78" r="1.5" fill="#fde047" />
            <circle cx="58" cy="78" r="1.5" fill="#fde047" />
          </g>

          {/* 3D JOKER WILD Plaque */}
          <g filter="url(#jkGlow)">
            <rect x="8" y="86" width="84" height="26" rx="4" fill="#ffd25e" stroke="#854d0e" strokeWidth="1.5" />
            <rect x="10" y="88" width="80" height="22" rx="3" fill="url(#jkBannerGrad)" />
            {/* Rivets */}
            <circle cx="13" cy="91" r="1.2" fill="#fde047" />
            <circle cx="87" cy="91" r="1.2" fill="#fde047" />
            <circle cx="13" cy="107" r="1.2" fill="#fde047" />
            <circle cx="87" cy="107" r="1.2" fill="#fde047" />
            {/* JOKER Text */}
            <text
              x="50"
              y="105"
              textAnchor="middle"
              fill="url(#jkGoldBorder)"
              fontSize="14"
              fontWeight="900"
              fontFamily="Georgia, serif"
              letterSpacing="2"
              stroke="#500724"
              strokeWidth="0.8"
            >
              {isExpandedWild ? 'EXP JOKER' : 'JOKER'}
            </text>
          </g>
        </svg>
      </div>
    );
  }

  // 2. Golden Wild Coin / Wild Card (G or isWild)
  if (symbol === 'G' || isWild) {
    return (
      <div className="relative w-full h-full flex items-center justify-center p-0.5 select-none overflow-hidden">
        <svg viewBox="0 0 100 130" className="w-full h-full filter drop-shadow-[0_4px_10px_rgba(0,0,0,0.85)]">
          <defs>
            <radialGradient id="gCoinBase" cx="50%" cy="40%" r="55%">
              <stop offset="0%" stopColor="#fffdf0" />
              <stop offset="20%" stopColor="#fef08a" />
              <stop offset="48%" stopColor="#eab308" />
              <stop offset="78%" stopColor="#b45309" />
              <stop offset="100%" stopColor="#713f12" />
            </radialGradient>
            <linearGradient id="gCoinRim3D" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="25%" stopColor="#fde047" />
              <stop offset="50%" stopColor="#ca8a04" />
              <stop offset="80%" stopColor="#78350f" />
              <stop offset="100%" stopColor="#fef08a" />
            </linearGradient>
            <linearGradient id="gWildBannerGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#dc2626" />
              <stop offset="40%" stopColor="#991b1b" />
              <stop offset="100%" stopColor="#450a0a" />
            </linearGradient>
            <linearGradient id="gGoldText" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="35%" stopColor="#fef08a" />
              <stop offset="75%" stopColor="#eab308" />
              <stop offset="100%" stopColor="#ca8a04" />
            </linearGradient>
            <filter id="wildGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="2" stdDeviation="2.5" floodColor="#000000" floodOpacity="0.8" />
            </filter>
          </defs>

          {/* Outer Coin Rim with Milled Teeth */}
          <circle cx="50" cy="58" r="44" fill="#713f12" />
          <circle cx="50" cy="58" r="43" fill="url(#gCoinRim3D)" stroke="#451a03" strokeWidth="1" />
          
          {/* Milled Edge Notches */}
          <g stroke="#92400e" strokeWidth="1.5" opacity="0.65">
            {[0, 15, 30, 45, 60, 75, 90, 105, 120, 135, 150, 165, 180, 195, 210, 225, 240, 255, 270, 285, 300, 315, 330, 345].map((angle) => (
              <line
                key={angle}
                x1="50"
                y1="15"
                x2="50"
                y2="19"
                transform={`rotate(${angle} 50 58)`}
              />
            ))}
          </g>

          {/* Main Coin Face */}
          <circle cx="50" cy="58" r="39" fill="url(#gCoinBase)" stroke="#ca8a04" strokeWidth="1.2" />
          <circle cx="50" cy="58" r="35" fill="none" stroke="#fef08a" strokeWidth="1" strokeDasharray="2 1.5" opacity="0.8" />

          {/* Sunburst Flare Beams */}
          <g opacity="0.35" fill="#ffffff">
            {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((angle) => (
              <polygon key={angle} points="50,24 52.5,44 47.5,44" transform={`rotate(${angle} 50 58)`} />
            ))}
          </g>

          {/* Center 3D Royal Spade Relief */}
          <g filter="url(#wildGlow)">
            <path
              d="M 50 30 C 40 43 28 54 28 65 C 28 73 35 79 43 79 C 46 79 48.5 77.5 50 76 C 51.5 77.5 54 79 57 79 C 65 79 72 73 72 65 C 72 54 60 43 50 30 Z"
              fill="url(#gCoinRim3D)"
              stroke="#713f12"
              strokeWidth="1.2"
            />
            <polygon points="50,72 44,86 56,86" fill="url(#gCoinRim3D)" stroke="#713f12" strokeWidth="1" />
            <polygon points="38,50 42,40 47,46 50,38 53,46 58,40 62,50" fill="#fef08a" stroke="#854d0e" strokeWidth="0.8" />
            <circle cx="50" cy="38" r="1.5" fill="#ef4444" />
          </g>

          {/* 3D Red Enamel WILD Plaque */}
          <g filter="url(#wildGlow)">
            <rect x="10" y="86" width="80" height="26" rx="4" fill="#ca8a04" stroke="#fef08a" strokeWidth="1.5" />
            <rect x="12" y="88" width="76" height="22" rx="3" fill="url(#gWildBannerGrad)" />
            <circle cx="15" cy="91" r="1.2" fill="#fef08a" />
            <circle cx="85" cy="91" r="1.2" fill="#fef08a" />
            <circle cx="15" cy="107" r="1.2" fill="#fef08a" />
            <circle cx="85" cy="107" r="1.2" fill="#fef08a" />
            <text
              x="50"
              y="105"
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

  // 3. Scatter Symbol (SC) — Royal Ruby Gem Medallion with Gold $
  if (symbol === 'SC') {
    return (
      <div className="relative w-full h-full flex items-center justify-center p-0.5 select-none overflow-hidden">
        <svg viewBox="0 0 100 130" className="w-full h-full filter drop-shadow-[0_4px_10px_rgba(225,29,72,0.8)] animate-scatter-pulse">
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
          <circle cx="50" cy="54" r="44" fill="#31030d" stroke="#ca8a04" strokeWidth="2.5" />
          <circle cx="50" cy="54" r="41" fill="url(#scRubyBg)" stroke="#ffd25e" strokeWidth="1.2" />

          {/* Outer Gem Studs */}
          {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
            <circle
              key={angle}
              cx="50"
              cy="13"
              r="2"
              fill="#fde047"
              stroke="#713f12"
              strokeWidth="0.6"
              transform={`rotate(${angle} 50 54)`}
            />
          ))}

          {/* Center Minted Gold Dollar Medallion */}
          <g filter="url(#scGoldGlow)">
            <circle cx="50" cy="50" r="28" fill="url(#scCoinGrad)" stroke="#713f12" strokeWidth="1.8" />
            <circle cx="50" cy="50" r="24.5" fill="none" stroke="#fef08a" strokeWidth="1" strokeDasharray="2 1.5" />

            <text
              x="50"
              y="62"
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
              y="60.5"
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
              d="M 10 90 L 90 90 L 84 112 L 16 112 Z"
              fill="url(#scRibbonGrad)"
              stroke="#ffd25e"
              strokeWidth="1.5"
            />
            <path d="M 14 92 L 86 92" stroke="#fef08a" strokeWidth="0.8" opacity="0.7" />
            <text
              x="50"
              y="107"
              textAnchor="middle"
              fill="#fef08a"
              fontSize="13"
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

  // 4. Regular Playing Cards (A, K, Q, J, S)
  const isAce = symbol === 'A';
  const isKing = symbol === 'K';
  const isQueen = symbol === 'Q';
  const isJack = symbol === 'J';
  const isSpade = symbol === 'S';

  const rankText = isSpade ? '' : symbol;

  return (
    <div className="relative w-full h-full flex items-center justify-center select-none overflow-hidden">
      {/* Top-Left Authentic Card Rank Letter (A, K, Q, J) */}
      {rankText && (
        <div className="absolute top-1.5 left-2 z-20 pointer-events-none leading-none">
          <span className="font-['Arial',sans-serif] font-black text-[18px] sm:text-[20px] text-[#111827] tracking-tight drop-shadow-[0_1px_1px_rgba(255,255,255,0.8)]">
            {rankText}
          </span>
        </div>
      )}

      {/* Main Vector Artwork Container matching the reference image */}
      <div className="w-full h-full flex items-center justify-center p-1 z-10">
        {/* === ACE (A): 3D GLOSSY BLACK SPADE WITH GOLD BEVELED RIM & "ACE" === */}
        {isAce && (
          <svg viewBox="0 0 100 130" className="w-full h-full filter drop-shadow-[0_3px_6px_rgba(0,0,0,0.6)]">
            <defs>
              <linearGradient id="aceGoldRim" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#fffbeb" />
                <stop offset="22%" stopColor="#fde047" />
                <stop offset="50%" stopColor="#eab308" />
                <stop offset="78%" stopColor="#a16207" />
                <stop offset="100%" stopColor="#fef08a" />
              </linearGradient>
              <radialGradient id="aceBlackGloss" cx="38%" cy="32%" r="65%">
                <stop offset="0%" stopColor="#374151" />
                <stop offset="45%" stopColor="#111827" />
                <stop offset="100%" stopColor="#030712" />
              </radialGradient>
              <linearGradient id="aceSpecular" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0.85" />
                <stop offset="40%" stopColor="#ffffff" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="aceTextGold" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="25%" stopColor="#fef08a" />
                <stop offset="60%" stopColor="#eab308" />
                <stop offset="100%" stopColor="#ca8a04" />
              </linearGradient>
            </defs>

            <path
              d="M 50 18 C 36 36 18 52 18 72 C 18 88 32 96 44 96 C 47.5 96 49.5 94.5 50 93.5 C 50.5 94.5 52.5 96 56 96 C 68 96 82 88 82 72 C 82 52 64 36 50 18 Z"
              fill="url(#aceGoldRim)"
              stroke="#854d0e"
              strokeWidth="1.2"
            />
            <polygon points="50,86 38,110 62,110" fill="url(#aceGoldRim)" stroke="#854d0e" strokeWidth="1.2" />

            <path
              d="M 50 23 C 38 39 23 54 23 72 C 23 85 34 92 44 92 C 47.5 92 49 90.5 50 89.5 C 51 90.5 52.5 92 56 92 C 66 92 77 85 77 72 C 77 54 62 39 50 23 Z"
              fill="url(#aceBlackGloss)"
              stroke="#030712"
              strokeWidth="0.8"
            />
            <polygon points="50,86 42,106 58,106" fill="url(#aceBlackGloss)" />

            <path
              d="M 50 24 C 40 37 25 50 25 68 C 25 78 30 84 38 82 C 46 80 48 56 50 24 Z"
              fill="url(#aceSpecular)"
            />

            <text
              x="50"
              y="74"
              textAnchor="middle"
              fill="url(#aceTextGold)"
              fontSize="16.5"
              fontWeight="900"
              fontFamily="Georgia, serif"
              letterSpacing="1.8"
              stroke="#713f12"
              strokeWidth="0.6"
              className="drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]"
            >
              ACE
            </text>
          </svg>
        )}

        {/* === KING (K): NOBLE KING PORTRAIT WITH 5-POINT CROWN, BEARD & BLUE ROBE === */}
        {isKing && (
          <svg viewBox="0 0 100 130" className="w-full h-full filter drop-shadow-[0_2px_5px_rgba(0,0,0,0.45)]">
            <defs>
              <linearGradient id="kMantleBlue" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#2563eb" />
                <stop offset="50%" stopColor="#1d4ed8" />
                <stop offset="100%" stopColor="#1e3a8a" />
              </linearGradient>
            </defs>

            <g transform="translate(0, 10)">
              <path
                d="M 12 112 L 88 112 L 82 82 L 72 80 L 66 94 L 50 108 L 34 94 L 28 80 L 18 82 Z"
                fill="url(#kMantleBlue)"
                stroke="#111827"
                strokeWidth="1.6"
              />

              <g stroke="#111827" strokeWidth="1.2" opacity="0.95">
                <line x1="16" y1="94" x2="30" y2="82" />
                <line x1="14" y1="104" x2="32" y2="88" />
                <line x1="20" y1="112" x2="34" y2="100" />
                <line x1="28" y1="82" x2="14" y2="94" />
                <line x1="32" y1="90" x2="16" y2="104" />
                <polygon points="22,90 24,92 22,94 20,92" fill="#111827" />
                <polygon points="24,100 26,102 24,104 22,102" fill="#111827" />
                
                <line x1="84" y1="94" x2="70" y2="82" />
                <line x1="86" y1="104" x2="68" y2="88" />
                <line x1="80" y1="112" x2="66" y2="100" />
                <line x1="72" y1="82" x2="86" y2="94" />
                <line x1="68" y1="90" x2="84" y2="104" />
                <polygon points="78,90 80,92 78,94 76,92" fill="#111827" />
                <polygon points="76,100 78,102 76,104 74,102" fill="#111827" />
              </g>

              <polygon
                points="34,80 50,108 66,80 58,80 50,96 42,80"
                fill="#ffffff"
                stroke="#111827"
                strokeWidth="1.6"
              />
              <line x1="50" y1="96" x2="50" y2="108" stroke="#111827" strokeWidth="1.4" />

              <path
                d="M 28 42 C 24 56 22 74 30 84 C 36 84 36 68 34 52 Z"
                fill="#d97706"
                stroke="#111827"
                strokeWidth="1.5"
              />
              <path
                d="M 72 42 C 76 56 78 74 70 84 C 64 84 64 68 66 52 Z"
                fill="#d97706"
                stroke="#111827"
                strokeWidth="1.5"
              />
              <path d="M 26 56 Q 28 68 30 76" stroke="#92400e" strokeWidth="1" fill="none" />
              <path d="M 74 56 Q 72 68 70 76" stroke="#92400e" strokeWidth="1" fill="none" />

              <ellipse cx="50" cy="50" rx="17" ry="19" fill="#fde68a" stroke="#111827" strokeWidth="1.6" />

              <path
                d="M 33 54 C 33 74 40 84 50 84 C 60 84 67 74 67 54 C 62 60 56 64 50 64 C 44 64 38 60 33 54 Z"
                fill="#ffffff"
                stroke="#111827"
                strokeWidth="1.6"
              />
              <path d="M 44 68 Q 44 76 48 80" stroke="#cbd5e1" strokeWidth="1" fill="none" />
              <path d="M 56 68 Q 56 76 52 80" stroke="#cbd5e1" strokeWidth="1" fill="none" />
              <path d="M 50 66 L 50 78" stroke="#cbd5e1" strokeWidth="1" fill="none" />

              <path
                d="M 37 54 Q 50 64 63 54 Q 50 56 37 54 Z"
                fill="#ffffff"
                stroke="#111827"
                strokeWidth="1.5"
              />
              <line x1="50" y1="54" x2="50" y2="60" stroke="#111827" strokeWidth="1.2" />

              <path d="M 40 43 Q 45 40 47 43" stroke="#111827" strokeWidth="1.6" fill="none" strokeLinecap="round" />
              <path d="M 53 43 Q 55 40 60 43" stroke="#111827" strokeWidth="1.6" fill="none" strokeLinecap="round" />
              <circle cx="43.5" cy="46.5" r="1.6" fill="#111827" />
              <circle cx="56.5" cy="46.5" r="1.6" fill="#111827" />
              <path d="M 50 43 L 50 51 Q 48 53 46 52" stroke="#111827" strokeWidth="1.4" fill="none" />

              <rect x="30" y="32" width="40" height="7" fill="#2563eb" stroke="#111827" strokeWidth="1.6" />
              <line x1="38" y1="32" x2="38" y2="39" stroke="#111827" strokeWidth="1.4" />
              <line x1="46" y1="32" x2="46" y2="39" stroke="#111827" strokeWidth="1.4" />
              <line x1="54" y1="32" x2="54" y2="39" stroke="#111827" strokeWidth="1.4" />
              <line x1="62" y1="32" x2="62" y2="39" stroke="#111827" strokeWidth="1.4" />

              <polygon
                points="30,32 30,12 40,24 50,8 60,24 70,12 70,32"
                fill="#f59e0b"
                stroke="#111827"
                strokeWidth="1.6"
              />
              <line x1="30" y1="32" x2="70" y2="32" stroke="#111827" strokeWidth="1.6" />
            </g>
          </svg>
        )}

        {/* === QUEEN (Q): QUEEN PORTRAIT WITH MAROON HEADDRESS, RED VEIL & ERMINE COLLAR === */}
        {isQueen && (
          <svg viewBox="0 0 100 130" className="w-full h-full filter drop-shadow-[0_2px_5px_rgba(0,0,0,0.45)]">
            <g transform="translate(0, 8)">
              <path
                d="M 28 32 C 20 48 18 80 18 114 L 82 114 C 82 80 80 48 72 32 Z"
                fill="#dc2626"
                stroke="#111827"
                strokeWidth="1.6"
              />
              <path d="M 24 64 Q 28 88 26 114" stroke="#991b1b" strokeWidth="1.5" fill="none" />
              <path d="M 76 64 Q 72 88 74 114" stroke="#991b1b" strokeWidth="1.5" fill="none" />

              <path
                d="M 18 90 L 82 90 L 82 114 L 18 114 Z"
                fill="#dc2626"
                stroke="#111827"
                strokeWidth="1.6"
              />
              <line x1="28" y1="90" x2="44" y2="114" stroke="#111827" strokeWidth="1.5" />
              <line x1="72" y1="90" x2="56" y2="114" stroke="#111827" strokeWidth="1.5" />
              <line x1="50" y1="92" x2="50" y2="114" stroke="#111827" strokeWidth="1.4" />

              <path
                d="M 28 72 C 34 88 66 88 72 72 C 68 80 60 84 50 84 C 40 84 32 80 28 72 Z"
                fill="#ffffff"
                stroke="#111827"
                strokeWidth="1.6"
              />
              <path
                d="M 32 76 Q 50 90 68 76"
                fill="#ffffff"
                stroke="#111827"
                strokeWidth="1.5"
              />
              <polygon points="42,78 43,82 41,82" fill="#111827" />
              <circle cx="42" cy="79" r="0.8" fill="#111827" />
              <polygon points="50,81 51,85 49,85" fill="#111827" />
              <circle cx="50" cy="82" r="0.8" fill="#111827" />
              <polygon points="58,78 59,82 57,82" fill="#111827" />
              <circle cx="58" cy="79" r="0.8" fill="#111827" />

              <path
                d="M 34 38 C 30 52 30 70 36 76 C 40 76 40 64 38 48 Z"
                fill="#94a3b8"
                stroke="#111827"
                strokeWidth="1.5"
              />
              <path
                d="M 66 38 C 70 52 70 70 64 76 C 60 76 60 64 62 48 Z"
                fill="#94a3b8"
                stroke="#111827"
                strokeWidth="1.5"
              />
              <path d="M 33 52 Q 35 62 36 72" stroke="#64748b" strokeWidth="1" fill="none" />
              <path d="M 67 52 Q 65 62 64 72" stroke="#64748b" strokeWidth="1" fill="none" />

              <ellipse cx="50" cy="52" rx="15" ry="18" fill="#fff1f2" stroke="#111827" strokeWidth="1.6" />

              <path d="M 41 45 Q 45 42 48 45" stroke="#111827" strokeWidth="1.5" fill="none" />
              <path d="M 52 45 Q 55 42 59 45" stroke="#111827" strokeWidth="1.5" fill="none" />
              <circle cx="44" cy="48" r="1.5" fill="#111827" />
              <circle cx="56" cy="48" r="1.5" fill="#111827" />
              <path d="M 50 45 L 50 54 Q 48 56 47 55" stroke="#111827" strokeWidth="1.3" fill="none" />
              <path d="M 46 61 Q 50 63 54 61 Q 50 65 46 61 Z" fill="#dc2626" stroke="#111827" strokeWidth="0.8" />

              <path
                d="M 32 34 L 34 10 L 66 10 L 68 34 Z"
                fill="#450a0a"
                stroke="#111827"
                strokeWidth="1.6"
              />
              <g fill="#7f1d1d" stroke="#111827" strokeWidth="1">
                <rect x="34" y="6" width="6" height="4" />
                <rect x="42" y="6" width="6" height="4" />
                <rect x="52" y="6" width="6" height="4" />
                <rect x="60" y="6" width="6" height="4" />
              </g>
              <line x1="32" y1="34" x2="68" y2="34" stroke="#111827" strokeWidth="1.6" />
              <g fill="#dc2626">
                <circle cx="40" cy="20" r="1.8" />
                <circle cx="50" cy="20" r="1.8" />
                <circle cx="60" cy="20" r="1.8" />
                <circle cx="45" cy="27" r="1.5" />
                <circle cx="55" cy="27" r="1.5" />
              </g>
            </g>
          </svg>
        )}

        {/* === JACK (J): YOUNG KNIGHT PROFILE WITH BLUE CAP & GOLDEN BLONDE CURLS === */}
        {isJack && (
          <svg viewBox="0 0 100 130" className="w-full h-full filter drop-shadow-[0_2px_5px_rgba(0,0,0,0.45)]">
            <g transform="translate(0, 10)">
              <path
                d="M 16 112 L 84 112 L 84 84 L 66 84 L 56 104 L 38 84 L 16 84 Z"
                fill="#1e3a8a"
                stroke="#111827"
                strokeWidth="1.6"
              />
              
              <polygon
                points="38,84 56,104 66,84 58,84 50,96 44,84"
                fill="#ffffff"
                stroke="#111827"
                strokeWidth="1.6"
              />
              <line x1="28" y1="84" x2="48" y2="112" stroke="#111827" strokeWidth="1.5" />
              <line x1="72" y1="84" x2="58" y2="112" stroke="#111827" strokeWidth="1.5" />

              <g fill="#fde047" stroke="#111827" strokeWidth="1.4">
                <circle cx="68" cy="50" r="5" />
                <circle cx="73" cy="56" r="5" />
                <circle cx="66" cy="62" r="5" />
                <circle cx="72" cy="68" r="5" />
                <circle cx="64" cy="74" r="5" />
                <circle cx="70" cy="80" r="5" />
              </g>
              <path d="M 66 50 A 2 2 0 0 1 69 52" stroke="#ca8a04" strokeWidth="1" fill="none" />
              <path d="M 71 56 A 2 2 0 0 1 74 58" stroke="#ca8a04" strokeWidth="1" fill="none" />
              <path d="M 64 62 A 2 2 0 0 1 67 64" stroke="#ca8a04" strokeWidth="1" fill="none" />
              <path d="M 70 68 A 2 2 0 0 1 73 70" stroke="#ca8a04" strokeWidth="1" fill="none" />
              <path d="M 62 74 A 2 2 0 0 1 65 76" stroke="#ca8a04" strokeWidth="1" fill="none" />

              <path
                d="M 38 36 L 68 36 L 68 64 C 68 76 56 82 48 82 C 40 82 34 76 34 66 L 34 52 L 32 50 L 32 46 L 36 46 Z"
                fill="#fde68a"
                stroke="#111827"
                strokeWidth="1.6"
              />
              <path
                d="M 36 42 L 30 50 L 33 52 L 31 56 L 34 57 L 34 64"
                stroke="#111827"
                strokeWidth="1.5"
                fill="none"
              />

              <path d="M 38 43 Q 43 40 47 43" stroke="#111827" strokeWidth="1.5" fill="none" />
              <circle cx="41" cy="46" r="1.5" fill="#111827" />
              <path d="M 60 52 Q 64 56 60 62" stroke="#111827" strokeWidth="1.3" fill="none" />

              <path
                d="M 30 36 L 76 36 L 74 14 L 32 14 Z"
                fill="#1e3a8a"
                stroke="#111827"
                strokeWidth="1.6"
              />
              <rect x="30" y="30" width="46" height="7" fill="#0f172a" stroke="#111827" strokeWidth="1.5" />
            </g>
          </svg>
        )}

        {/* === 10 / SPADE (S): CLEAN CENTERED 3D MATTE BLACK SPADE === */}
        {isSpade && (
          <svg viewBox="0 0 100 130" className="w-full h-full filter drop-shadow-[0_3px_6px_rgba(0,0,0,0.55)]">
            <defs>
              <linearGradient id="spadeBlackShade" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#1e293b" />
                <stop offset="60%" stopColor="#0f172a" />
                <stop offset="100%" stopColor="#020617" />
              </linearGradient>
            </defs>

            <path
              d="M 50 24 C 36 44 20 58 20 76 C 20 90 32 98 44 98 C 47.5 98 49.5 96.5 50 95.5 C 50.5 96.5 52.5 98 56 98 C 68 98 80 90 80 76 C 80 58 64 44 50 24 Z"
              fill="url(#spadeBlackShade)"
              stroke="#020617"
              strokeWidth="1.2"
            />
            <polygon points="50,88 38,110 62,110" fill="url(#spadeBlackShade)" stroke="#020617" strokeWidth="1.2" />
          </svg>
        )}
      </div>
    </div>
  );
};

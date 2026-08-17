import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion } from 'motion/react';
import { HeaderBar } from './components/HeaderBar';
import { MultiplierBar } from './components/MultiplierBar';
import { ReelGrid } from './components/ReelGrid';
import { MultiplierHistoryStrip } from './components/MultiplierHistoryStrip';
import { ControlBar } from './components/ControlBar';
import { FooterBar } from './components/FooterBar';
import { NavigationDrawer } from './components/NavigationDrawer';

// Modals
import { BuyBonusModal } from './components/modals/BuyBonusModal';
import { FreeSpinsIntroModal, FreeSpinsSummaryModal } from './components/modals/FreeSpinsCelebrationModal';
import { BigWinCelebration } from './components/modals/BigWinCelebration';
import { PaytableModal } from './components/modals/PaytableModal';
import { HistoryModal } from './components/modals/HistoryModal';
import { SettingsModal } from './components/modals/SettingsModal';
import { BetSelectorModal } from './components/modals/BetSelectorModal';
import { AutoplayModal } from './components/modals/AutoplayModal';

// Utilities & Engines
import {
  executeSpin,
  generateInitialGrid,
} from './utils/mathEngine';
import { sound } from './utils/soundEngine';
import { GridCell, SpinHistoryItem, WaysHit } from './types';

export default function App() {
  // Game Balances & Bets
  const [balance, setBalance] = useState<number>(1000.0);
  const [level] = useState<number>(1);
  const [betAmount, setBetAmount] = useState<number>(1.0);
  const [currentWin, setCurrentWin] = useState<number>(0.0);
  const [displayedWin, setDisplayedWin] = useState<number>(0.0);
  const [isBalancePulsing, setIsBalancePulsing] = useState<boolean>(false);
  const [lastAddedWin, setLastAddedWin] = useState<number>(0);
  const [lastSpinWin, setLastSpinWin] = useState<number>(0);
  const [recentMultipliers, setRecentMultipliers] = useState<number[]>([1, 1, 1]);

  // 5-Column Grid State
  const [grid, setGrid] = useState<GridCell[][]>(() => generateInitialGrid());
  const [spinningColumns, setSpinningColumns] = useState<boolean[]>([false, false, false, false, false]);

  // Spin & Cascade Flow State
  const [isSpinning, setIsSpinning] = useState<boolean>(false);
  const [comboMultiplier, setComboMultiplier] = useState<number>(1);
  const [spinCount, setSpinCount] = useState<number>(0);
  const [cascadeDepth, setCascadeDepth] = useState<number>(0);
  const [currentWaysHits, setCurrentWaysHits] = useState<WaysHit[]>([]);
  const [scattersCount, setScattersCount] = useState<number>(0);
  const [screenShakeClass, setScreenShakeClass] = useState<string>('');
  const [activeRippleColumns, setActiveRippleColumns] = useState<number[]>([]);
  const [activeRippleCells, setActiveRippleCells] = useState<{ col: number; row: number }[]>([]);
  const [rippleTriggerKey, setRippleTriggerKey] = useState<number>(0);

  // Quick Stop & Promise tracking
  const quickStopRef = useRef<boolean>(false);
  const activeDelaysRef = useRef<(() => void)[]>([]);

  // Free Spins State
  const [isFreeSpinsActive, setIsFreeSpinsActive] = useState<boolean>(false);
  const [freeSpinsRemaining, setFreeSpinsRemaining] = useState<number>(0);
  const [freeSpinsTotal, setFreeSpinsTotal] = useState<number>(0);
  const [freeSpinsAccumulatedWin, setFreeSpinsAccumulatedWin] = useState<number>(0);

  // Settings & Toggles
  const [isTurbo, setIsTurbo] = useState<boolean>(false);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [autoSpinsRemaining, setAutoSpinsRemaining] = useState<number>(0);

  // Modals Visibility
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
  const [isBuyBonusOpen, setIsBuyBonusOpen] = useState<boolean>(false);
  const [isFreeSpinsIntroOpen, setIsFreeSpinsIntroOpen] = useState<boolean>(false);
  const [awardedSpinsCount, setAwardedSpinsCount] = useState<number>(10);
  const [isFreeSpinsSummaryOpen, setIsFreeSpinsSummaryOpen] = useState<boolean>(false);
  const [isPaytableOpen, setIsPaytableOpen] = useState<boolean>(false);
  const [isHistoryOpen, setIsHistoryOpen] = useState<boolean>(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState<boolean>(false);
  const [isBetSelectorOpen, setIsBetSelectorOpen] = useState<boolean>(false);
  const [isAutoplayModalOpen, setIsAutoplayModalOpen] = useState<boolean>(false);

  // Big Win Celebration Modal
  const [celebrationWinAmount, setCelebrationWinAmount] = useState<number>(0);

  // Spin History
  const [history, setHistory] = useState<SpinHistoryItem[]>([]);

  const isSpinningRef = useRef(isSpinning);
  isSpinningRef.current = isSpinning;

  // Sound sync
  useEffect(() => {
    sound.setMuted(isMuted);
  }, [isMuted]);

  // Rolling Win Display Counter
  useEffect(() => {
    if (displayedWin === currentWin) return;
    const diff = currentWin - displayedWin;
    const step = Math.max(0.01, Math.abs(diff) / 10);
    const timeout = setTimeout(() => {
      if (Math.abs(diff) < 0.02) {
        setDisplayedWin(currentWin);
      } else {
        setDisplayedWin((prev) => Number((prev + (diff > 0 ? step : -step)).toFixed(2)));
      }
    }, 35);
    return () => clearTimeout(timeout);
  }, [currentWin, displayedWin]);

  // Quick Stop Handler
  const handleQuickStop = useCallback(() => {
    if (!isSpinningRef.current || quickStopRef.current) return;
    quickStopRef.current = true;
    sound.reelStop(4);
    if (activeDelaysRef.current.length > 0) {
      activeDelaysRef.current.forEach((resolveFn) => resolveFn());
      activeDelaysRef.current = [];
    }
    setSpinningColumns([false, false, false, false, false]);
  }, []);

  // Interruptible timer
  const waitDelay = useCallback((ms: number) => {
    return new Promise<void>((resolve) => {
      if (quickStopRef.current) {
        resolve();
        return;
      }
      let resolved = false;
      const timer = setTimeout(() => {
        if (!resolved) {
          resolved = true;
          resolve();
        }
      }, ms);

      const canceler = () => {
        if (!resolved) {
          resolved = true;
          clearTimeout(timer);
          resolve();
        }
      };

      activeDelaysRef.current.push(canceler);
    });
  }, []);

  // Main Spin Execution Loop
  const handleSpin = useCallback(
    async (isBonusBuy = false) => {
      if (isSpinningRef.current) return;

      const spinCost = isBonusBuy ? betAmount * 50 : isFreeSpinsActive ? 0 : betAmount;
      if (!isFreeSpinsActive && balance < spinCost) {
        setAutoSpinsRemaining(0);
        setIsSettingsOpen(true);
        return;
      }

      // Deduct balance
      if (!isFreeSpinsActive) {
        setBalance((prev) => Number((prev - spinCost).toFixed(2)));
      }

      quickStopRef.current = false;
      activeDelaysRef.current = [];
      setSpinCount((prev) => prev + 1);
      setCascadeDepth(0);
      setCurrentWaysHits([]);
      setIsSpinning(true);
      setCurrentWin(0);
      setComboMultiplier(isFreeSpinsActive ? 2 : 1);
      sound.spinStart();

      // Start all 5 columns spinning
      setSpinningColumns([true, true, true, true, true]);

      // Calculate Math Engine Results
      const spinResult = executeSpin(
        betAmount,
        isFreeSpinsActive,
        isBonusBuy ? 3 : 0
      );

      const delayPerCol = isTurbo ? 60 : 130;
      const initialSpinDuration = isTurbo ? 160 : 360;

      // Reel stop sequence: reveal each column's new symbols smoothly as it lands
      await waitDelay(initialSpinDuration);

      if (!quickStopRef.current) {
        for (let c = 0; c < 5; c++) {
          if (quickStopRef.current) {
            setGrid(spinResult.initialGrid);
            setSpinningColumns([false, false, false, false, false]);
            break;
          }
          await waitDelay(delayPerCol);
          setGrid((prevGrid) => {
            const next = [...prevGrid];
            next[c] = spinResult.initialGrid[c];
            return next;
          });
          setSpinningColumns((prev) => {
            const next = [...prev];
            next[c] = false;
            return next;
          });
          sound.reelStop(c);
        }
      } else {
        setGrid(spinResult.initialGrid);
        setSpinningColumns([false, false, false, false, false]);
      }

      // Ensure full initial grid is set and count scatters
      setGrid(spinResult.initialGrid);
      setScattersCount(spinResult.scattersCount);

      if (spinResult.scattersCount > 0) {
        sound.scatterLand(spinResult.scattersCount);
      }

      // Step-by-Step Cascades Execution
      let accumulatedWinThisSpin = 0;
      let maxMultiplierReached = isFreeSpinsActive ? 2 : 1;

      if (spinResult.cascades.length > 0) {
        for (let stepIdx = 0; stepIdx < spinResult.cascades.length; stepIdx++) {
          const step = spinResult.cascades[stepIdx];

          // 1. Highlight winning payways & multiplier update
          setCascadeDepth(stepIdx + 1);
          setGrid(step.grid);
          setCurrentWaysHits(step.waysHits || []);
          setComboMultiplier(step.comboMultiplier);
          maxMultiplierReached = Math.max(maxMultiplierReached, step.comboMultiplier);

          accumulatedWinThisSpin += step.winAmount;
          setCurrentWin(Number(accumulatedWinThisSpin.toFixed(2)));

          // Golden Card conversion sound (distinct magic chime)
          if (step.conversions.length > 0) {
            sound.goldWildMagicChime();
          }
          sound.winChime(step.winAmount >= betAmount * 2);

          const stepPause = quickStopRef.current ? 120 : isTurbo ? 320 : 680;
          await waitDelay(stepPause);

          // 2. Cascade explosion
          sound.cascadeExplode();
          setCurrentWaysHits([]);
          await waitDelay(quickStopRef.current ? 70 : isTurbo ? 160 : 260);

          // 3. Energy Ripple: new symbols drop into columns
          if (step.nextGrid && step.droppedColumns && step.droppedColumns.length > 0) {
            setGrid(step.nextGrid);
            setActiveRippleColumns(step.droppedColumns);
            setActiveRippleCells(step.droppedCells || []);
            setRippleTriggerKey(Date.now() + stepIdx);
            sound.energyRipple(stepIdx + 1);

            const dropPause = quickStopRef.current ? 140 : isTurbo ? 280 : 540;
            await waitDelay(dropPause);
          }
        }
      }

      // Settle grid after all cascades finish
      if (spinResult.finalGrid) {
        setGrid(spinResult.finalGrid);
      }
      setCurrentWaysHits([]);
      setActiveRippleColumns([]);
      setActiveRippleCells([]);

      // Update last spin win & recent session peak multipliers
      setLastSpinWin(spinResult.totalWin);
      setRecentMultipliers((prev) => [...prev.slice(-2), maxMultiplierReached]);

      // Add total win to balance with gold glow pulse
      if (spinResult.totalWin > 0) {
        setBalance((prev) => Number((prev + spinResult.totalWin).toFixed(2)));
        setLastAddedWin(spinResult.totalWin);
        setIsBalancePulsing(true);
        setTimeout(() => {
          setIsBalancePulsing(false);
        }, 1500);

        if (isFreeSpinsActive) {
          setFreeSpinsAccumulatedWin((prev) => Number((prev + spinResult.totalWin).toFixed(2)));
        }
      }

      // Record History
      setHistory((prev) => [
        {
          id: spinResult.spinId,
          timestamp: Date.now(),
          bet: betAmount,
          win: spinResult.totalWin,
          ways: 1024,
          cascadesCount: spinResult.cascades.length,
          maxMultiplier: maxMultiplierReached,
          isFreeSpin: isFreeSpinsActive,
          freeSpinsAwarded: spinResult.freeSpinsAwarded,
          isBonusBuy,
        },
        ...prev.slice(0, 49),
      ]);

      // Check Big Win celebration
      const winMultiple = spinResult.totalWin / betAmount;
      if (winMultiple >= 15) {
        setCelebrationWinAmount(spinResult.totalWin);
        setScreenShakeClass('animate-shake-mega');
        setTimeout(() => setScreenShakeClass(''), 800);
      } else if (winMultiple >= 5) {
        setScreenShakeClass('animate-shake-big');
        setTimeout(() => setScreenShakeClass(''), 600);
      }

      // Free Rounds Awarded
      if (spinResult.freeSpinsAwarded > 0) {
        if (!isFreeSpinsActive) {
          setAwardedSpinsCount(spinResult.freeSpinsAwarded);
          setIsFreeSpinsIntroOpen(true);
          setAutoSpinsRemaining(0);
        } else {
          setFreeSpinsRemaining((prev) => prev + spinResult.freeSpinsAwarded);
          setFreeSpinsTotal((prev) => prev + spinResult.freeSpinsAwarded);
        }
      }

      if (isFreeSpinsActive) {
        const nextFsRemaining = freeSpinsRemaining - 1;
        setFreeSpinsRemaining(nextFsRemaining);

        if (nextFsRemaining <= 0) {
          setIsFreeSpinsActive(false);
          setTimeout(() => {
            setIsFreeSpinsSummaryOpen(true);
          }, 500);
        }
      } else if (autoSpinsRemaining > 0) {
        setAutoSpinsRemaining((prev) => prev - 1);
      }

      setIsSpinning(false);
    },
    [
      balance,
      betAmount,
      freeSpinsRemaining,
      isFreeSpinsActive,
      isTurbo,
      autoSpinsRemaining,
      waitDelay,
    ]
  );

  // Autoplay Trigger
  useEffect(() => {
    if (isSpinning || isFreeSpinsIntroOpen || isFreeSpinsSummaryOpen || isBuyBonusOpen) return;

    if (isFreeSpinsActive && freeSpinsRemaining > 0) {
      const timer = setTimeout(() => {
        handleSpin();
      }, isTurbo ? 350 : 800);
      return () => clearTimeout(timer);
    }

    if (autoSpinsRemaining > 0) {
      const timer = setTimeout(() => {
        handleSpin();
      }, isTurbo ? 350 : 800);
      return () => clearTimeout(timer);
    }
  }, [
    autoSpinsRemaining,
    freeSpinsRemaining,
    handleSpin,
    isBuyBonusOpen,
    isFreeSpinsActive,
    isFreeSpinsIntroOpen,
    isFreeSpinsSummaryOpen,
    isSpinning,
    isTurbo,
  ]);

  const handleStartFreeSpins = () => {
    setIsFreeSpinsIntroOpen(false);
    setIsFreeSpinsActive(true);
    setFreeSpinsRemaining(awardedSpinsCount);
    setFreeSpinsTotal(awardedSpinsCount);
    setFreeSpinsAccumulatedWin(0);
    sound.buttonClick();
  };

  const handleConfirmBuyBonus = () => {
    setIsBuyBonusOpen(false);
    sound.buttonClick();
    handleSpin(true);
  };

  return (
    <div
      className={`relative w-full h-screen max-w-[520px] mx-auto flex flex-col justify-between overflow-hidden text-[#fff6d8] font-['MStiffHei_PRC_UltraBold'] select-none ${screenShakeClass}`}
      style={{
        background: isFreeSpinsActive
          ? 'radial-gradient(ellipse at 50% 30%, #3b0710 0%, #150205 100%)'
          : 'radial-gradient(ellipse at 50% 30%, #12233c 0%, #071019 100%)',
        transition: 'background 1.2s ease-in-out',
      }}
    >
      {/* Background Royal Damask Filigree & Character Layer with Parallax Depth */}
      <motion.div
        animate={
          isFreeSpinsActive
            ? {
                scale: [1.08, 1.13, 1.08],
                y: [-4, 3, -4],
                filter: 'saturate(1.35) brightness(1.1)',
              }
            : {
                scale: 1,
                y: 0,
                filter: 'saturate(1) brightness(1)',
              }
        }
        transition={{
          scale: { repeat: Infinity, duration: 6.5, ease: 'easeInOut' },
          y: { repeat: Infinity, duration: 5, ease: 'easeInOut' },
          filter: { duration: 1.2, ease: 'easeInOut' },
          default: { duration: 1.2, ease: 'easeInOut' },
        }}
        className="absolute inset-0 pointer-events-none -z-10 overflow-hidden select-none"
      >
        {/* Subtle Damask Grid Pattern */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: isFreeSpinsActive
              ? `radial-gradient(circle at 25px 25px, rgba(255,180,60,0.6) 2.5px, transparent 0)`
              : `radial-gradient(circle at 25px 25px, rgba(246,212,120,0.4) 2px, transparent 0)`,
            backgroundSize: '50px 50px',
            transition: 'opacity 0.8s ease',
          }}
        />

        {/* Free Spins Ambient Fire Glow Aura */}
        {isFreeSpinsActive && (
          <div className="absolute inset-0 bg-gradient-to-t from-red-950/40 via-amber-900/20 to-transparent pointer-events-none animate-pulse" />
        )}

        {/* Character Art in Top Background above the Reel Grid */}
        <div className="absolute top-0 inset-x-0 h-[45%] flex items-center justify-center opacity-90">
          <svg viewBox="0 0 400 300" className="w-full h-full object-contain">
            <defs>
              <linearGradient id="charGlow" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#f6d478" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#071019" stopOpacity="0" />
              </linearGradient>
            </defs>
            {/* Ambient Sunburst */}
            <circle cx="200" cy="120" r="100" fill="url(#charGlow)" />
            {/* Ace of Spades Crowned Emblem */}
            <g transform="translate(200, 110) scale(1.1)">
              {/* Crown */}
              <path
                d="M -30,-45 L -20,-25 L 0,-40 L 20,-25 L 30,-45 L 20,-15 L -20,-15 Z"
                fill="#f6b01a"
                stroke="#ffe9a8"
                strokeWidth="1.5"
              />
              <circle cx="-30" cy="-47" r="2.5" fill="#fff" />
              <circle cx="0" cy="-42" r="3" fill="#fff" />
              <circle cx="30" cy="-47" r="2.5" fill="#fff" />
              {/* Giant Spade Silhouette */}
              <path
                d="M 0,-15 C -25,-15 -45,10 -45,30 C -45,45 -30,55 -15,55 C -5,55 0,45 0,45 C 0,45 5,55 15,55 C 30,55 45,45 45,30 C 45,10 25,-15 0,-15 Z"
                fill="#0e1b2f"
                stroke="#b98a2e"
                strokeWidth="2.5"
              />
              <path d="M -8,45 L -15,65 L 15,65 L 8,45 Z" fill="#b98a2e" />
            </g>
          </svg>
        </div>

        {/* Bottom backdrop subtle stone gradient */}
        <div className="absolute bottom-0 inset-x-0 h-[55%] bg-gradient-to-t from-[#071019] via-[#0b1626]/80 to-transparent" />
      </motion.div>

      {/* 1. Header Bar */}
      <HeaderBar
        onOpenMenu={() => setIsMenuOpen(true)}
        onOpenBuyBonus={() => setIsBuyBonusOpen(true)}
        onOpenSettings={() => setIsSettingsOpen(true)}
        isFreeSpinsActive={isFreeSpinsActive}
      />

      {/* 2. SuperAce Multiplier Bar (1x 2x 3x 5x Base / 2x 4x 6x 10x Free) */}
      <MultiplierBar
        comboMultiplier={comboMultiplier}
        isFreeSpinsActive={isFreeSpinsActive}
        freeSpinsRemaining={freeSpinsRemaining}
        scattersCount={scattersCount}
      />

      {/* 3. 5-Reel 4-Row Grid with Golden Cards, Cascades, Fireflies, & Popups */}
      <ReelGrid
        grid={grid}
        spinningColumns={spinningColumns}
        waysHits={currentWaysHits}
        isSpinning={isSpinning}
        spinCount={spinCount}
        cascadeDepth={cascadeDepth}
        comboMultiplier={comboMultiplier}
        isFreeSpinsActive={isFreeSpinsActive}
        activeRippleColumns={activeRippleColumns}
        activeRippleCells={activeRippleCells}
        rippleTriggerKey={rippleTriggerKey}
        lastSpinWin={lastSpinWin}
        onQuickStop={handleQuickStop}
      />

      {/* Multipliers History Strip placed cleanly outside the ReelGrid */}
      <div className="w-full px-3 py-0.5 shrink-0 flex justify-center">
        <MultiplierHistoryStrip
          recentMultipliers={recentMultipliers}
          isFreeSpinsActive={isFreeSpinsActive}
        />
      </div>

      {/* 4. Controls (WIN, BET, TURBO, AUTO, SPIN BUTTON) */}
      <ControlBar
        winAmount={displayedWin}
        betAmount={betAmount}
        isTurbo={isTurbo}
        autoSpinsRemaining={autoSpinsRemaining}
        isSpinning={isSpinning}
        isFreeSpinsActive={isFreeSpinsActive}
        onBetChange={(newBet) => {
          sound.buttonClick();
          setBetAmount(newBet);
        }}
        onOpenBetSelector={() => {
          sound.buttonClick();
          setIsBetSelectorOpen(true);
        }}
        onToggleTurbo={() => {
          sound.buttonClick();
          setIsTurbo((prev) => !prev);
        }}
        onToggleAutoplay={() => {
          sound.buttonClick();
          if (autoSpinsRemaining > 0) {
            setAutoSpinsRemaining(0);
          } else {
            setIsAutoplayModalOpen(true);
          }
        }}
        onOpenSettings={() => {
          sound.buttonClick();
          setIsSettingsOpen(true);
        }}
        onSpin={() => handleSpin(false)}
      />

      {/* 5. Footer Bar (LV1, Balance, Wifi Online) */}
      <FooterBar
        balance={balance}
        level={level}
        isBalancePulsing={isBalancePulsing}
        lastAddedWin={lastAddedWin}
        onTopUpBalance={() => {
          sound.buttonClick();
          setBalance((prev) => Number((prev + 500.0).toFixed(2)));
        }}
      />

      {/* --- Navigation Drawer & Modals --- */}
      <NavigationDrawer
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        onOpenPaytable={() => setIsPaytableOpen(true)}
        onOpenHistory={() => setIsHistoryOpen(true)}
        onOpenSettings={() => setIsSettingsOpen(true)}
        onOpenBuyBonus={() => setIsBuyBonusOpen(true)}
        isMuted={isMuted}
        onToggleMute={() => setIsMuted((prev) => !prev)}
      />

      {/* Buy Bonus Modal */}
      <BuyBonusModal
        isOpen={isBuyBonusOpen}
        bet={betAmount}
        balance={balance}
        onClose={() => setIsBuyBonusOpen(false)}
        onConfirmBuy={handleConfirmBuyBonus}
      />

      {/* Free Spins Intro Modal */}
      <FreeSpinsIntroModal
        isOpen={isFreeSpinsIntroOpen}
        spinsAwarded={awardedSpinsCount}
        onStart={handleStartFreeSpins}
      />

      {/* Free Spins Summary Modal */}
      <FreeSpinsSummaryModal
        isOpen={isFreeSpinsSummaryOpen}
        totalWin={freeSpinsAccumulatedWin}
        spinsPlayed={freeSpinsTotal}
        maxMultiplier={comboMultiplier}
        onClose={() => setIsFreeSpinsSummaryOpen(false)}
      />

      {/* Big Win Celebration Modal */}
      {celebrationWinAmount > 0 && (
        <BigWinCelebration
          amount={celebrationWinAmount}
          bet={betAmount}
          onComplete={() => setCelebrationWinAmount(0)}
        />
      )}

      {/* Paytable & Game Rules */}
      <PaytableModal
        isOpen={isPaytableOpen}
        onClose={() => setIsPaytableOpen(false)}
      />

      {/* History Modal */}
      <HistoryModal
        isOpen={isHistoryOpen}
        history={history}
        onClose={() => setIsHistoryOpen(false)}
      />

      {/* Settings Modal */}
      <SettingsModal
        isOpen={isSettingsOpen}
        isMuted={isMuted}
        isTurbo={isTurbo}
        onToggleMute={() => setIsMuted((prev) => !prev)}
        onToggleTurbo={() => setIsTurbo((prev) => !prev)}
        onTopUpBalance={() => setBalance((prev) => Number((prev + 100.0).toFixed(2)))}
        onClose={() => setIsSettingsOpen(false)}
      />

      {/* Bet Selector Modal */}
      <BetSelectorModal
        isOpen={isBetSelectorOpen}
        currentBet={betAmount}
        onSelectBet={(newBet) => setBetAmount(newBet)}
        onClose={() => setIsBetSelectorOpen(false)}
      />

      {/* Autoplay Modal */}
      <AutoplayModal
        isOpen={isAutoplayModalOpen}
        onSelectSpins={(count) => setAutoSpinsRemaining(count)}
        onClose={() => setIsAutoplayModalOpen(false)}
      />
    </div>
  );
}

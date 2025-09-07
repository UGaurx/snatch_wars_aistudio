
import React, { useState, useCallback, useEffect, useRef } from 'react';
import type { GameItem, ScoreAnimation, MissAnimation, SnatchFeedback } from '../types';
import { useGameTimer } from '../hooks/useGameTimer';
import { useGameLoop } from '../hooks/useGameLoop';
import { useItemSpawner } from '../hooks/useItemSpawner';
import PlayerArea from './PlayerArea';
import GameBoard from './GameBoard';
import TimerDisplay from './TimerDisplay';
import ScorePopUp from './ScorePopUp';
import MissPopUp from './MissPopUp';
import { ITEM_REPLACE_DELAY_MS, ROTATION_SPEED_DEG_S } from '../constants';

interface GameScreenProps {
  onGameOver: (scores: { p1: number; p2: number }) => void;
}

const FrenzyDisplay: React.FC = () => (
    <>
      <div className="absolute inset-0 bg-red-500/30 animate-frenzy-bg pointer-events-none z-20"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30">
        <h2 className="text-8xl font-bold text-white text-stroke-orange animate-frenzy-text">FRENZY!</h2>
      </div>
    </>
);

const ScoreDisplay: React.FC<{player: 1 | 2, score: number}> = ({ player, score }) => {
    const isP1 = player === 1;
    const textColor = isP1 ? 'text-yellow-400' : 'text-blue-400';
    const position = isP1 ? 'top-4 right-4 text-right' : 'top-4 left-4 text-left';
    return (
        <div className={`absolute ${position} p-2 bg-black/10 rounded-lg w-32 z-10`}>
            <div className={`text-xl ${textColor} text-stroke-black-2`}>PLAYER {player}</div>
            <div className={`text-4xl font-bold ${textColor} text-stroke-black-2`}>{score}</div>
        </div>
    )
}

const GameScreen: React.FC<GameScreenProps> = ({ onGameOver }) => {
  const [scores, setScores] = useState({ p1: 0, p2: 0 });
  const [isSnatching, setIsSnatching] = useState({ p1: false, p2: false });
  const [scoreAnimations, setScoreAnimations] = useState<ScoreAnimation[]>([]);
  const [missAnimations, setMissAnimations] = useState<MissAnimation[]>([]);
  const [snatchFeedback, setSnatchFeedback] = useState<SnatchFeedback | null>(null);
  const [isFrenzy, setIsFrenzy] = useState(false);

  const gameContainerRef = useRef<HTMLDivElement>(null);

  const handleTimeUp = useCallback(() => {
    onGameOver(scores);
  }, [onGameOver, scores]);

  const timeLeft = useGameTimer(handleTimeUp);
  const currentSpeed = timeLeft <= 10 ? ROTATION_SPEED_DEG_S * 1.5 : ROTATION_SPEED_DEG_S;
  const rotation = useGameLoop(currentSpeed);
  const { items, setItems, spawnItem } = useItemSpawner();

  useEffect(() => {
    const INITIAL_ITEMS = 4;
    if (items.length === 0) {
        for (let i = 0; i < INITIAL_ITEMS; i++) {
            setTimeout(() => spawnItem(), i * 100);
        }
    }
  }, [spawnItem, items.length]);

  useEffect(() => {
    if (!isFrenzy) return;

    // Frenzy mode spawns 5 items over 1.5 seconds
    const frenzySpawner = () => {
        for (let i = 0; i < 5; i++) {
            setTimeout(() => spawnItem(['🍬']), i * 300);
        }
    };
    frenzySpawner();

    const frenzyTimer = setTimeout(() => {
        setIsFrenzy(false);
    }, 5000);

    return () => clearTimeout(frenzyTimer);
  }, [isFrenzy, spawnItem]);


  const addScoreAnimation = useCallback((player: 1 | 2, points: number) => {
    const text = points > 0 ? `+${points}` : `${points}`;
    const newAnimation = { id: Date.now(), text, player };
    setScoreAnimations(prev => [...prev, newAnimation]);
    setTimeout(() => {
      setScoreAnimations(s => s.filter(anim => anim.id !== newAnimation.id));
    }, 1000);
  }, []);

  const triggerScreenShake = () => {
      const gameContainer = document.querySelector('[data-testid="game-container"]');
      if (gameContainer) {
          gameContainer.classList.add('animate-screen-shake');
          setTimeout(() => {
              gameContainer.classList.remove('animate-screen-shake');
          }, 300);
      }
  };

  const handleSnatch = useCallback((player: 1 | 2) => {
    if (isSnatching.p1 || isSnatching.p2 || isFrenzy) return;

    const playerKey = player === 1 ? 'p1' : 'p2';
    setIsSnatching(prev => ({ ...prev, [playerKey]: true }));
    setTimeout(() => setIsSnatching(prev => ({ ...prev, [playerKey]: false })), 200);

    // Corrected snatch angles to match CSS transform rotation (0=right, 90=bottom, 180=left, 270=top)
    const snatchCenterAngle = player === 1 ? 90 : 270; // P1 at bottom (90deg), P2 at top (270deg)
    const SNATCH_WINDOW_DEGREES = 20;
    let snatchedItem: GameItem | null = null;

    for (const item of items) {
        const currentAngle = (item.initialAngle + rotation) % 360;
        
        const angleDiff = Math.abs(currentAngle - snatchCenterAngle);
        const distance = Math.min(angleDiff, 360 - angleDiff);

        if (distance < SNATCH_WINDOW_DEGREES / 2) {
            snatchedItem = item;
            break;
        }
    }
    
    if (snatchedItem) {
        if (snatchedItem.type === 'frenzy') {
            setIsFrenzy(true);
        } else {
            const points = snatchedItem.emoji === '💣' ? -1 : 1;
            setScores(prev => ({ ...prev, [playerKey]: Math.max(0, prev[playerKey] + points) }));
            addScoreAnimation(player, points);
        }
        
        setItems(currentItems => currentItems.filter(i => i.id !== snatchedItem!.id));
        
        setTimeout(() => {
            spawnItem();
        }, ITEM_REPLACE_DELAY_MS);

        setSnatchFeedback({ id: Date.now(), player, result: 'hit' });
    } else {
        setScores(prev => ({ ...prev, [playerKey]: Math.max(0, prev[playerKey] - 1) }));
        addScoreAnimation(player, -1);
        triggerScreenShake();
        
        const newMiss = { id: Date.now(), player };
        setMissAnimations(prev => [...prev, newMiss]);
        setTimeout(() => {
            setMissAnimations(m => m.filter(anim => anim.id !== newMiss.id));
        }, 600);
        setSnatchFeedback({ id: Date.now(), player, result: 'miss' });
    }

    setTimeout(() => {
        setSnatchFeedback(null);
    }, 500);

  }, [items, rotation, isSnatching, addScoreAnimation, setItems, spawnItem, isFrenzy]);


  return (
    <div ref={gameContainerRef} className="w-full h-full relative overflow-hidden flex flex-col justify-between items-center">
      <ScoreDisplay player={2} score={scores.p2} />
      <ScoreDisplay player={1} score={scores.p1} />

      <div className="w-full h-24 flex justify-center items-center z-10">
         <PlayerArea
          player={2}
          isSnatching={isSnatching.p2}
          onSnatch={() => handleSnatch(2)}
        />
      </div>

      <div className="absolute top-0 left-0 w-full h-full flex items-center justify-center pointer-events-none">
        <GameBoard 
            rotation={rotation} 
            items={items}
            snatchFeedback={snatchFeedback}
        />
        <TimerDisplay timeLeft={timeLeft} />
      </div>
      
      <div className="w-full h-24 flex justify-center items-center z-10">
        <PlayerArea
            player={1}
            isSnatching={isSnatching.p1}
            onSnatch={() => handleSnatch(1)}
        />
      </div>

      {scoreAnimations.map(anim => (
        <ScorePopUp key={anim.id} animation={anim} />
      ))}
      {missAnimations.map(anim => (
        <MissPopUp key={anim.id} animation={anim} />
      ))}
      {isFrenzy && <FrenzyDisplay />}
    </div>
  );
};

export default GameScreen;

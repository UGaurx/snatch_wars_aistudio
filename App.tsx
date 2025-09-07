
import React, { useState, useCallback, useEffect } from 'react';
import { GameState } from './types';
import StartScreen from './components/StartScreen';
import InstructionsScreen from './components/InstructionsScreen';
import GameScreen from './components/GameScreen';
import GameOverScreen from './components/GameOverScreen';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>(GameState.Start);
  const [scores, setScores] = useState({ p1: 0, p2: 0 });

  // Reset game if tab becomes hidden during play
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.hidden && (gameState === GameState.Playing || gameState === GameState.GameOver)) {
        setGameState(GameState.Start);
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [gameState]);

  const handleStartGame = useCallback(() => {
    setScores({ p1: 0, p2: 0 });
    setGameState(GameState.Playing);
  }, []);

  const handleShowInstructions = useCallback(() => {
    setGameState(GameState.Instructions);
  }, []);
  
  const handleGameOver = useCallback((finalScores: { p1: number; p2: number }) => {
    setScores(finalScores);
    setGameState(GameState.GameOver);
  }, []);

  const handleResetGame = useCallback(() => {
    setGameState(GameState.Start);
  }, []);

  const renderGameState = () => {
    switch (gameState) {
      case GameState.Start:
        return <StartScreen onComplete={handleShowInstructions} />;
      case GameState.Instructions:
        return <InstructionsScreen onPlay={handleStartGame} />;
      case GameState.Playing:
        return <GameScreen onGameOver={handleGameOver} />;
      case GameState.GameOver:
        return <GameOverScreen scores={scores} onPlayAgain={handleStartGame} onResetGame={handleResetGame} />;
      default:
        return <StartScreen onComplete={handleShowInstructions} />;
    }
  };

  return (
    <div className="w-screen h-screen overflow-hidden flex items-center justify-center">
        <div data-testid="game-container" className="w-full sm:w-[420px] h-full sm:h-[90vh] sm:max-h-[800px] bg-[#430917] sm:rounded-3xl shadow-2xl relative overflow-hidden">
           {renderGameState()}
        </div>
    </div>
  );
};

export default App;
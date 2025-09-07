
import React from 'react';

interface GameOverScreenProps {
  scores: { p1: number; p2: number };
  onPlayAgain: () => void;
  onResetGame: () => void;
}

const GameOverScreen: React.FC<GameOverScreenProps> = ({ scores, onPlayAgain, onResetGame }) => {
  const winner = scores.p1 > scores.p2 ? 1 : scores.p2 > scores.p1 ? 2 : 0;
  const winnerText = winner === 1 ? 'Player 1 Wins!' : winner === 2 ? 'Player 2 Wins!' : 'It\'s a Tie!';

  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-8 bg-gradient-radial from-[#7a1d32] to-[#430917] text-center">
        <h1 className="text-6xl text-yellow-300">Game Over</h1>
        
        <div className="my-10 p-6 bg-black/20 rounded-2xl w-full max-w-sm">
            <h2 className="text-5xl font-bold text-white text-stroke-orange mb-6">
              {winner !== 0 && <span className="mr-2 drop-shadow-lg">👑</span>}
              {winnerText}
            </h2>
            <div className="flex justify-around text-2xl">
                <div className={`p-4 rounded-lg transition-all duration-300 ${winner === 1 ? 'bg-yellow-400/30 ring-2 ring-yellow-300 scale-110' : ''}`}>
                    <p className="text-yellow-400">Player 1</p>
                    <p className="text-5xl font-bold mt-2">{scores.p1}</p>
                </div>
                <div className={`p-4 rounded-lg transition-all duration-300 ${winner === 2 ? 'bg-blue-400/30 ring-2 ring-blue-300 scale-110' : ''}`}>
                    <p className="text-blue-400">Player 2</p>
                    <p className="text-5xl font-bold mt-2">{scores.p2}</p>
                </div>
            </div>
        </div>

      <button
        onClick={onPlayAgain}
        className="w-full max-w-sm bg-yellow-400 text-red-800 text-3xl font-bold py-4 rounded-xl shadow-lg border-b-8 border-yellow-600 active:border-b-2 active:mt-2 transition-all duration-100"
      >
        Play Again
      </button>

      <button
        onClick={onResetGame}
        className="mt-6 text-yellow-200 opacity-80 hover:opacity-100 transition-opacity"
      >
        Main Menu
      </button>
    </div>
  );
};

export default GameOverScreen;
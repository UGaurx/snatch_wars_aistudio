import React from 'react';

interface InstructionsScreenProps {
  onPlay: () => void;
}

const InstructionsScreen: React.FC<InstructionsScreenProps> = ({ onPlay }) => {
  return (
    <div className="w-full h-full flex flex-col items-center justify-between p-8 bg-gradient-radial from-[#7a1d32] to-[#430917]">
      <div className="text-center">
        <h1 className="text-5xl font-bold text-white text-stroke-orange mt-4">Snatch Wars</h1>
      </div>

      <div className="w-full max-w-sm bg-black bg-opacity-20 p-8 rounded-2xl border-2 border-red-400/50 shadow-lg flex flex-col items-center">
        <h3 className="text-2xl text-yellow-300 mb-6">HOW TO PLAY</h3>
        <div className="relative w-48 h-48 flex items-center justify-center">
            <div className="absolute w-full h-full bg-red-900 rounded-full opacity-50 animate-pulse"></div>
            <span className="text-7xl z-10">⭐</span>
        </div>
        <div className="text-5xl my-4 z-10">
            <span className="text-7xl drop-shadow-lg">✋</span>
        </div>
        <p className="text-xl text-center text-white">Tap the hand to snatch!</p>
      </div>
      
      <div className="w-full flex flex-col items-center">
        <div className="flex items-center space-x-4 mb-6">
            <span className="text-xl">SOUND</span>
            <div className="w-16 h-8 bg-black/30 rounded-full flex items-center p-1">
                <div className="w-6 h-6 bg-white rounded-full ml-auto"></div>
                <span className="text-sm text-gray-300 mx-auto pr-1">OFF</span>
            </div>
        </div>

        <button 
            onClick={onPlay}
            className="w-full max-w-sm bg-yellow-400 text-red-800 text-3xl font-bold py-4 rounded-xl shadow-lg border-b-8 border-yellow-600 active:border-b-2 active:mt-2 transition-all duration-100">
            Play now
        </button>
      </div>

    </div>
  );
};

export default InstructionsScreen;
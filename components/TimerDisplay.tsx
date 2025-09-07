import React from 'react';

interface TimerDisplayProps {
  timeLeft: number;
}

const TimerDisplay: React.FC<TimerDisplayProps> = ({ timeLeft }) => {
  return (
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center justify-center w-20 h-20 bg-white text-red-800 rounded-full shadow-lg z-10 pointer-events-auto">
      <div className="text-xs -mb-1">TIME</div>
      <div className="text-4xl font-bold">{timeLeft}</div>
    </div>
  );
};

export default TimerDisplay;
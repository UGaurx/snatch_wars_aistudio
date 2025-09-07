
import React from 'react';
import { HandIcon, FistIcon } from './icons';

interface PlayerAreaProps {
  player: 1 | 2;
  isSnatching: boolean;
  onSnatch: () => void;
}

const PlayerArea: React.FC<PlayerAreaProps> = ({ player, isSnatching, onSnatch }) => {
  const isP1 = player === 1;
  const Icon = isSnatching ? FistIcon : HandIcon;
  const textColor = isP1 ? 'text-yellow-400' : 'text-blue-400';
  const rotation = isP1 ? '' : 'rotate-180';

  return (
    <div className="w-24 h-24 flex justify-center items-center">
      <button
        onClick={onSnatch}
        disabled={isSnatching}
        className={`hand-control ${rotation} ${isSnatching ? (isP1 ? 'animate-snatch-p1' : 'animate-snatch-p2') : ''}`}
        aria-label={`Player ${player} Snatch`}
      >
        <Icon className={`w-20 h-20 ${textColor} drop-shadow-lg`} />
      </button>
    </div>
  );
};

export default PlayerArea;
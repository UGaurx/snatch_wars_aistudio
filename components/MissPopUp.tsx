import React from 'react';
import { MissAnimation } from '../types';

interface MissPopUpProps {
  animation: MissAnimation;
}

const MissPopUp: React.FC<MissPopUpProps> = ({ animation }) => {
  const positionClass = 'top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2';

  return (
    <div
      className={`absolute text-6xl font-bold text-red-500 pointer-events-none animate-miss-pop-up z-20 ${positionClass}`}
      style={{ WebkitTextStroke: '2px white' }}
    >
      MISS!
    </div>
  );
};

export default MissPopUp;
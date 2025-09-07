
import React from 'react';
import { ScoreAnimation } from '../types';

interface ScorePopUpProps {
  animation: ScoreAnimation;
}

const ScorePopUp: React.FC<ScorePopUpProps> = ({ animation }) => {
  const isPositive = animation.text.includes('+');
  const positionClass = animation.player === 1
    ? 'bottom-24 left-1/2 -translate-x-1/2'
    : 'top-24 left-1/2 -translate-x-1/2';

  const animationDirection = animation.player === 1 ? '' : 'transform -scale-y-100';

  return (
    <div
      key={animation.id}
      className={`absolute text-5xl font-bold pointer-events-none animate-score-pop-up z-20 ${positionClass} ${isPositive ? 'text-green-400' : 'text-red-500'}`}
       style={{ transform: animation.player === 2 ? 'scaleY(-1)' : 'scaleY(1)'}}
    >
       <span style={{ display: 'inline-block', transform: animation.player === 2 ? 'scaleY(-1)' : 'scaleY(1)' }}>
         {animation.text}
       </span>
    </div>
  );
};

export default ScorePopUp;
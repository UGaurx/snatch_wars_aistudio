
import React from 'react';
import { GameItem, SnatchFeedback } from '../types';

interface GameBoardProps {
  rotation: number;
  items: GameItem[];
  snatchFeedback: SnatchFeedback | null;
}

const maskStyle = {
  maskImage: 'radial-gradient(transparent 65%, black 66%)',
  WebkitMaskImage: 'radial-gradient(transparent 65%, black 66%)',
};

const PlayerZoneIndicator: React.FC<{ player: 1 | 2 }> = ({ player }) => {
  const isP1 = player === 1;
  const baseClasses = "absolute inset-0 rounded-full pointer-events-none";
  
  // P1 (yellow, bottom): conic-gradient from 90deg (right) for 180deg.
  // P2 (blue, top): conic-gradient from 270deg (left) for 180deg.
  const gradient = isP1
    ? `conic-gradient(from 90deg, transparent 0deg 180deg, rgba(250, 204, 21, 0.15) 180deg 360deg)` // yellow-400
    : `conic-gradient(from 270deg, transparent 0deg 180deg, rgba(96, 165, 250, 0.15) 180deg 360deg)`; // blue-400

  return (
    <div
      className={baseClasses}
      style={{ ...maskStyle, background: gradient }}
      aria-hidden="true"
    />
  );
};

const HitZoneIndicator: React.FC = () => {
    // NOTE: Game logic uses 0=right, 90=up, 270=down.
    // Conic-gradient uses 0=up, 90=right, 180=down.
    // P1 (bottom, logic 270deg): Conic center is 180deg. 20-degree wedge is from 170deg to 190deg.
    // P2 (top, logic 90deg): Conic center is 0deg. 20-degree wedge is from -10deg to 10deg.

    const p1Gradient = `conic-gradient(from 170deg, rgba(255, 255, 255, 0.25) 0 20deg, transparent 0)`;
    const p2Gradient = `conic-gradient(from -10deg, rgba(255, 255, 255, 0.25) 0 20deg, transparent 0)`;

    return (
        <>
            <div className="absolute inset-0" style={{...maskStyle, background: p1Gradient }} />
            <div className="absolute inset-0" style={{...maskStyle, background: p2Gradient }} />
        </>
    )
};


const SnatchFeedbackIndicator: React.FC<{ feedback: SnatchFeedback | null }> = ({ feedback }) => {
    if (!feedback) return null;

    const { player, result, id } = feedback;
    
    const isP1 = player === 1;
    const color = result === 'hit' 
        ? 'rgba(74, 222, 128, 0.6)' // green-400 with opacity
        : 'rgba(239, 68, 68, 0.6)'; // red-500 with opacity

    // A 45-degree conic gradient sector for feedback.
    // P1 (bottom): centered at conic 180deg. Starts from 180 - 45/2 = 157.5deg.
    // P2 (top): centered at conic 0deg. Starts from 0 - 45/2 = -22.5deg.
    const gradient = isP1
        ? `conic-gradient(from 157.5deg, ${color} 0 45deg, transparent 0)`
        : `conic-gradient(from -22.5deg, ${color} 0 45deg, transparent 0)`;

    return (
        <div 
            key={id}
            className="absolute inset-0 rounded-full animate-snatch-feedback"
            style={{ ...maskStyle, background: gradient }}
        />
    );
};

const GameBoard: React.FC<GameBoardProps> = ({ rotation, items, snatchFeedback }) => {
  return (
    <div className="relative w-[90vw] h-[90vw] sm:w-[380px] sm:h-[380px] pointer-events-none">
      {/* Background wheel */}
      <div className="absolute inset-0 bg-black/20 rounded-full" style={{
        backgroundImage: "url(\"data:image/svg+xml,%3csvg width='100%25' height='100%25' xmlns='http://www.w3.org/2000/svg'%3e%3crect width='100%25' height='100%25' fill='none' rx='1000' ry='1000' stroke='%23EC489955' stroke-width='4' stroke-dasharray='15%2c 15' stroke-dashoffset='0' stroke-linecap='butt'/%3e%3c/svg%3e\")"
      }}></div>
      
      {/* Player Zone Indicators */}
      <PlayerZoneIndicator player={1} />
      <PlayerZoneIndicator player={2} />

      {/* Hit Zone Indicators */}
      <HitZoneIndicator />

      {/* Snatch Feedback */}
      <SnatchFeedbackIndicator feedback={snatchFeedback} />

      {/* Rotating Container */}
      <div className="w-full h-full" style={{ transform: `rotate(${rotation}deg)` }}>
        {items.map(item => (
          <div
            key={item.id}
            className="absolute top-1/2 left-1/2 flex items-center justify-center animate-spawn-in"
            style={{
              width: `${item.size}rem`,
              height: `${item.size}rem`,
              fontSize: `${item.size}rem`,
              lineHeight: 1,
              margin: `-${item.size / 2}rem 0 0 -${item.size / 2}rem`,
              transform: `rotate(${item.initialAngle}deg) translateX(min(40vw, 170px)) rotate(-${item.initialAngle}deg) rotate(-${rotation}deg)`
            }}
          >
            <span className="drop-shadow-lg">{item.emoji}</span>
          </div>
        ))}
      </div>

      {/* Center decoration */}
      <div className="absolute top-1/2 left-1/2 w-20 h-20 -translate-x-1/2 -translate-y-1/2 bg-pink-500/30 rounded-full border-2 border-dashed border-pink-400"></div>
    </div>
  );
};

export default GameBoard;
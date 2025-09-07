import React, { useEffect, useState } from 'react';

interface StartScreenProps {
  onComplete: () => void;
}

const StartScreen: React.FC<StartScreenProps> = ({ onComplete }) => {
    const [step, setStep] = useState(0);
    const title = "Snatch Wars";

    useEffect(() => {
        const timers = [
            setTimeout(() => setStep(1), 500),    // Title animates in
            setTimeout(() => setStep(2), 1800),   // Subtext animates in
            setTimeout(() => onComplete(), 3800) // Move to next screen
        ];
        return () => timers.forEach(clearTimeout);
    }, [onComplete]);

  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-8 bg-gradient-radial from-[#7a1d32] to-[#430917]">
      <div className="relative flex items-center justify-center">
          <div className={`absolute text-6xl left-[-100px] top-0 transform -rotate-45 transition-opacity duration-500 ${step >= 1 ? 'opacity-100 animate-emoji-float' : 'opacity-0'}`}>🍬</div>
          <div className="relative">
            <div className="absolute inset-0 bg-red-800 rounded-full blur-2xl opacity-70"></div>
            <h1 className="text-7xl sm:text-8xl font-bold text-white text-stroke-orange">
                {title.split('').map((char, index) => (
                    <span 
                        key={index}
                        className={step >= 1 ? 'animate-title-letter' : ''}
                        style={{ animationDelay: step >= 1 ? `${index * 50}ms` : '0ms' }}
                    >
                        {char === ' ' ? '\u00A0' : char}
                    </span>
                ))}
            </h1>
          </div>
          <div className={`absolute text-6xl right-[-100px] bottom-0 transform rotate-45 transition-opacity duration-500 ${step >= 1 ? 'opacity-100 animate-emoji-float' : 'opacity-0'}`} style={{animationDelay: '0.5s'}}>🍕</div>
      </div>

       <div className="mt-20 text-center">
          <h2
            className={`text-4xl text-yellow-400 ${step >= 2 ? 'animate-slide-up opacity-0' : 'opacity-0'}`}
            style={{ animationDelay: step >= 2 ? '0ms' : '0ms' }}
          >
              THIS IS A
          </h2>
          <h2
            className={`text-5xl text-yellow-400 mt-2 ${step >= 2 ? 'animate-slide-up opacity-0' : 'opacity-0'}`}
            style={{ animationDelay: step >= 2 ? '150ms' : '0ms' }}
          >
              2 Player Game
          </h2>
          <div
            className={`w-48 h-1 bg-yellow-400 mx-auto mt-4 ${step >= 2 ? 'animate-slide-up opacity-0' : 'opacity-0'}`}
            style={{ animationDelay: step >= 2 ? '300ms' : '0ms' }}
          ></div>
      </div>
    </div>
  );
};

export default StartScreen;
import { useState, useEffect, useRef } from 'react';

export const useGameLoop = (speed: number) => {
  const [rotation, setRotation] = useState(0);
  const gameLoopRef = useRef<number | null>(null);

  useEffect(() => {
    let lastTime = 0;
    const animate = (time: number) => {
      if (lastTime !== 0) {
        const deltaTime = (time - lastTime) / 1000;
        setRotation(prev => (prev + speed * deltaTime) % 360);
      }
      lastTime = time;
      gameLoopRef.current = requestAnimationFrame(animate);
    };
    gameLoopRef.current = requestAnimationFrame(animate);

    return () => {
      if (gameLoopRef.current !== null) {
        cancelAnimationFrame(gameLoopRef.current);
      }
    };
  }, [speed]);

  return rotation;
};
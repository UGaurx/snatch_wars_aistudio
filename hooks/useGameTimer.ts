import { useState, useEffect } from 'react';
import { GAME_DURATION_S } from '../constants';

export const useGameTimer = (onTimeUp: () => void) => {
  const [timeLeft, setTimeLeft] = useState(GAME_DURATION_S);

  useEffect(() => {
    if (timeLeft <= 0) {
      onTimeUp();
      return;
    }
    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, onTimeUp]);

  return timeLeft;
};

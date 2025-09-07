import { useState, useCallback } from 'react';
import { GameItem } from '../types';
import { ITEMS } from '../constants';

export const useItemSpawner = () => {
  const [items, setItems] = useState<GameItem[]>([]);

  // FIX: Added optional `allowedEmojis` parameter to allow spawning specific items.
  const spawnItem = useCallback((allowedEmojis?: string[]) => {
    setItems((prevItems) => {
      if (prevItems.length >= 8) return prevItems;

      const MIN_ANGLE_SEPARATION = 45;
      let newAngle = 0;
      let isOverlapping = true;
      let attempts = 0;

      while (isOverlapping && attempts < 20) {
        newAngle = Math.random() * 360;
        isOverlapping = prevItems.some(item => {
          const angleDiff = Math.abs(item.initialAngle - newAngle);
          return Math.min(angleDiff, 360 - angleDiff) < MIN_ANGLE_SEPARATION;
        });
        attempts++;
      }
      
      if (isOverlapping) return prevItems;

      const itemsToSpawnFrom = allowedEmojis
        ? ITEMS.filter(item => allowedEmojis.includes(item.emoji))
        : ITEMS;

      if (itemsToSpawnFrom.length === 0) {
        return prevItems;
      }

      const randomItem = itemsToSpawnFrom[Math.floor(Math.random() * itemsToSpawnFrom.length)];
      const newItem: GameItem = {
        ...randomItem,
        id: Date.now() + Math.random(),
        initialAngle: newAngle,
      };
      return [...prevItems, newItem];
    });
  }, []);

  return { items, setItems, spawnItem };
};
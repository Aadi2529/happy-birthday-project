import { useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';

/**
 * Reusable confetti blast. Call fire() imperatively via ref,
 * or set `auto` to fire once on mount.
 */
export function useConfetti() {
  const reducedRef = useRef(
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  const fire = (options = {}) => {
    if (reducedRef.current) return;
    const defaults = {
      particleCount: 200,
      spread: 90,
      origin: { y: 0.6 },
      colors: ['#ff4d6d', '#ff758f', '#fff', '#ffd60a'],
      zIndex: 2600,
    };
    confetti({ ...defaults, ...options });
  };

  const bigCelebration = () => {
    if (reducedRef.current) return;
    const duration = 3 * 1000;
    const end = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 2600 };
    const randomInRange = (min, max) => Math.random() * (max - min) + min;

    const interval = setInterval(() => {
      const timeLeft = end - Date.now();
      if (timeLeft <= 0) return clearInterval(interval);
      const particleCount = 50 * (timeLeft / duration);
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
      });
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
      });
    }, 250);
  };

  return { fire, bigCelebration };
}

export default function Confetti({ auto = false, options }) {
  const { fire } = useConfetti();

  useEffect(() => {
    if (auto) {
      const t = setTimeout(() => fire(options), 300);
      return () => clearTimeout(t);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [auto]);

  return null;
}

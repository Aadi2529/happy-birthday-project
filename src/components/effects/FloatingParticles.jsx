import { useMemo } from 'react';

/**
 * Lightweight floating background particles (hearts/sparkles/dots).
 * Purely decorative, generated once.
 */
export default function FloatingParticles({ count = 18 }) {
  const particles = useMemo(() => {
    return Array.from({ length: count }).map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      top: Math.random() * 100,
      size: Math.random() * 18 + 8,
      delay: Math.random() * 6,
      duration: Math.random() * 8 + 8,
      type: ['🩷', '✨', '💖', '⭐', '💕'][i % 5],
      opacity: Math.random() * 0.4 + 0.2,
    }));
  }, [count]);

  return (
    <div className="bg-layer" aria-hidden="true">
      {particles.map((p) => (
        <span
          key={p.id}
          className="particle"
          style={{
            left: `${p.left}%`,
            top: `${p.top}%`,
            fontSize: `${p.size}px`,
            animation: `floatY ${p.duration}s ${p.delay}s ease-in-out infinite`,
            opacity: p.opacity,
          }}
        >
          {p.type}
        </span>
      ))}
    </div>
  );
}

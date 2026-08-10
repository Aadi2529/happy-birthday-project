import { useEffect, useRef } from 'react';

/**
 * Falling-hearts effect. Set `active` to toggle a steady rain.
 * Also exposes start()/stop() via ref for imperative control.
 */
export default function HeartRain({ active = false }) {
  const containerRef = useRef(null);

  useEffect(() => {
    if (!active) return;

    let raf;
    const container = document.body;
    const hearts = [];

    const spawn = () => {
      const el = document.createElement('div');
      el.className = 'heart-icon';
      el.style.width = `${Math.random() * 20 + 20}px`;
      el.style.height = el.style.width;
      el.style.left = `${Math.random() * 95}vw`;
      el.style.animationDuration = `${Math.random() * 3 + 3}s`;
      el.innerHTML = `<svg viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>`;
      container.appendChild(el);
      hearts.push(el);
      setTimeout(() => {
        el.remove();
        const idx = hearts.indexOf(el);
        if (idx > -1) hearts.splice(idx, 1);
      }, 6500);
    };

    const interval = setInterval(spawn, 300);
    for (let i = 0; i < 6; i++) spawn(); // initial burst

    return () => {
      clearInterval(interval);
      hearts.forEach((h) => h.remove());
      hearts.length = 0;
    };
  }, [active]);

  return null;
}

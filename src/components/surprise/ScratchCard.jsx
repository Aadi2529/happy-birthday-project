import { useRef, useState, useEffect, useCallback } from 'react';
import Button from '../ui/Button.jsx';
import { useConfetti } from '../effects/Confetti.jsx';
import { birthdayConfig } from '../../config/birthdayConfig.js';

/**
 * ScratchCard — Stage 4. A real HTML-canvas scratch layer.
 * Uses pointer events so mouse + touch both work. Auto-completes
 * once ~50% of the foil is scratched.
 */
export default function ScratchCard({ onComplete }) {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const drawingRef = useRef(false);
  const revealedRef = useRef(false);
  const [revealed, setRevealed] = useState(false);
  const { fire } = useConfetti();

  const drawFoil = useCallback(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const dpr = window.devicePixelRatio || 1;
    const rect = container.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    canvas.style.width = `${rect.width}px`;
    canvas.style.height = `${rect.height}px`;
    const ctx = canvas.getContext('2d');
    ctx.scale(dpr, dpr);

    const grad = ctx.createLinearGradient(0, 0, rect.width, rect.height);
    grad.addColorStop(0, '#D4AF37');
    grad.addColorStop(0.5, '#FFDF73');
    grad.addColorStop(1, '#AA7700');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, rect.width, rect.height);

    // subtle foil texture lines
    ctx.globalAlpha = 0.15;
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 1;
    for (let i = 0; i < rect.width; i += 14) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, rect.height);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;

    ctx.fillStyle = 'rgba(255,255,255,0.85)';
    ctx.font = 'bold 20px Poppins, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('✨ SCRATCH HERE ✨', rect.width / 2, rect.height / 2 + 7);
  }, []);

  useEffect(() => {
    drawFoil();
    const onResize = () => {
      if (!revealedRef.current) drawFoil();
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [drawFoil]);

  const getPos = (e) => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const clientX = e.clientX ?? e.touches[0]?.clientX;
    const clientY = e.clientY ?? e.touches[0]?.clientY;
    return { x: clientX - rect.left, y: clientY - rect.top };
  };

  const scratch = (e) => {
    if (!drawingRef.current || revealedRef.current) return;
    e.preventDefault();
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    const ctx = canvas.getContext('2d');
    const pos = getPos(e);
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(pos.x * dpr, pos.y * dpr, 26 * dpr, 0, 2 * Math.PI);
    ctx.fill();
    void rect;
  };

  const checkReveal = () => {
    if (revealedRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const data = ctx.getImageData(0, 0, canvas.width, canvas.height);
    let transparent = 0;
    for (let i = 3; i < data.data.length; i += 4) {
      if (data.data[i] === 0) transparent++;
    }
    const pct = (transparent / (canvas.width * canvas.height)) * 100;
    if (pct > 50) {
      revealedRef.current = true;
      setRevealed(true);
      fire({ particleCount: 120, spread: 70, origin: { y: 0.7 }, zIndex: 2600 });
    }
  };

  return (
    <div className="scratch-stage">
      <h2 className="surprise-stage__title">{birthdayConfig.scratch.title}</h2>
      <p className="surprise-stage__subtitle">Scratch the gold foil to reveal your secret 💛</p>

      <div className="scratch-container" ref={containerRef}>
        <div className={`scratch-secret ${revealed ? 'pop' : ''}`}>
          <span className="surprise-stage__emoji">💌</span>
          <h3>{birthdayConfig.surprise.messageTitle}</h3>
          <p>{birthdayConfig.surprise.messageText}</p>
        </div>
        <canvas
          ref={canvasRef}
          className="scratch-canvas"
          style={{ opacity: revealed ? 0 : 1, transition: 'opacity 0.5s' }}
          onPointerDown={(e) => {
            e.preventDefault();
            drawingRef.current = true;
            canvasRef.current.setPointerCapture?.(e.pointerId);
          }}
          onPointerMove={scratch}
          onPointerUp={() => {
            drawingRef.current = false;
            checkReveal();
          }}
          onPointerCancel={() => {
            drawingRef.current = false;
          }}
        />
      </div>

      <p className="cake-instruction">
        {revealed ? birthdayConfig.scratch.revealed : birthdayConfig.scratch.instruction}
      </p>

      {revealed && (
        <Button variant="secondary" size="lg" onClick={onComplete} style={{ marginTop: 24 }}>
          ✨ Secret Unlocked ✨
        </Button>
      )}
    </div>
  );
}

import { useEffect } from 'react';
import { motion } from 'framer-motion';
import Button from '../ui/Button.jsx';
import { useTypingEffect } from '../../hooks/useTypingEffect.js';
import { useConfetti } from '../effects/Confetti.jsx';
import HeartRain from '../effects/HeartRain.jsx';

/**
 * SecretMessage — Stage 5. Cinematic typing reveal of the
 * secret message, with heart rain + confetti.
 */
export default function SecretMessage({ title, message, onComplete }) {
  const { display, isTyping, start } = useTypingEffect(message, 40);
  const { fire } = useConfetti();

  useEffect(() => {
    const t = setTimeout(() => {
      start();
      fire({ particleCount: 80, spread: 100, origin: { y: 0.4 }, zIndex: 2600 });
    }, 400);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="secret-stage">
      <HeartRain active />
      <motion.span
        className="surprise-stage__emoji"
        initial={{ scale: 0, rotate: -20 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 200 }}
      >
        ✨
      </motion.span>

      <h2 className="surprise-stage__title">One Last Secret...</h2>

      {title && (
        <h3 className="secret-stage__label">{title}</h3>
      )}

      <motion.div
        className="secret-stage__message"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <p className="secret-stage__text">
          &ldquo;{display}
          {isTyping && <span className="typed-cursor">|</span>}&rdquo;
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        style={{ marginTop: 24 }}
      >
        <Button variant="accent" size="lg" onClick={onComplete}>
          Continue To Final ❤️
        </Button>
      </motion.div>
    </div>
  );
}

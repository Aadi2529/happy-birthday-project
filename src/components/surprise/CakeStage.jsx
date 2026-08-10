import { useState } from 'react';
import { motion } from 'framer-motion';
import Button from '../ui/Button.jsx';
import { useConfetti } from '../effects/Confetti.jsx';
import { useTypingEffect } from '../../hooks/useTypingEffect.js';
import { birthdayConfig } from '../../config/birthdayConfig.js';

/**
 * CakeStage — Stage 2/3. A lit candle that the user "blows out",
 * producing a cinematic dim + confetti + wish reveal.
 */
export default function CakeStage({ onComplete }) {
  const [dark, setDark] = useState(false);
  const [blown, setBlown] = useState(false);
  const { fire } = useConfetti();
  const { display, start } = useTypingEffect(birthdayConfig.cake.wishText, 55);

  const blowOut = () => {
    if (blown) return;
    setDark(true);
    setTimeout(() => {
      setBlown(true);
      setDark(false);
      start();
      fire();
    }, 1400);
  };

  return (
    <div className={`cake-stage ${dark ? 'cake-stage--dark' : ''}`}>
      <h2 className="surprise-stage__title">{birthdayConfig.cake.title}</h2>

      <div className="cake-stage__scene">
        <div className="cake-3d-wrap">
          <div
            className="cake-3d"
            style={{
              filter: dark
                ? 'brightness(0.1)'
                : blown
                ? 'brightness(1.1) drop-shadow(0 0 15px rgba(255,0,110,0.5))'
                : 'none',
            }}
          >
            <div className="cake-side" />
            <div className="cake-top">
              <div className="candle">
                {!blown && (
                  <div
                    className="flame"
                    onClick={blowOut}
                    role="button"
                    aria-label="Blow out candle"
                  />
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <p className="cake-instruction">
        {blown ? '✨ Wish granted! ✨' : birthdayConfig.cake.instruction}
      </p>

      {blown && (
        <motion.p
          className="cake-wish"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          {display}
          {display !== birthdayConfig.cake.wishText && <span className="typed-cursor">|</span>}
        </motion.p>
      )}

      {blown && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          style={{ marginTop: 24 }}
        >
          <Button variant="secondary" size="lg" onClick={onComplete}>
            Continue →
          </Button>
        </motion.div>
      )}
    </div>
  );
}

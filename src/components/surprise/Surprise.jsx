import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import GiftStage from './GiftStage.jsx';
import CakeStage from './CakeStage.jsx';
import ScratchCard from './ScratchCard.jsx';
import SecretMessage from './SecretMessage.jsx';
import { useConfetti } from '../effects/Confetti.jsx';
import HeartRain from '../effects/HeartRain.jsx';
import { birthdayConfig } from '../../config/birthdayConfig.js';

/**
 * Surprise — orchestrates the staged surprise experience.
 *
 * Stages:
 *   0 = Gift        (open gift)
 *   1 = Gift opened (continue)
 *   2 = Cake        (make wish)
 *   3 = Candle blown (continue)
 *   4 = Scratch card (scratch)
 *   5 = Secret message (typed reveal)
 *   6 = Complete
 */
export default function Surprise({ onFinal }) {
  const [stage, setStage] = useState(0);
  const { bigCelebration } = useConfetti();

  const next = () => setStage((s) => Math.min(s + 1, 6));

  const handleComplete = () => {
    if (stage === 5) {
      bigCelebration();
    }
    next();
  };

  const renderStage = () => {
    switch (stage) {
      case 0:
      case 1:
        return <GiftStage onComplete={next} />;
      case 2:
      case 3:
        return <CakeStage onComplete={next} />;
      case 4:
        return <ScratchCard onComplete={next} />;
      case 5:
        return (
          <SecretMessage
            title={birthdayConfig.surprise.messageTitle}
            message={birthdayConfig.surprise.messageText}
            onComplete={handleComplete}
          />
        );
      case 6:
        return (
          <div className="surprise-complete">
            <HeartRain active />
            <span className="surprise-stage__emoji">🎉</span>
            <h2 className="surprise-stage__title">Happy Birthday!</h2>
            <p className="surprise-stage__subtitle">
              Thank you for coming this far. One last thing awaits...
            </p>
            <button
              className="btn btn--primary"
              style={{
                marginTop: 28,
                height: 56,
                paddingInline: 'var(--space-8)',
                borderRadius: 'var(--radius-full)',
                fontSize: 'var(--text-body-lg)',
                fontWeight: 600,
                background: 'linear-gradient(135deg, var(--color-primary), var(--color-primary-deep))',
                color: '#fff',
                boxShadow: 'var(--shadow-md), var(--shadow-glow)',
              }}
              onClick={onFinal}
            >
              Continue To Final ❤️
            </button>
          </div>
        );
      default:
        return null;
    }
  };

  const progress = Math.min(stage, 6);

  return (
    <div className="surprise-experience">
      <div className="surprise-progress">
        {[0, 1, 2, 3, 4, 5, 6].map((s) => (
          <span
            key={s}
            className={`surprise-progress__dot ${s <= progress ? 'is-active' : ''}`}
          />
        ))}
      </div>

      <div className="surprise-stage-card">
        <AnimatePresence mode="wait">
          <motion.div
            key={stage}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -24 }}
            transition={{ duration: 0.4 }}
            className="surprise-stage-content"
          >
            {renderStage()}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

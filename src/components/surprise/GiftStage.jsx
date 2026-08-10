import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Gift } from 'lucide-react';
import Button from '../ui/Button.jsx';
import { useConfetti } from '../effects/Confetti.jsx';
import { birthdayConfig } from '../../config/birthdayConfig.js';

/**
 * GiftStage — Stage 0/1. Click "Open Gift" for a gift-opening
 * animation + confetti, then reveal a playful question modal.
 */
export default function GiftStage({ onComplete }) {
  const [giftStage, setGiftStage] = useState('closed'); // 'closed' | 'opening' | 'question' | 'yes' | 'no'
  const { fire } = useConfetti();

  const name = birthdayConfig.person.name || 'Gayu';

  const handleOpen = () => {
    setGiftStage('opening');
    
    // Shake animation starts, then lid opens and confetti fires
    setTimeout(() => {
      fire();
    }, 600);

    // Show the question modal after animation completes
    setTimeout(() => {
      setGiftStage('question');
    }, 1100);
  };

  const handleYes = () => {
    setGiftStage('yes');
  };

  const handleNo = () => {
    setGiftStage('no');
  };

  const handleContinue = () => {
    onComplete();
  };

  const isOpening = giftStage !== 'closed';

  return (
    <div className="gift-stage" style={{ position: 'relative', width: '100%' }}>
      <motion.div
        className={`gift-box ${isOpening ? 'gift-box--open' : ''}`}
        animate={
          giftStage === 'opening'
            ? {
                rotate: [0, -8, 8, -8, 8, 0],
                x: [0, -4, 4, -4, 4, 0],
              }
            : giftStage === 'closed'
            ? { y: [0, -10, 0] }
            : {}
        }
        transition={
          giftStage === 'opening'
            ? { duration: 0.6, ease: 'easeInOut' }
            : giftStage === 'closed'
            ? { repeat: Infinity, duration: 2.4, ease: 'easeInOut' }
            : {}
        }
      >
        <div className="gift-box__lid">
          <span />
        </div>
        <div className="gift-box__ribbon" />
        <div className="gift-box__body" />
      </motion.div>

      <h2 className="surprise-stage__title">A Little Surprise</h2>
      <p className="surprise-stage__subtitle">
        {birthdayConfig.surprise.messageText}
      </p>

      <div style={{ visibility: giftStage === 'closed' || giftStage === 'opening' ? 'visible' : 'hidden' }}>
        <Button
          variant="primary"
          size="lg"
          onClick={handleOpen}
          disabled={giftStage === 'opening'}
        >
          {giftStage === 'opening' ? (
            'Opening...'
          ) : (
            <>
              <Gift size={20} /> Open Gift
            </>
          )}
        </Button>
      </div>

      <AnimatePresence>
        {giftStage === 'question' && (
          <div className="modal-backdrop" style={{ zIndex: 2000 }}>
            <motion.div
              className="modal"
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: 'spring', duration: 0.5 }}
              style={{ textAlign: 'center', maxWidth: '420px', width: '90%' }}
            >
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🎁</div>
              <h3 className="surprise-stage__title" style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>
                Do you want a gift, {name}? 🤭❤️
              </h3>
              <div style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
                <Button variant="primary" onClick={handleYes} style={{ minWidth: '100px' }}>
                  Yes ❤️
                </Button>
                <Button variant="secondary" onClick={handleNo} style={{ minWidth: '100px' }}>
                  No
                </Button>
              </div>
            </motion.div>
          </div>
        )}

        {giftStage === 'yes' && (
          <div className="modal-backdrop" style={{ zIndex: 2000 }}>
            <motion.div
              className="modal"
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: 'spring', duration: 0.5 }}
              style={{ textAlign: 'center', maxWidth: '420px', width: '90%' }}
            >
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🤣</div>
              <h3 className="surprise-stage__title" style={{ fontSize: '1.6rem', marginBottom: '0.5rem', color: 'var(--color-primary-soft)' }}>
                Just kidding!
              </h3>
              <p className="surprise-stage__subtitle" style={{ fontSize: '1.1rem', marginBottom: '1.5rem' }}>
                No gift for you 😜❤️
              </p>
              <Button variant="primary" onClick={handleContinue} style={{ width: '100%', maxWidth: '200px', marginInline: 'auto' }}>
                Continue ❤️
              </Button>
            </motion.div>
          </div>
        )}

        {giftStage === 'no' && (
          <div className="modal-backdrop" style={{ zIndex: 2000 }}>
            <motion.div
              className="modal"
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: 'spring', duration: 0.5 }}
              style={{ textAlign: 'center', maxWidth: '420px', width: '90%' }}
            >
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>😳</div>
              <h3 className="surprise-stage__title" style={{ fontSize: '1.6rem', marginBottom: '0.5rem' }}>
                Oh no!
              </h3>
              <p className="surprise-stage__subtitle" style={{ fontSize: '1.1rem', marginBottom: '1.5rem' }}>
                Alright, if you don't want it 😜❤️
              </p>
              <Button variant="primary" onClick={handleContinue} style={{ width: '100%', maxWidth: '200px', marginInline: 'auto' }}>
                Continue ❤️
              </Button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

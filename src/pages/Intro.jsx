import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import PageTransition from '../components/layout/PageTransition.jsx';
import Confetti, { useConfetti } from '../components/effects/Confetti.jsx';
import HeartRain from '../components/effects/HeartRain.jsx';
import Button from '../components/ui/Button.jsx';
import { birthdayConfig } from '../config/birthdayConfig.js';
import { useMusic } from '../context/MusicContext.jsx';

export default function Intro() {
  const navigate = useNavigate();
  const { play } = useMusic();
  const { fire } = useConfetti();
  const [stage, setStage] = useState('heart'); // heart -> messages -> done
  const [slide, setSlide] = useState(0);
  const [rain, setRain] = useState(false);

  const messages = birthdayConfig.intro.messages || [];

  const openHeart = () => {
    fire();
    play();
    setRain(true);
    setStage('messages');
    setTimeout(() => setRain(false), 4000);
  };

  const nextMessage = () => {
    if (slide < messages.length - 1) {
      setSlide(slide + 1);
    } else {
      setStage('done');
      setTimeout(() => navigate('/birthday'), 600);
    }
  };

  const current = messages[slide];

  return (
    <PageTransition>
      <section
        className="page intro-page"
      >
        <div className="bg-layer" style={{ background: 'rgba(0,0,0,0.4)' }} />
        <HeartRain active={rain} />
        <Confetti auto={stage !== 'heart'} />

        <div className="page-inner">
          <div className="glass-card glass-card--intro">
            <AnimatePresence mode="wait">
              {stage === 'heart' && (
                <motion.div
                  key="heart"
                  className="intro-heart-stage"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.2 }}
                >
                  <button
                    className="heart-btn"
                    onClick={openHeart}
                    aria-label="Touch the heart"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                    </svg>
                  </button>
                  <p className="intro-heart-label">{birthdayConfig.intro.heartLabel}</p>
                </motion.div>
              )}

              {stage === 'messages' && (
                <motion.div
                  key="messages"
                  className="intro-messages-stage"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={slide}
                      className="intro-slide"
                      initial={{ opacity: 0, x: 60 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -60 }}
                      transition={{ duration: 0.35 }}
                    >
                      <img src={current?.sticker} alt={current?.text} />
                      <span>{current?.text}</span>
                    </motion.div>
                  </AnimatePresence>

                  <div className="intro-slide-dots">
                    {messages.map((_, i) => (
                      <span
                        key={i}
                        className={`intro-dot ${i === slide ? 'is-active' : ''}`}
                      />
                    ))}
                  </div>

                  <Button
                    variant="ghost"
                    className="intro-next-btn"
                    onClick={nextMessage}
                  >
                    {slide === messages.length - 1 ? '💌 Open Gift' : 'Next ❤️'}
                  </Button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}

import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home } from 'lucide-react';
import Confetti, { useConfetti } from '../components/effects/Confetti.jsx';
import HeartRain from '../components/effects/HeartRain.jsx';
import PageTransition from '../components/layout/PageTransition.jsx';
import Button from '../components/ui/Button.jsx';
import Container from '../components/ui/Container.jsx';
import { useTypingEffect } from '../hooks/useTypingEffect.js';
import { birthdayConfig } from '../config/birthdayConfig.js';
import { useMusic } from '../context/MusicContext.jsx';

export default function Final() {
  const [rain, setRain] = useState(false);
  const [celebrated, setCelebrated] = useState(false);
  const { play } = useMusic();
  const { bigCelebration } = useConfetti();
  const { message, closing } = birthdayConfig.finalMessage;
  const { display, isTyping, start } = useTypingEffect(message, 35);

  const celebrate = () => {
    setCelebrated(true);
    setRain(true);
    play();
    bigCelebration();
    setTimeout(() => start(), 600);
    setTimeout(() => setRain(false), 8000);
  };

  return (
    <PageTransition>
      <section className="section final-page">
        <HeartRain active={rain} />
        <Confetti auto={celebrated} />

        <Container className="final-page__inner">
          <motion.h1
            className="final-heading"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring', stiffness: 120 }}
          >
            {birthdayConfig.finalMessage.heading}
          </motion.h1>

          {!celebrated ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              style={{ marginTop: 30 }}
            >
              <Button variant="primary" size="lg" onClick={celebrate}>
                Let&apos;s Celebrate 🎉
              </Button>
            </motion.div>
          ) : (
            <>
              <motion.p
                className="final-message"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
                {display}
                {isTyping && <span className="typed-cursor">|</span>}
              </motion.p>

              <motion.span
                className="final-closing"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5 }}
              >
                {closing}
              </motion.span>

              <motion.div
                className="final-cta"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2 }}
              >
                <Link to="/">
                  <Button variant="secondary" size="lg">
                    <Home size={18} /> Back to Home
                  </Button>
                </Link>
              </motion.div>
            </>
          )}
        </Container>
      </section>
    </PageTransition>
  );
}

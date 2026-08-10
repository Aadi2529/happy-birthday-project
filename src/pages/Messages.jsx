import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart } from 'lucide-react';
import HeartRain from '../components/effects/HeartRain.jsx';
import PageTransition from '../components/layout/PageTransition.jsx';
import Button from '../components/ui/Button.jsx';
import Container from '../components/ui/Container.jsx';
import { useTypingEffect } from '../hooks/useTypingEffect.js';
import { birthdayConfig } from '../config/birthdayConfig.js';

export default function Messages() {
  const navigate = useNavigate();
  const messages = birthdayConfig.messages || [];
  const [index, setIndex] = useState(0);
  const [rain, setRain] = useState(false);
  const [shown, setShown] = useState(false);

  const current = messages[index];
  const { display, start } = useTypingEffect(current?.text || '', 30);

  useEffect(() => {
    setShown(false);
    const t = setTimeout(() => {
      setShown(true);
      start();
    }, 300);
    return () => clearTimeout(t);
  }, [index, start]);

  const next = () => {
    if (index < messages.length - 1) {
      setIndex(index + 1);
    } else {
      setRain(true);
      setTimeout(() => navigate('/surprise'), 900);
    }
  };

  return (
    <PageTransition>
      <section className="section messages-page">
        <HeartRain active={rain} />

        <Container className="messages-page__inner">
          <motion.h1
            className="display-lg"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            A Few Things I Want To Say...
          </motion.h1>

          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              className="card messages-card"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
            >
              <Heart size={34} color="var(--color-primary)" style={{ marginBottom: 12 }} />
              <h3 className="messages-card__title">{current?.title}</h3>
              <p className="body" style={{ color: 'var(--text-primary)', minHeight: 100 }}>
                {display}
                {shown && display !== current?.text && <span className="typed-cursor">|</span>}
              </p>
            </motion.div>
          </AnimatePresence>

          <Button variant="secondary" className="messages-next" onClick={next}>
            {index === messages.length - 1 ? 'One Last Surprise 💝' : 'Next ❤️'}
          </Button>

          <div>
            <Link to="/timeline" className="messages-back">
              ← Back to Our Story
            </Link>
          </div>
        </Container>
      </section>
    </PageTransition>
  );
}

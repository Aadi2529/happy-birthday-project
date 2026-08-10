import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Countdown from '../components/birthday/Countdown.jsx';
import FloatingParticles from '../components/effects/FloatingParticles.jsx';
import PageTransition from '../components/layout/PageTransition.jsx';
import Button from '../components/ui/Button.jsx';
import Container from '../components/ui/Container.jsx';
import { birthdayConfig } from '../config/birthdayConfig.js';

export default function Birthday() {
  const { word1, word2 } = birthdayConfig.hero;
  const name = birthdayConfig.person.nickname || birthdayConfig.person.name || 'Gayu';

  const renderWord = (word, delay) =>
    word.split('').map((ch, i) => (
      <motion.span
        key={i}
        initial={{ opacity: 0, y: -30, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ delay: delay + i * 0.05, type: 'spring', stiffness: 200 }}
        style={{ display: 'inline-block' }}
      >
        {ch}
      </motion.span>
    ));

  return (
    <PageTransition>
      <section className="section birthday-page">
        <FloatingParticles count={16} />

        <Container className="birthday-page__inner">
          <div className="hero-title">
            <div className="text-row happy">{renderWord(word1, 0.1)}</div>
            <div className="text-row birthday">{renderWord(word2, 0.6)}</div>
            <div className="hero-hat">
              <img src="/images/hat.png" alt="party hat" />
            </div>
          </div>

          <motion.h2
            className="birthday-name"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.6 }}
          >
            {name} ❤️
          </motion.h2>

          <div className="hero-date">{birthdayConfig.hero.dateLabel}</div>
          <p className="body-lg hero-subtitle">
            {birthdayConfig.hero.subtitle}
          </p>

          <div className="birthday-countdown">
            <Countdown dateStr={birthdayConfig.person.birthday} />
          </div>

          <div className="birthday-cta">
            <Link to="/memories">
              <Button variant="primary" size="lg">
                Continue To Memories <ArrowRight size={18} />
              </Button>
            </Link>
          </div>
        </Container>
      </section>
    </PageTransition>
  );
}

import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import FloatingParticles from '../components/effects/FloatingParticles.jsx';
import PageTransition from '../components/layout/PageTransition.jsx';
import Button from '../components/ui/Button.jsx';
import Container from '../components/ui/Container.jsx';
import { birthdayConfig } from '../config/birthdayConfig.js';
import { useMusic } from '../context/MusicContext.jsx';

export default function Home() {
  const { play } = useMusic();

  return (
    <PageTransition>
      <section className="section">
        <Container className="home-hero">
          <FloatingParticles count={16} />

          <motion.p
            className="page-header-eyebrow"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.5, ease: 'easeOut' }}
          >
            {birthdayConfig.landing.tagline}
          </motion.p>

          <motion.h1
            className="display-xl text-gradient home-title"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.6, ease: 'easeOut' }}
          >
            {birthdayConfig.hero.title}
          </motion.h1>

          <motion.p
            className="body-lg home-subtitle"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.55, duration: 0.5 }}
          >
            {birthdayConfig.hero.subtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.75, duration: 0.5 }}
          >
            <Link to="/intro" onClick={() => play()}>
              <Button variant="primary" size="lg">
                {birthdayConfig.landing.cta}
              </Button>
            </Link>
          </motion.div>
        </Container>
      </section>
    </PageTransition>
  );
}

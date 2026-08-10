import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import PageTransition from '../components/layout/PageTransition.jsx';
import Button from '../components/ui/Button.jsx';
import Container from '../components/ui/Container.jsx';

export default function NotFound() {
  return (
    <PageTransition>
      <section className="section notfound-page">
        <Container className="notfound-page__inner">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring', stiffness: 120 }}
          >
            <h1 className="notfound-code">404</h1>
            <p className="notfound-text">Hmm, this page doesn&apos;t exist... but you do! 💖</p>
            <div style={{ marginTop: 24 }}>
              <Link to="/">
                <Button variant="primary">Back to Home ❤️</Button>
              </Link>
            </div>
          </motion.div>
        </Container>
      </section>
    </PageTransition>
  );
}

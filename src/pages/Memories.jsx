import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import MemoryGrid from '../components/memories/MemoryGrid.jsx';
import PageTransition from '../components/layout/PageTransition.jsx';
import PageHero from '../components/ui/PageHero.jsx';
import Container from '../components/ui/Container.jsx';
import Button from '../components/ui/Button.jsx';
import { birthdayConfig } from '../config/birthdayConfig.js';

export default function Memories() {
  return (
    <PageTransition>
      <section className="section memories-page">
        <Container>
          <PageHero
            title="Our Beautiful Memories"
            subtitle="A few moments that mean the world to me 📸"
          />

          <div className="memories-note">Tap any photo to view it closer 💕</div>
          <MemoryGrid memories={birthdayConfig.memories} />

          <div className="memories-cta">
            <Link to="/timeline">
              <Button variant="primary" size="lg">
                Our Story <ArrowRight size={18} />
              </Button>
            </Link>
          </div>
        </Container>
      </section>
    </PageTransition>
  );
}

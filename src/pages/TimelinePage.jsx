import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Timeline from '../components/timeline/Timeline.jsx';
import PageTransition from '../components/layout/PageTransition.jsx';
import PageHero from '../components/ui/PageHero.jsx';
import Container from '../components/ui/Container.jsx';
import Button from '../components/ui/Button.jsx';
import { birthdayConfig } from '../config/birthdayConfig.js';

export default function TimelinePage() {
  return (
    <PageTransition>
      <section className="section timeline-page">
        <Container>
          <PageHero title="Our Story" subtitle="Every moment counts ❤️" />

          <Timeline items={birthdayConfig.timeline} />

          <div className="timeline-cta">
            <Link to="/messages">
              <Button variant="primary" size="lg">
                Special Messages <ArrowRight size={18} />
              </Button>
            </Link>
          </div>
        </Container>
      </section>
    </PageTransition>
  );
}

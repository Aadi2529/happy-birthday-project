import { useNavigate } from 'react-router-dom';
import PageTransition from '../components/layout/PageTransition.jsx';
import Container from '../components/ui/Container.jsx';
import Surprise from '../components/surprise/Surprise.jsx';

export default function SurprisePage() {
  const navigate = useNavigate();

  return (
    <PageTransition>
      <section className="section surprise-page">
        <Container className="surprise-page__inner">
          <Surprise onFinal={() => navigate('/final')} />
        </Container>
      </section>
    </PageTransition>
  );
}

import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { birthdayConfig } from '../../config/birthdayConfig.js';

export default function Footer() {
  const name = birthdayConfig.person.name || 'Gayu';
  const sender = birthdayConfig.sender?.name || 'Aadi';
  const text = (birthdayConfig.footer || 'Made with ❤️ by {sender} for {name}')
    .replace('{name}', name)
    .replace('{sender}', sender);

  return (
    <footer className="footer">
      <div className="container">
        <p className="footer__text">
          <Heart size={12} className="footer__heart" aria-hidden="true" />{' '}
          {text} ·{' '}
          <Link to="/" style={{ color: 'var(--color-primary)', fontWeight: 700 }}>
            Home
          </Link>
        </p>
      </div>
    </footer>
  );
}

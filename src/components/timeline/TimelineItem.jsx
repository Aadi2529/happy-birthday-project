import { motion } from 'framer-motion';
import SafeImage from '../ui/SafeImage.jsx';

/**
 * TimelineItem — one event. Alternates left/right on desktop,
 * stacks to the right of the line on mobile.
 */
export default function TimelineItem({ item, index }) {
  const isLeft = index % 2 === 0;

  return (
    <div className={`timeline-item ${isLeft ? 'timeline-item--left' : 'timeline-item--right'}`}>
      <motion.span
        className="timeline__dot"
        initial={{ scale: 0.8, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.4 }}
      />

      <motion.article
        className="timeline-card"
        initial={{ opacity: 0, x: isLeft ? -40 : 40, y: 20 }}
        whileInView={{ opacity: 1, x: 0, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        <div className="timeline-card__media">
          <SafeImage src={item.image} alt={item.title} className="timeline-card__img" />
        </div>
        <div className="timeline-card__body">
          {item.date && <span className="timeline-card__date">{item.date}</span>}
          <h3 className="timeline-card__title">{item.title}</h3>
          {item.description && (
            <p className="timeline-card__desc">{item.description}</p>
          )}
        </div>
      </motion.article>
    </div>
  );
}

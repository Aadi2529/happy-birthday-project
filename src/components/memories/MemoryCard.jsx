import { motion } from 'framer-motion';
import SafeImage from '../ui/SafeImage.jsx';

/**
 * MemoryCard — a single memory tile with image, title, date,
 * description, hover zoom/glow, and click-to-open.
 */
export default function MemoryCard({ memory, onOpen, index = 0 }) {
  return (
    <motion.article
      className="memory-card"
      onClick={() => onOpen(index)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onOpen(index);
        }
      }}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
      whileHover={{ y: -4 }}
    >
      <div className="memory-card__media">
        <SafeImage src={memory.image} alt={memory.title} className="memory-card__img" />
        <div className="memory-card__overlay" />
      </div>

      <div className="memory-card__body">
        <h4 className="memory-card__title">{memory.title}</h4>
        {memory.date && <span className="memory-card__date">{memory.date}</span>}
        {memory.description && (
          <p className="memory-card__desc">{memory.description}</p>
        )}
      </div>
    </motion.article>
  );
}

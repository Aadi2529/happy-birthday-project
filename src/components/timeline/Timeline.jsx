import { motion } from 'framer-motion';
import TimelineItem from './TimelineItem.jsx';

/**
 * Timeline — central vertical line with alternating cards
 * on desktop, stacked-to-the-right on mobile.
 */
export default function Timeline({ items }) {
  return (
    <div className="timeline">
      {items.length > 0 && <span className="timeline__line" aria-hidden="true" />}

      {items.map((item, i) => (
        <TimelineItem key={item.id ?? i} item={item} index={i} />
      ))}
    </div>
  );
}

import { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import SafeImage from '../ui/SafeImage.jsx';

/**
 * MemoryLightbox — premium full-screen image viewer with
 * title, description, prev/next, close, keyboard + swipe support.
 */
export default function MemoryLightbox({ memories, startIndex, onClose }) {
  const [index, setIndex] = useState(startIndex);

  const prev = useCallback(
    () => setIndex((i) => (i - 1 + memories.length) % memories.length),
    [memories.length]
  );
  const next = useCallback(
    () => setIndex((i) => (i + 1) % memories.length),
    [memories.length]
  );

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose, prev, next]);

  const item = memories[index];

  return (
    <motion.div
      className="memory-lightbox"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={item?.title}
    >
      <button
        className="memory-lightbox__btn memory-lightbox__close"
        onClick={onClose}
        aria-label="Close"
      >
        <X size={22} />
      </button>

      <button
        className="memory-lightbox__btn memory-lightbox__prev"
        onClick={(e) => {
          e.stopPropagation();
          prev();
        }}
        aria-label="Previous"
      >
        <ChevronLeft size={26} />
      </button>

      <div className="memory-lightbox__stage" onClick={(e) => e.stopPropagation()}>
        <motion.div
          key={index}
          className="memory-lightbox__media"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
        >
          <SafeImage src={item?.image} alt={item?.title} className="memory-lightbox__img" />
        </motion.div>
        <motion.div
          key={`cap-${index}`}
          className="memory-lightbox__caption"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.1 }}
        >
          <h3>{item?.title}</h3>
          {item?.date && <span className="memory-lightbox__date">{item.date}</span>}
          {item?.description && <p>{item.description}</p>}
        </motion.div>
      </div>

      <button
        className="memory-lightbox__btn memory-lightbox__next"
        onClick={(e) => {
          e.stopPropagation();
          next();
        }}
        aria-label="Next"
      >
        <ChevronRight size={26} />
      </button>

      {/* Mobile swipe */}
      <div
        className="memory-lightbox__swipe"
        onTouchStart={(e) => {
          e.currentTarget.dataset.startX = String(e.touches[0].clientX);
        }}
        onTouchEnd={(e) => {
          const startX = Number(e.currentTarget.dataset.startX || 0);
          const endX = e.changedTouches[0].clientX;
          const dx = endX - startX;
          if (Math.abs(dx) > 50) {
            if (dx < 0) next();
            else prev();
          }
        }}
      />
    </motion.div>
  );
}

import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import MemoryCard from './MemoryCard.jsx';
import MemoryLightbox from './MemoryLightbox.jsx';

/**
 * MemoryGrid — responsive masonry-style grid of MemoryCards
 * with an integrated lightbox.
 */
export default function MemoryGrid({ memories }) {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <>
      <div className="memory-grid">
        {memories.map((mem, i) => (
          <MemoryCard
            key={mem.id ?? i}
            memory={mem}
            index={i}
            onOpen={setOpenIndex}
          />
        ))}
      </div>

      <AnimatePresence>
        {openIndex !== null && (
          <MemoryLightbox
            memories={memories}
            startIndex={openIndex}
            onClose={() => setOpenIndex(null)}
          />
        )}
      </AnimatePresence>
    </>
  );
}

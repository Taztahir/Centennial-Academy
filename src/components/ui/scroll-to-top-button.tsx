import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { RiArrowUpLine } from 'react-icons/ri';

const SHOW_AFTER_PX = 300;

export default function ScrollToTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > SHOW_AFTER_PX);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleClick = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          key="scroll-to-top"
          initial={{ opacity: 0, scale: 0.7, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.7, y: 16 }}
          transition={{ type: 'spring', stiffness: 340, damping: 26 }}
          onClick={handleClick}
          aria-label="Scroll to top"
          className="
            fixed bottom-8 right-8 z-50
            flex items-center justify-center
            size-12 rounded-full
            bg-[#064e3b] text-white
            shadow-[0_4px_24px_rgba(6,78,59,0.35)]
            hover:bg-[#08634c] hover:scale-110 hover:shadow-[0_6px_32px_rgba(6,78,59,0.45)]
            active:scale-95
            transition-colors duration-200
            cursor-pointer
            [@media(prefers-reduced-motion:reduce)]:transition-none
          "
        >
          <RiArrowUpLine className="text-xl" aria-hidden="true" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}

import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { useFocusTrap } from '../hooks/useFocusTrap';
import { PlaceholderArt } from './PlaceholderArt';
import type { GalleryItem } from '../data/gallery';
import type { Locale } from '../data/types';

interface AccessibleLightboxProps {
  items: GalleryItem[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (index: number) => void;
  locale: Locale;
  closeLabel: string;
}

export function AccessibleLightbox({ items, activeIndex, onClose, onNavigate, locale, closeLabel }: AccessibleLightboxProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const open = activeIndex !== null;
  useFocusTrap(containerRef, open, onClose);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') onNavigate(((activeIndex ?? 0) + 1) % items.length);
      if (event.key === 'ArrowLeft') onNavigate(((activeIndex ?? 0) - 1 + items.length) % items.length);
    };
    document.addEventListener('keydown', handleKeyDown);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [open, activeIndex, items.length, onNavigate]);

  const item = activeIndex !== null ? items[activeIndex] : null;

  return (
    <AnimatePresence>
      {item ? (
        <motion.div
          ref={containerRef}
          role="dialog"
          aria-modal="true"
          aria-label={item.caption[locale]}
          className="fixed inset-0 z-50 bg-ink/90 flex items-center justify-center p-4 sm:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
        >
          <button
            type="button"
            onClick={onClose}
            aria-label={closeLabel}
            className="absolute top-5 right-5 text-offwhite p-2.5 rounded-full hover:bg-offwhite/10 focus-visible:outline focus-visible:outline-teal"
          >
            <X size={26} />
          </button>

          <button
            type="button"
            onClick={() => onNavigate(((activeIndex ?? 0) - 1 + items.length) % items.length)}
            aria-label="Previous image"
            className="absolute left-3 sm:left-6 text-offwhite p-2.5 rounded-full hover:bg-offwhite/10 focus-visible:outline focus-visible:outline-teal"
          >
            <ChevronLeft size={28} />
          </button>

          <div className="w-full max-w-2xl flex flex-col gap-4">
            <PlaceholderArt colorClass={item.colorClass} icon={item.icon} alt={item.caption[locale]} className="w-full aspect-[4/3] rounded-3xl" />
            <div className="text-center">
              <span className="font-body text-teal text-xs font-semibold uppercase tracking-wide">{item.category[locale]}</span>
              <p className="font-display text-offwhite text-lg">{item.caption[locale]}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onNavigate(((activeIndex ?? 0) + 1) % items.length)}
            aria-label="Next image"
            className="absolute right-3 sm:right-6 text-offwhite p-2.5 rounded-full hover:bg-offwhite/10 focus-visible:outline focus-visible:outline-teal"
          >
            <ChevronRight size={28} />
          </button>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

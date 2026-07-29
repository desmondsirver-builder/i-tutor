import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { useFocusTrap } from '../hooks/useFocusTrap';
import { LogoLockup } from './LogoLockup';
import { LanguageToggle } from './LanguageToggle';
import { PlaceholderArt } from './PlaceholderArt';

interface NavItem {
  id: string;
  label: string;
}

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
  items: NavItem[];
  ctaLabel: string;
  onCtaClick: () => void;
}

export function MobileMenu({ open, onClose, items, ctaLabel, onCtaClick }: MobileMenuProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  useFocusTrap(containerRef, open, onClose);

  useEffect(() => {
    if (!open) return;
    const original = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = original;
    };
  }, [open]);

  const handleLinkClick = (id: string) => {
    onClose();
    requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          ref={containerRef}
          role="dialog"
          aria-modal="true"
          aria-label="Main menu"
          className="fixed inset-0 z-50 bg-navy flex flex-col md:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <div className="flex items-center justify-between px-6 pt-6">
            <LogoLockup variant="white" />
            <button
              type="button"
              onClick={onClose}
              aria-label="Close menu"
              className="p-2 -mr-2 text-offwhite rounded-full focus-visible:outline focus-visible:outline-teal"
            >
              <X size={28} />
            </button>
          </div>

          <nav className="flex-1 flex flex-col justify-center gap-6 px-8" aria-label="Mobile">
            {items.map((item, index) => (
              <motion.button
                key={item.id}
                type="button"
                onClick={() => handleLinkClick(item.id)}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05 * index, duration: 0.3 }}
                className="text-left font-display font-bold text-offwhite text-4xl tracking-tight min-h-[44px] focus-visible:outline focus-visible:outline-teal"
              >
                {item.label}
              </motion.button>
            ))}
          </nav>

          <div className="px-8 pb-10 flex flex-col gap-6">
            <button
              type="button"
              onClick={onCtaClick}
              className="min-h-[44px] rounded-full bg-teal text-white font-semibold py-3.5 px-6 text-center focus-visible:outline focus-visible:outline-offwhite"
            >
              {ctaLabel}
            </button>
            <div className="flex items-center justify-between">
              <LanguageToggle tone="reversed" />
              <div className="w-12 h-12 rounded-2xl overflow-hidden opacity-80">
                <PlaceholderArt colorClass="mascot-lavender" icon="Backpack" className="w-full h-full" />
              </div>
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

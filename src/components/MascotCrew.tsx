import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useLocale } from '../hooks/useLocale';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { SectionHeading } from './SectionHeading';
import { PlaceholderArt } from './PlaceholderArt';
import { mascots } from '../data/mascots';
import { colorHex } from '../lib/colors';

export function MascotCrew() {
  const { t, locale } = useLocale();
  const reducedMotion = usePrefersReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const active = mascots[activeIndex];

  const goTo = (index: number) => setActiveIndex((index + mascots.length) % mascots.length);

  return (
    <section id="crew" aria-labelledby="crew-heading" className="py-20 md:py-28 bg-offwhite overflow-hidden">
      <div className="max-w-content mx-auto px-6 md:px-10 flex flex-col gap-12">
        <SectionHeading id="crew-heading" eyebrow={t.crew.eyebrow} title={t.crew.title} subtitle={t.crew.subtitle} />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, x: reducedMotion ? 0 : 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: reducedMotion ? 0 : -24 }}
                transition={{ duration: 0.4, ease: [0.2, 0, 0, 1] }}
                className="rounded-[32px] border border-ink/10 bg-white p-6 sm:p-8 flex flex-col sm:flex-row gap-6 items-center"
              >
                <div className="w-32 h-32 sm:w-40 sm:h-40 shrink-0 rounded-[28%_72%_65%_35%/45%_45%_55%_55%] overflow-hidden">
                  <PlaceholderArt colorClass={active.colorClass} icon={active.icon} alt={`${active.name} — ${active.object[locale]}`} className="w-full h-full" />
                </div>
                <div className="flex flex-col gap-2 text-center sm:text-left">
                  <h3 className="font-display font-bold text-ink text-2xl">{active.name}</h3>
                  <span className="font-body text-xs font-semibold uppercase tracking-wide" style={{ color: colorHex(active.colorClass) }}>
                    {active.object[locale]}
                  </span>
                  <p className="font-body text-ink/70 leading-relaxed">{active.role[locale]}</p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="lg:col-span-6 flex flex-col gap-6">
            <div className="flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => goTo(activeIndex - 1)}
                aria-label={t.crew.prevLabel}
                className="p-2.5 rounded-full border border-ink/15 text-ink/60 hover:text-ink hover:border-ink/30 transition-colors duration-200 focus-visible:outline focus-visible:outline-teal"
              >
                <ChevronLeft size={20} />
              </button>

              <div className="flex items-end gap-3 sm:gap-4 overflow-x-auto px-2 py-3 snap-x snap-mandatory">
                {mascots.map((mascot, index) => {
                  const arcOffset = Math.sin((index / (mascots.length - 1)) * Math.PI) * -14;
                  return (
                    <button
                      key={mascot.id}
                      type="button"
                      onClick={() => setActiveIndex(index)}
                      aria-pressed={index === activeIndex}
                      aria-label={mascot.name}
                      style={{ transform: `translateY(${arcOffset}px)` }}
                      className={`snap-center shrink-0 w-14 h-14 sm:w-16 sm:h-16 rounded-2xl overflow-hidden transition-all duration-200 focus-visible:outline focus-visible:outline-teal ${
                        index === activeIndex ? 'ring-2 ring-teal scale-110' : 'opacity-60 hover:opacity-90'
                      }`}
                    >
                      <PlaceholderArt colorClass={mascot.colorClass} icon={mascot.icon} className="w-full h-full" />
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => goTo(activeIndex + 1)}
                aria-label={t.crew.nextLabel}
                className="p-2.5 rounded-full border border-ink/15 text-ink/60 hover:text-ink hover:border-ink/30 transition-colors duration-200 focus-visible:outline focus-visible:outline-teal"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

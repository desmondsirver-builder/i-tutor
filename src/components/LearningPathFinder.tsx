import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocale } from '../hooks/useLocale';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { Reveal } from './Reveal';
import { MagneticButton } from './MagneticButton';
import { PlaceholderArt } from './PlaceholderArt';
import { contact } from '../data/contact';
import { buildWhatsAppLink } from '../lib/whatsapp';
import { mascots } from '../data/mascots';

function ChipButton({
  label,
  selected,
  onClick,
}: {
  label: string;
  selected: boolean;
  onClick: () => void;
}) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      whileTap={{ scale: 0.98 }}
      className={`min-h-[44px] rounded-full px-5 py-2.5 font-body font-medium text-sm sm:text-base border-2 transition-colors duration-200 focus-visible:outline focus-visible:outline-amber ${
        selected
          ? 'bg-teal border-teal text-white'
          : 'bg-transparent border-offwhite/25 text-offwhite/85 hover:border-offwhite/50'
      }`}
    >
      {label}
    </motion.button>
  );
}

function OrbitGuide({ progress }: { progress: 0 | 1 | 2 }) {
  const reducedMotion = usePrefersReducedMotion();
  const lampy = mascots.find((m) => m.id === 'lampy')!;
  const percent = progress === 0 ? 6 : progress === 1 ? 50 : 94;

  return (
    <div className="relative w-full max-w-xs mx-auto lg:mx-0 aspect-[4/3]">
      <svg viewBox="0 0 200 140" className="absolute inset-0 w-full h-full" aria-hidden="true">
        <path
          d="M 16 110 Q 100 -10 184 30"
          fill="none"
          stroke="#FAFAF8"
          strokeOpacity="0.25"
          strokeWidth="3"
          strokeDasharray="2 10"
          strokeLinecap="round"
        />
        <circle cx="16" cy="110" r="6" fill={progress >= 1 ? '#009CA1' : '#FAFAF8'} fillOpacity={progress >= 1 ? 1 : 0.3} />
        <circle cx="184" cy="30" r="6" fill={progress >= 2 ? '#009CA1' : '#FAFAF8'} fillOpacity={progress >= 2 ? 1 : 0.3} />
      </svg>

      <motion.div
        className="absolute w-16 h-16 sm:w-20 sm:h-20 rounded-3xl overflow-hidden border-4 border-navy shadow-xl"
        style={{ top: `${86 - percent * 0.75}%`, left: `${percent}%`, translateX: '-50%', translateY: '-50%' }}
        animate={reducedMotion ? undefined : { y: [0, -4, 0] }}
        transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
      >
        <PlaceholderArt colorClass={lampy.colorClass} icon={lampy.icon} alt={lampy.name} className="w-full h-full" />
      </motion.div>
    </div>
  );
}

export function LearningPathFinder() {
  const { t, locale } = useLocale();
  const [level, setLevel] = useState<string | null>(null);
  const [focus, setFocus] = useState<string | null>(null);

  const selectedLevel = t.pathfinder.levels.find((l) => l.id === level);
  const selectedFocus = t.pathfinder.focuses.find((f) => f.id === focus);
  const showResult = Boolean(selectedLevel && selectedFocus);
  const progress: 0 | 1 | 2 = selectedFocus ? 2 : selectedLevel ? 1 : 0;

  const message =
    selectedLevel && selectedFocus
      ? locale === 'id'
        ? `Halo i-Tutor, saya tertarik dengan rencana belajar untuk jenjang ${selectedLevel.label}, dengan fokus ${selectedFocus.label}. Saya ingin mendiskusikan langkah selanjutnya.`
        : `Hello i-Tutor, I am interested in a learning plan for ${selectedLevel.label}, focused on ${selectedFocus.label}. I would like to discuss the best next step.`
      : '';
  const whatsappLink = buildWhatsAppLink(contact.whatsappNumber, message);

  return (
    <section id="pathfinder" className="relative py-20 md:py-28 bg-navy text-offwhite overflow-hidden" aria-labelledby="pathfinder-heading">
      <div className="max-w-content mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        <div className="lg:col-span-5 flex flex-col gap-8 lg:sticky lg:top-28 lg:self-start">
          <div className="flex flex-col gap-4">
            <Reveal>
              <span className="font-body text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-amber">
                {t.pathfinder.eyebrow}
              </span>
            </Reveal>
            <Reveal delay={0.08}>
              <h2
                id="pathfinder-heading"
                className="font-display font-extrabold leading-[1.05] tracking-tight"
                style={{ fontSize: 'clamp(2rem, 5vw, 3rem)' }}
              >
                {t.pathfinder.title}
              </h2>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="font-body text-offwhite/70 leading-relaxed" style={{ fontSize: 'clamp(1rem, 1.4vw, 1.15rem)' }}>
                {t.pathfinder.subtitle}
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.2}>
            <OrbitGuide progress={progress} />
          </Reveal>
        </div>

        <div className="lg:col-span-7 flex flex-col gap-10">
          <Reveal>
            <fieldset className="flex flex-col gap-3">
              <legend className="font-display font-semibold text-lg mb-1">{t.pathfinder.stepLevelLabel}</legend>
              <div className="flex flex-wrap gap-3">
                {t.pathfinder.levels.map((l) => (
                  <ChipButton key={l.id} label={l.label} selected={level === l.id} onClick={() => setLevel(l.id)} />
                ))}
              </div>
            </fieldset>
          </Reveal>

          <Reveal delay={0.08}>
            <fieldset className="flex flex-col gap-3">
              <legend className="font-display font-semibold text-lg mb-1">{t.pathfinder.stepFocusLabel}</legend>
              <div className="flex flex-wrap gap-3">
                {t.pathfinder.focuses.map((f) => (
                  <ChipButton key={f.id} label={f.label} selected={focus === f.id} onClick={() => setFocus(f.id)} />
                ))}
              </div>
            </fieldset>
          </Reveal>

          <div aria-live="polite" className="min-h-[1px]">
            <AnimatePresence mode="wait">
              {showResult && selectedLevel && selectedFocus ? (
                <motion.div
                  key={`${selectedLevel.id}-${selectedFocus.id}`}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.35, ease: [0.2, 0, 0, 1] }}
                  className="rounded-3xl bg-offwhite text-ink p-6 sm:p-8 flex flex-col gap-5"
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-display font-bold text-lg sm:text-xl">{t.pathfinder.resultTitle}</span>
                    <span className="rounded-full bg-teal/10 text-teal text-xs font-semibold uppercase tracking-wide px-3 py-1">
                      {selectedLevel.label}
                    </span>
                    <span className="rounded-full bg-amber/15 text-amber text-xs font-semibold uppercase tracking-wide px-3 py-1">
                      {selectedFocus.label}
                    </span>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <span className="font-body text-xs font-semibold uppercase tracking-wide text-ink/50">
                      {t.pathfinder.resultEmphasis}
                    </span>
                    <p className="font-body text-ink/80 leading-relaxed">{selectedFocus.emphasis}</p>
                  </div>

                  <p className="font-body text-ink/70 text-sm leading-relaxed">{t.pathfinder.resultSessionRhythm}</p>
                  <p className="font-body text-ink/50 text-xs leading-relaxed">{t.pathfinder.resultNote}</p>

                  <div className="flex flex-col gap-2 pt-1">
                    {whatsappLink ? (
                      <MagneticButton
                        as="a"
                        href={whatsappLink}
                        className="self-start min-h-[44px] rounded-full bg-navy text-offwhite font-semibold px-6 py-3 hover:bg-navy/90 transition-colors duration-200"
                      >
                        {t.pathfinder.resultCta}
                      </MagneticButton>
                    ) : (
                      <span className="self-start rounded-full border-2 border-ink/15 text-ink/50 font-medium px-6 py-3 text-sm">
                        {t.pathfinder.whatsappUnavailable}
                      </span>
                    )}
                    <span className="font-body text-ink/40 text-xs">{t.pathfinder.disclaimer}</span>
                  </div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

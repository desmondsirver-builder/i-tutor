import { motion } from 'framer-motion';
import { useLocale } from '../hooks/useLocale';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { StaggerGroup, staggerItem } from './Reveal';
import { MagneticButton } from './MagneticButton';
import { PlaceholderArt } from './PlaceholderArt';
import { mascots } from '../data/mascots';
import { contact } from '../data/contact';
import { buildWhatsAppLink } from '../lib/whatsapp';
import { ChevronDown } from 'lucide-react';

const AMBIENT_SHAPES = [
  { color: '#3C4664', size: 340, top: '5%', left: '-6%', duration: 18 },
  { color: '#009CA1', size: 260, top: '55%', left: '78%', duration: 22 },
  { color: '#F0A93A', size: 200, top: '75%', left: '8%', duration: 16 },
];

export function HeroSection() {
  const { t } = useLocale();
  const reducedMotion = usePrefersReducedMotion();

  const booky = mascots.find((m) => m.id === 'booky')!;
  const quizzy = mascots.find((m) => m.id === 'quizzy')!;
  const whatsappLink = buildWhatsAppLink(contact.whatsappNumber, t.hero.headline);

  const handlePrimaryCta = () => {
    document.getElementById('pathfinder')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSecondaryCta = () => {
    if (whatsappLink) {
      window.open(whatsappLink, '_blank', 'noopener,noreferrer');
    } else {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-[100svh] md:min-h-[92vh] flex items-center overflow-hidden pt-20 md:pt-16"
      aria-label="Hero"
    >
      {!reducedMotion &&
        AMBIENT_SHAPES.map((shape, index) => (
          <div
            key={index}
            aria-hidden="true"
            className="absolute rounded-full blur-3xl opacity-20 pointer-events-none animate-drift"
            style={{
              width: shape.size,
              height: shape.size,
              top: shape.top,
              left: shape.left,
              background: shape.color,
              animationDuration: `${shape.duration}s`,
            }}
          />
        ))}

      <div className="relative max-w-content mx-auto w-full px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
        <StaggerGroup className="lg:col-span-5 flex flex-col gap-6" stagger={0.08}>
          <motion.span
            variants={staggerItem}
            className="font-body text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-teal"
          >
            {t.hero.eyebrow}
          </motion.span>
          <motion.h1
            variants={staggerItem}
            className="font-display font-extrabold text-ink leading-[1.05] tracking-tight"
            style={{ fontSize: 'clamp(2.25rem, 6vw, 4.5rem)' }}
          >
            {t.hero.headline}
          </motion.h1>
          <motion.p variants={staggerItem} className="font-body text-ink/70 leading-relaxed" style={{ fontSize: 'clamp(1rem, 1.6vw, 1.375rem)' }}>
            {t.hero.body}
          </motion.p>
          <motion.div variants={staggerItem} className="flex flex-wrap gap-4 pt-2">
            <MagneticButton
              onClick={handlePrimaryCta}
              className="min-h-[44px] rounded-full bg-navy text-offwhite font-semibold px-7 py-3.5 hover:bg-navy/90 transition-colors duration-200"
            >
              {t.hero.ctaPrimary}
            </MagneticButton>
            <MagneticButton
              onClick={handleSecondaryCta}
              className="min-h-[44px] rounded-full border-2 border-teal text-teal font-semibold px-7 py-3.5 hover:bg-teal/10 transition-colors duration-200"
            >
              {t.hero.ctaSecondary}
            </MagneticButton>
          </motion.div>
        </StaggerGroup>

        <motion.div
          className="lg:col-span-7 relative flex items-center justify-center"
          initial={{ opacity: 0, clipPath: 'circle(0% at 50% 50%)' }}
          animate={{ opacity: 1, clipPath: 'circle(75% at 50% 50%)' }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.2, 0, 0, 1] }}
        >
          <div className="relative w-full max-w-[420px] aspect-square">
            <PlaceholderArt
              colorClass="teal"
              icon="Sparkles"
              alt="Warm illustrated classroom scene"
              className="w-full h-full rounded-[48%_52%_54%_46%/48%_46%_54%_52%]"
            />

            <motion.div
              className="absolute -left-4 sm:-left-8 bottom-6 w-20 h-20 sm:w-24 sm:h-24 rounded-3xl shadow-lg overflow-hidden border-4 border-offwhite"
              animate={reducedMotion ? undefined : { y: [0, -8, 0], rotate: [0, -1, 1, 0] }}
              transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}
            >
              <PlaceholderArt colorClass={booky.colorClass} icon={booky.icon} alt={booky.name} className="w-full h-full" />
            </motion.div>

            <motion.div
              className="absolute -right-2 sm:-right-6 top-8 w-16 h-16 sm:w-20 sm:h-20 rounded-3xl shadow-lg overflow-hidden border-4 border-offwhite"
              animate={reducedMotion ? undefined : { y: [0, 8, 0], rotate: [0, 2, -2, 0] }}
              transition={{ repeat: Infinity, duration: 7, ease: 'easeInOut', delay: 0.8 }}
            >
              <PlaceholderArt colorClass={quizzy.colorClass} icon={quizzy.icon} alt={quizzy.name} className="w-full h-full" />
            </motion.div>
          </div>
        </motion.div>
      </div>

      <motion.button
        type="button"
        onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
        className="hidden md:flex absolute bottom-8 left-1/2 -translate-x-1/2 flex-col items-center gap-1 text-ink/50 text-xs uppercase tracking-widest focus-visible:outline focus-visible:outline-teal rounded-lg px-2 py-1"
        animate={reducedMotion ? undefined : { y: [0, 6, 0] }}
        transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
      >
        {t.hero.scrollCue}
        <ChevronDown size={18} />
      </motion.button>
    </section>
  );
}

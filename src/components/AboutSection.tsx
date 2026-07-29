import { Check, Clock } from 'lucide-react';
import { useLocale } from '../hooks/useLocale';
import { Reveal } from './Reveal';
import { PlaceholderArt } from './PlaceholderArt';

export function AboutSection() {
  const { t, locale } = useLocale();

  return (
    <section id="about" aria-labelledby="about-heading" className="py-20 md:py-28 bg-offwhite">
      <div className="max-w-content mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
        <div className="lg:col-span-6 flex flex-col gap-6 lg:sticky lg:top-28">
          <Reveal>
            <span className="font-body text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-teal">
              {t.about.eyebrow}
            </span>
          </Reveal>
          <Reveal delay={0.08}>
            <h2
              id="about-heading"
              className="font-display font-extrabold text-ink leading-[1.1] tracking-tight"
              style={{ fontSize: 'clamp(1.875rem, 4.5vw, 2.75rem)' }}
            >
              {t.about.title}
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="font-body text-ink/70 leading-relaxed" style={{ fontSize: 'clamp(1rem, 1.4vw, 1.15rem)' }}>
              {t.about.body}
            </p>
          </Reveal>
          <Reveal delay={0.22}>
            <PlaceholderArt
              colorClass="mascot-green"
              icon="Users"
              alt={locale === 'id' ? 'Ilustrasi sesi belajar bersama orang tua dan anak' : 'Illustration of a parent-and-child learning moment'}
              className="w-full aspect-[4/3] rounded-[32px]"
            />
          </Reveal>
        </div>

        <div className="lg:col-span-6 flex flex-col gap-5 lg:pt-24">
          <Reveal>
            <h3 className="font-display font-semibold text-ink text-lg sm:text-xl">{t.about.proofTitle}</h3>
          </Reveal>
          <ul className="flex flex-col gap-4">
            {t.about.proof.map((item, index) => (
              <Reveal key={item.text} delay={0.08 * index} as="li">
                <div className="flex items-start gap-3 rounded-2xl border border-ink/10 bg-white px-5 py-4">
                  {item.confirmed ? (
                    <Check size={20} className="text-teal shrink-0 mt-0.5" aria-hidden="true" />
                  ) : (
                    <Clock size={20} className="text-amber shrink-0 mt-0.5" aria-hidden="true" />
                  )}
                  <div className="flex flex-col gap-0.5">
                    <span className="font-body text-ink text-sm sm:text-base">{item.text}</span>
                    {!item.confirmed ? (
                      <span className="font-body text-ink/40 text-xs uppercase tracking-wide">
                        {locale === 'id' ? 'Menunggu konfirmasi klien' : 'Pending client confirmation'}
                      </span>
                    ) : null}
                  </div>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

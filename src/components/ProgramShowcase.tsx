import { ArrowRight } from 'lucide-react';
import { useLocale } from '../hooks/useLocale';
import { SectionHeading } from './SectionHeading';
import { Reveal } from './Reveal';
import { PlaceholderArt } from './PlaceholderArt';
import { MagneticButton } from './MagneticButton';
import { programs } from '../data/programs';
import { contact } from '../data/contact';
import { buildWhatsAppLink } from '../lib/whatsapp';
import { colorHex } from '../lib/colors';

export function ProgramShowcase() {
  const { t, locale } = useLocale();
  const featured = programs.find((p) => p.featured) ?? programs[0];
  const rest = programs.filter((p) => p.id !== featured.id);

  const messageFor = (title: string) =>
    locale === 'id'
      ? `Halo i-Tutor, saya ingin mendiskusikan program ${title}.`
      : `Hello i-Tutor, I'd like to discuss the ${title} program.`;

  return (
    <section id="programs" aria-labelledby="programs-heading" className="py-20 md:py-28 bg-offwhite">
      <div className="max-w-content mx-auto px-6 md:px-10 flex flex-col gap-12">
        <SectionHeading id="programs-heading" eyebrow={t.programs.eyebrow} title={t.programs.title} subtitle={t.programs.subtitle} />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <Reveal as="div" className="lg:col-span-7">
            <article className="h-full rounded-[32px] border border-ink/10 bg-white overflow-hidden flex flex-col md:flex-row">
              <PlaceholderArt
                colorClass={featured.colorClass}
                icon="BookOpen"
                alt={featured.title[locale]}
                className="w-full md:w-2/5 aspect-[4/3] md:aspect-auto"
              />
              <div className="flex flex-col gap-4 p-6 sm:p-8 flex-1">
                <span className="self-start rounded-full bg-navy/5 text-navy text-xs font-semibold uppercase tracking-wide px-3 py-1">
                  {featured.level[locale]}
                </span>
                <h3 className="font-display font-bold text-ink text-2xl sm:text-3xl leading-tight">{featured.title[locale]}</h3>
                <p className="font-body text-ink/70 leading-relaxed">{featured.description[locale]}</p>
                <div className="flex flex-wrap gap-2 pt-1">
                  {featured.subjects[locale].map((subject) => (
                    <span key={subject} className="rounded-full bg-offwhite border border-ink/10 text-ink/60 text-xs font-medium px-3 py-1">
                      {subject}
                    </span>
                  ))}
                </div>
                <MagneticButton
                  as="a"
                  href={buildWhatsAppLink(contact.whatsappNumber, messageFor(featured.title[locale])) ?? '#contact'}
                  className="self-start mt-2 inline-flex items-center gap-2 rounded-full bg-navy text-offwhite font-semibold px-6 py-3 min-h-[44px] hover:bg-navy/90 transition-colors duration-200"
                >
                  {t.programs.discussCta}
                  <ArrowRight size={16} />
                </MagneticButton>
              </div>
            </article>
          </Reveal>

          <div className="lg:col-span-5 flex flex-col gap-4">
            {rest.map((program, index) => (
              <Reveal key={program.id} delay={0.08 * (index + 1)}>
                <article className="rounded-2xl border border-ink/10 bg-white p-5 sm:p-6 flex flex-col gap-3">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="font-display font-semibold text-ink text-lg">{program.title[locale]}</h3>
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{ background: colorHex(program.colorClass) }}
                      aria-hidden="true"
                    />
                  </div>
                  <span className="font-body text-ink/50 text-xs uppercase tracking-wide">{program.level[locale]}</span>
                  <p className="font-body text-ink/70 text-sm leading-relaxed">{program.description[locale]}</p>
                  <a
                    href={buildWhatsAppLink(contact.whatsappNumber, messageFor(program.title[locale])) ?? '#contact'}
                    className="self-start inline-flex items-center gap-1.5 text-teal font-semibold text-sm hover:underline focus-visible:outline focus-visible:outline-teal rounded"
                  >
                    {t.programs.discussCta}
                    <ArrowRight size={14} />
                  </a>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

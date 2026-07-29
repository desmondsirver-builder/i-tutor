import { useLocale } from '../hooks/useLocale';
import { SectionHeading } from './SectionHeading';
import { Reveal } from './Reveal';
import { testimonials } from '../data/testimonials';
import { showDraftContent } from '../data/config';

export function TestimonialsSection() {
  const { t, locale } = useLocale();

  if (testimonials.length === 0 && !showDraftContent) {
    return null;
  }

  return (
    <section id="testimonials" aria-labelledby="testimonials-heading" className="py-20 md:py-28 bg-offwhite">
      <div className="max-w-content mx-auto px-6 md:px-10 flex flex-col gap-10">
        <SectionHeading id="testimonials-heading" eyebrow={t.testimonials.eyebrow} title={t.testimonials.title} align="center" />

        {testimonials.length === 0 ? (
          <Reveal className="mx-auto max-w-md text-center">
            <div className="rounded-3xl border border-dashed border-ink/20 px-8 py-10 flex flex-col gap-2">
              <span className="font-body text-ink/40 text-xs font-semibold uppercase tracking-wide">
                {locale === 'id' ? 'Placeholder internal — belum untuk produksi' : 'Internal placeholder — not for production'}
              </span>
              <p className="font-body text-ink/60 leading-relaxed">
                {locale === 'id'
                  ? 'Belum ada testimoni terverifikasi. Bagian ini akan tersembunyi otomatis di produksi hingga kutipan asli tersedia.'
                  : 'No verified testimonials yet. This section stays hidden in production until real quotes are supplied.'}
              </p>
            </div>
          </Reveal>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <Reveal key={testimonial.id} delay={0.08 * index}>
                <blockquote className="rounded-3xl border border-ink/10 bg-white p-6 flex flex-col gap-3">
                  <p className="font-body text-ink/80 leading-relaxed">&ldquo;{testimonial.quote[locale]}&rdquo;</p>
                  <cite className="font-body text-ink/50 text-sm not-italic">{testimonial.name}</cite>
                </blockquote>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

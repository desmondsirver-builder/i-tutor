import { useLocale } from '../hooks/useLocale';
import { Reveal } from './Reveal';

export function TrustStrip() {
  const { t } = useLocale();

  return (
    <section aria-label={t.trust.items.map((i) => i.title).join(', ')} className="border-y border-ink/10 bg-offwhite">
      <div className="max-w-content mx-auto px-6 md:px-10 py-10 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-10">
        {t.trust.items.map((item, index) => (
          <Reveal key={item.title} delay={index * 0.08}>
            <div className="group flex flex-col gap-1.5 p-2 rounded-2xl transition-colors duration-200 hover:bg-navy/5">
              <h3 className="font-display font-semibold text-ink text-base sm:text-lg">{item.title}</h3>
              <p className="font-body text-ink/60 text-sm leading-relaxed">{item.body}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

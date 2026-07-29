import { useState } from 'react';
import { ChevronDown, Check } from 'lucide-react';
import { useLocale } from '../hooks/useLocale';
import { SectionHeading } from './SectionHeading';
import { Reveal } from './Reveal';
import { packages } from '../data/packages';

export function PricingSection() {
  const { t, locale } = useLocale();
  const [openId, setOpenId] = useState<string>(packages.find((p) => p.recommended)?.id ?? packages[0]?.id ?? '');

  return (
    <section id="pricing" aria-labelledby="pricing-heading" className="py-20 md:py-28 bg-offwhite">
      <div className="max-w-content mx-auto px-6 md:px-10 flex flex-col gap-12">
        <SectionHeading id="pricing-heading" eyebrow={t.pricing.eyebrow} title={t.pricing.title} subtitle={t.pricing.subtitle} />

        <Reveal>
          <div className="rounded-[28px] border border-ink/10 bg-white divide-y divide-ink/10 max-w-3xl mx-auto w-full">
            {packages.map((pkg) => {
              const isOpen = openId === pkg.id;
              return (
                <div key={pkg.id}>
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? '' : pkg.id)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 px-6 sm:px-8 py-5 min-h-[44px] text-left focus-visible:outline focus-visible:outline-teal"
                  >
                    <span className="flex items-center gap-3">
                      <span className="font-display font-semibold text-ink text-lg">{pkg.name[locale]}</span>
                      {pkg.recommended ? (
                        <span className="rounded-full bg-amber/15 text-amber text-xs font-semibold uppercase tracking-wide px-3 py-1">
                          {t.pricing.recommended}
                        </span>
                      ) : null}
                    </span>
                    <span className="flex items-center gap-3">
                      <span className="font-body text-ink/50 text-sm hidden sm:inline">{pkg.cadence[locale]}</span>
                      <ChevronDown size={20} className={`text-ink/40 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
                    </span>
                  </button>

                  {isOpen ? (
                    <div className="px-6 sm:px-8 pb-6 flex flex-col gap-4">
                      <p className="font-body text-ink/60 text-sm">{pkg.learner[locale]}</p>
                      <ul className="flex flex-col gap-2">
                        {pkg.features[locale].map((feature) => (
                          <li key={feature} className="flex items-center gap-2 font-body text-ink/75 text-sm">
                            <Check size={16} className="text-teal shrink-0" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                      <span className="font-display font-semibold text-ink">
                        {pkg.price ?? t.pricing.contactForPricing}
                      </span>
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

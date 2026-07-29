import { useState } from 'react';
import { useLocale } from '../hooks/useLocale';
import { SectionHeading } from './SectionHeading';
import { Reveal } from './Reveal';
import { PlaceholderArt } from './PlaceholderArt';
import { AccessibleLightbox } from './AccessibleLightbox';
import { gallery, type GalleryAspect } from '../data/gallery';

const SPAN: Record<GalleryAspect, string> = {
  square: 'row-span-2',
  portrait: 'row-span-3',
  landscape: 'col-span-2 row-span-2',
  wide: 'col-span-2 row-span-1',
};

export function GallerySection() {
  const { t, locale } = useLocale();
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <section id="gallery" aria-labelledby="gallery-heading" className="py-20 md:py-28 bg-offwhite">
      <div className="max-w-content mx-auto px-6 md:px-10 flex flex-col gap-12">
        <SectionHeading id="gallery-heading" eyebrow={t.gallery.eyebrow} title={t.gallery.title} subtitle={t.gallery.subtitle} />

        <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[130px] sm:auto-rows-[150px] gap-3 sm:gap-4">
          {gallery.map((item, index) => (
            <Reveal key={item.id} delay={0.05 * index} className={SPAN[item.aspect]}>
              <button
                type="button"
                onClick={() => setActiveIndex(index)}
                className="group relative w-full h-full rounded-2xl overflow-hidden focus-visible:outline focus-visible:outline-teal"
              >
                <PlaceholderArt colorClass={item.colorClass} icon={item.icon} alt={item.caption[locale]} className="w-full h-full" />
                <div className="absolute inset-x-0 bottom-0 p-3 translate-y-full group-hover:translate-y-0 group-focus-visible:translate-y-0 transition-transform duration-200 bg-gradient-to-t from-ink/80 to-transparent">
                  <span className="block text-offwhite text-xs font-semibold uppercase tracking-wide">{item.category[locale]}</span>
                  <span className="block text-offwhite text-sm">{item.caption[locale]}</span>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      <AccessibleLightbox
        items={gallery}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onNavigate={setActiveIndex}
        locale={locale}
        closeLabel={t.gallery.closeLabel}
      />
    </section>
  );
}

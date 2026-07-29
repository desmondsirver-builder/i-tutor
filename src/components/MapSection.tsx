import { MapPin } from 'lucide-react';
import { contact } from '../data/contact';
import { useLocale } from '../hooks/useLocale';

export function MapSection() {
  const { t } = useLocale();

  if (contact.mapEmbedUrl) {
    return (
      <div className="rounded-3xl overflow-hidden border border-ink/10 aspect-[4/3]">
        <iframe
          title="i-Tutor location"
          src={contact.mapEmbedUrl}
          className="w-full h-full"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    );
  }

  return (
    <div className="rounded-3xl border border-dashed border-ink/20 aspect-[4/3] flex flex-col items-center justify-center gap-3 text-center px-6">
      <MapPin size={28} className="text-ink/30" />
      <p className="font-body text-ink/50 text-sm">{t.contact.mapPending}</p>
    </div>
  );
}

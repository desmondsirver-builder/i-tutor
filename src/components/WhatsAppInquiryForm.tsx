import { useState, type FormEvent } from 'react';
import { Send, Mail, MapPin as MapPinIcon } from 'lucide-react';
import { useLocale } from '../hooks/useLocale';
import { SectionHeading } from './SectionHeading';
import { Reveal } from './Reveal';
import { MagneticButton } from './MagneticButton';
import { MapSection } from './MapSection';
import { contact } from '../data/contact';
import { buildWhatsAppLink } from '../lib/whatsapp';

export function WhatsAppInquiryForm() {
  const { t, locale } = useLocale();
  const [name, setName] = useState('');
  const [level, setLevel] = useState(t.pathfinder.levels[0]?.id ?? '');
  const [interest, setInterest] = useState(t.pathfinder.focuses[0]?.id ?? '');
  const [message, setMessage] = useState('');
  const [notice, setNotice] = useState<string | null>(null);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const levelLabel = t.pathfinder.levels.find((l) => l.id === level)?.label ?? level;
    const interestLabel = t.pathfinder.focuses.find((f) => f.id === interest)?.label ?? interest;

    const text =
      locale === 'id'
        ? `Halo i-Tutor, saya ${name || '(nama orang tua)'}. Saya tertarik untuk jenjang ${levelLabel}, fokus ${interestLabel}.${
            message ? ` Catatan: ${message}` : ''
          }`
        : `Hello i-Tutor, my name is ${name || '(parent name)'}. I'm interested for ${levelLabel}, focused on ${interestLabel}.${
            message ? ` Note: ${message}` : ''
          }`;

    const link = buildWhatsAppLink(contact.whatsappNumber, text);
    if (!link) {
      setNotice(t.contact.whatsappPending);
      return;
    }
    setNotice(null);
    window.open(link, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="contact" aria-labelledby="contact-heading" className="py-20 md:py-28 bg-offwhite">
      <div className="max-w-content mx-auto px-6 md:px-10 flex flex-col gap-12">
        <SectionHeading id="contact-heading" eyebrow={t.contact.eyebrow} title={t.contact.title} subtitle={t.contact.subtitle} />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <Reveal as="div" className="lg:col-span-6 flex flex-col gap-5">
            <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="parent-name" className="font-body text-sm font-medium text-ink/70">
                  {t.contact.formLabels.name}
                </label>
                <input
                  id="parent-name"
                  type="text"
                  required
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  className="min-h-[44px] rounded-xl border border-ink/15 px-4 py-2.5 font-body text-ink focus-visible:outline focus-visible:outline-teal"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="student-level" className="font-body text-sm font-medium text-ink/70">
                  {t.contact.formLabels.level}
                </label>
                <select
                  id="student-level"
                  value={level}
                  onChange={(event) => setLevel(event.target.value)}
                  className="min-h-[44px] rounded-xl border border-ink/15 px-4 py-2.5 font-body text-ink focus-visible:outline focus-visible:outline-teal"
                >
                  {t.pathfinder.levels.map((l) => (
                    <option key={l.id} value={l.id}>
                      {l.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="area-interest" className="font-body text-sm font-medium text-ink/70">
                  {t.contact.formLabels.interest}
                </label>
                <select
                  id="area-interest"
                  value={interest}
                  onChange={(event) => setInterest(event.target.value)}
                  className="min-h-[44px] rounded-xl border border-ink/15 px-4 py-2.5 font-body text-ink focus-visible:outline focus-visible:outline-teal"
                >
                  {t.pathfinder.focuses.map((f) => (
                    <option key={f.id} value={f.id}>
                      {f.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="message" className="font-body text-sm font-medium text-ink/70">
                  {t.contact.formLabels.message}
                </label>
                <textarea
                  id="message"
                  rows={3}
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  className="rounded-xl border border-ink/15 px-4 py-2.5 font-body text-ink focus-visible:outline focus-visible:outline-teal"
                />
              </div>

              {notice ? (
                <p role="alert" className="font-body text-sm text-amber bg-amber/10 rounded-xl px-4 py-3">
                  {notice}
                </p>
              ) : null}

              <MagneticButton
                type="submit"
                className="self-start min-h-[44px] inline-flex items-center gap-2 rounded-full bg-teal text-white font-semibold px-7 py-3.5 hover:bg-teal/90 transition-colors duration-200"
              >
                {t.contact.formLabels.submit}
                <Send size={16} />
              </MagneticButton>
            </form>
          </Reveal>

          <div className="lg:col-span-6 flex flex-col gap-6">
            <MapSection />
            <div className="flex flex-col gap-2">
              {contact.email ? (
                <a href={`mailto:${contact.email}`} className="inline-flex items-center gap-2 font-body text-ink/70 hover:text-teal transition-colors duration-200">
                  <Mail size={16} /> {contact.email}
                </a>
              ) : null}
              {contact.address ? (
                <span className="inline-flex items-center gap-2 font-body text-ink/70">
                  <MapPinIcon size={16} /> {contact.address}
                </span>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

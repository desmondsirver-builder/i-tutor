import { useLocale } from '../hooks/useLocale';
import { SectionHeading } from './SectionHeading';
import { Reveal } from './Reveal';
import { PlaceholderArt } from './PlaceholderArt';
import { team } from '../data/team';

const CARD_COLORS = ['mascot-green', 'mascot-blue', 'mascot-coral'];

export function TeamSection() {
  const { t, locale } = useLocale();
  const verified = team.filter((member) => member.status === 'verified');
  const visible = verified.length > 0 ? verified : team;

  return (
    <section id="team" aria-labelledby="team-heading" className="py-20 md:py-28 bg-offwhite">
      <div className="max-w-content mx-auto px-6 md:px-10 flex flex-col gap-12">
        <SectionHeading id="team-heading" eyebrow={t.team.eyebrow} title={t.team.title} subtitle={t.team.subtitle} />

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {visible.map((member, index) => (
            <Reveal key={member.id} delay={0.08 * index}>
              <article className="group relative rounded-[28px] overflow-hidden border border-ink/10 bg-white">
                <PlaceholderArt colorClass={CARD_COLORS[index % CARD_COLORS.length]} icon="Users" alt={member.name} className="w-full aspect-[3/4]" />
                <div className="p-5 flex flex-col gap-1">
                  <h3 className="font-display font-semibold text-ink text-lg">{member.name}</h3>
                  <span className="font-body text-teal text-xs font-semibold uppercase tracking-wide">{member.subject[locale]}</span>
                  <p className="font-body text-ink/50 text-sm leading-relaxed">
                    {member.status === 'verified' ? member.bio[locale] : t.team.pendingNote}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

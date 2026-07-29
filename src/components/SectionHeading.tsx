import type { ReactNode } from 'react';
import { Reveal } from './Reveal';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle?: ReactNode;
  align?: 'left' | 'center';
  tone?: 'ink' | 'reversed';
  id?: string;
}

export function SectionHeading({ eyebrow, title, subtitle, align = 'left', tone = 'ink', id }: SectionHeadingProps) {
  const alignClass = align === 'center' ? 'items-center text-center mx-auto' : 'items-start text-left';
  const eyebrowColor = tone === 'reversed' ? 'text-teal' : 'text-teal';
  const titleColor = tone === 'reversed' ? 'text-offwhite' : 'text-ink';
  const subtitleColor = tone === 'reversed' ? 'text-offwhite/70' : 'text-ink/60';

  return (
    <div className={`flex flex-col gap-4 max-w-2xl ${alignClass}`}>
      <Reveal>
        <span className={`font-body text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] ${eyebrowColor}`}>
          {eyebrow}
        </span>
      </Reveal>
      <Reveal delay={0.08}>
        <h2
          id={id}
          className={`font-display font-extrabold leading-[1.05] tracking-tight ${titleColor}`}
          style={{ fontSize: 'clamp(2rem, 5vw, 3rem)' }}
        >
          {title}
        </h2>
      </Reveal>
      {subtitle ? (
        <Reveal delay={0.16}>
          <p className={`font-body text-base sm:text-lg leading-relaxed ${subtitleColor}`}>{subtitle}</p>
        </Reveal>
      ) : null}
    </div>
  );
}

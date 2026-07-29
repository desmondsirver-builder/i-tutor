import { useLocale } from '../hooks/useLocale';

interface LanguageToggleProps {
  tone?: 'ink' | 'reversed';
}

export function LanguageToggle({ tone = 'ink' }: LanguageToggleProps) {
  const { locale, setLocale } = useLocale();
  const base = tone === 'reversed' ? 'border-offwhite/30 text-offwhite/80' : 'border-ink/20 text-ink/70';

  return (
    <div className={`inline-flex items-center rounded-full border ${base} text-xs font-semibold`} role="group" aria-label="Language">
      {(['id', 'en'] as const).map((code) => (
        <button
          key={code}
          type="button"
          onClick={() => setLocale(code)}
          aria-pressed={locale === code}
          className={`px-3 py-1.5 rounded-full uppercase tracking-wide transition-colors duration-200 ${
            locale === code
              ? 'bg-teal text-white'
              : 'hover:text-teal'
          }`}
        >
          {code}
        </button>
      ))}
    </div>
  );
}

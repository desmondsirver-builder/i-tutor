import { AtSign, Link2 } from 'lucide-react';
import { useLocale } from '../hooks/useLocale';
import { LogoLockup } from './LogoLockup';
import { LanguageToggle } from './LanguageToggle';
import { contact } from '../data/contact';

export function SiteFooter() {
  const { t } = useLocale();
  const year = new Date().getFullYear();

  const navItems = [
    { id: 'about', label: t.nav.about },
    { id: 'programs', label: t.nav.programs },
    { id: 'crew', label: t.nav.crew },
    { id: 'gallery', label: t.nav.gallery },
    { id: 'contact', label: t.nav.contact },
  ];

  const hasSocials = contact.socials.instagram || contact.socials.facebook;

  return (
    <footer className="bg-navy text-offwhite">
      <div className="max-w-content mx-auto px-6 md:px-10 py-14 flex flex-col gap-10">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-8">
          <div className="flex flex-col gap-3 max-w-sm">
            <LogoLockup variant="white" />
            <p className="font-body text-offwhite/60 text-sm leading-relaxed">{t.footer.tagline}</p>
          </div>

          <nav className="flex flex-wrap gap-x-6 gap-y-3" aria-label="Footer">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
                className="font-body text-sm text-offwhite/70 hover:text-offwhite transition-colors duration-200 focus-visible:outline focus-visible:outline-teal rounded"
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex flex-col gap-4 items-start md:items-end">
            <LanguageToggle tone="reversed" />
            {hasSocials ? (
              <div className="flex items-center gap-3">
                {contact.socials.instagram ? (
                  <a href={contact.socials.instagram} className="text-offwhite/70 hover:text-offwhite transition-colors duration-200" aria-label="Instagram">
                    <AtSign size={18} />
                  </a>
                ) : null}
                {contact.socials.facebook ? (
                  <a href={contact.socials.facebook} className="text-offwhite/70 hover:text-offwhite transition-colors duration-200" aria-label="Facebook">
                    <Link2 size={18} />
                  </a>
                ) : null}
              </div>
            ) : null}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-t border-offwhite/10 pt-6">
          <span className="font-body text-offwhite/40 text-xs">
            © {year} i-Tutor. {t.footer.rights}.
          </span>
          <a href="/privacy" className="font-body text-offwhite/40 text-xs hover:text-offwhite/70 transition-colors duration-200">
            {t.footer.legal}
          </a>
        </div>
      </div>
    </footer>
  );
}

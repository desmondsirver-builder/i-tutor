import { useEffect, useState } from 'react';
import { Menu } from 'lucide-react';
import { motion } from 'framer-motion';
import { LogoLockup } from './LogoLockup';
import { LanguageToggle } from './LanguageToggle';
import { MobileMenu } from './MobileMenu';
import { useLocale } from '../hooks/useLocale';
import { useActiveSection } from '../hooks/useActiveSection';
import { contact } from '../data/contact';
import { buildWhatsAppLink } from '../lib/whatsapp';

const SECTION_IDS = ['hero', 'about', 'pathfinder', 'programs', 'crew', 'gallery', 'contact'];

export function SiteHeader() {
  const { t } = useLocale();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const activeSection = useActiveSection(SECTION_IDS);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 48);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'about', label: t.nav.about },
    { id: 'pathfinder', label: t.nav.approach },
    { id: 'programs', label: t.nav.programs },
    { id: 'crew', label: t.nav.crew },
    { id: 'gallery', label: t.nav.gallery },
    { id: 'contact', label: t.nav.contact },
  ];

  const whatsappLink = buildWhatsAppLink(contact.whatsappNumber, `Hello i-Tutor, ${t.nav.cta}`);

  const handleNavClick = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleCta = () => {
    if (whatsappLink) {
      window.open(whatsappLink, '_blank', 'noopener,noreferrer');
    } else {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.2, 0, 0, 1] }}
        className={`fixed top-0 inset-x-0 z-40 transition-colors duration-300 ${
          scrolled ? 'bg-offwhite/90 backdrop-blur-sm border-b border-ink/10' : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-content mx-auto flex items-center justify-between px-6 md:px-10 h-16 md:h-20">
          <a href="#hero" className="focus-visible:outline focus-visible:outline-teal rounded-full" aria-label="i-Tutor home">
            <LogoLockup />
          </a>

          <nav className="hidden md:flex items-center gap-1" aria-label="Primary">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className="relative px-3.5 py-2 text-sm font-medium text-ink/80 hover:text-ink transition-colors duration-200 focus-visible:outline focus-visible:outline-teal rounded-lg"
              >
                {item.label}
                {activeSection === item.id ? (
                  <motion.span
                    layoutId="nav-active-indicator"
                    className="absolute left-3.5 right-3.5 -bottom-0.5 h-0.5 rounded-full bg-teal"
                  />
                ) : null}
              </button>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <LanguageToggle />
            <button
              type="button"
              onClick={handleCta}
              className="rounded-full bg-teal text-white text-sm font-semibold px-5 py-2.5 hover:bg-teal/90 transition-colors duration-200 focus-visible:outline focus-visible:outline-navy"
            >
              {t.nav.cta}
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            className="md:hidden p-2.5 -mr-2.5 text-ink rounded-full focus-visible:outline focus-visible:outline-teal"
            aria-label="Open menu"
            aria-haspopup="dialog"
          >
            <Menu size={26} />
          </button>
        </div>
      </motion.header>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} items={navItems} ctaLabel={t.nav.cta} onCtaClick={handleCta} />
    </>
  );
}

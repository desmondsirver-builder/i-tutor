import { LocaleProvider, useLocale } from './hooks/useLocale';
import { SiteHeader } from './components/SiteHeader';
import { HeroSection } from './components/HeroSection';
import { TrustStrip } from './components/TrustStrip';
import { AboutSection } from './components/AboutSection';
import { LearningPathFinder } from './components/LearningPathFinder';
import { ProgramShowcase } from './components/ProgramShowcase';
import { MascotCrew } from './components/MascotCrew';
import { GallerySection } from './components/GallerySection';
import { TeamSection } from './components/TeamSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { PricingSection } from './components/PricingSection';
import { WhatsAppInquiryForm } from './components/WhatsAppInquiryForm';
import { SiteFooter } from './components/SiteFooter';

function SkipLink() {
  const { t } = useLocale();
  return (
    <a href="#main-content" className="skip-link">
      {t.nav.skipToContent}
    </a>
  );
}

function AppShell() {
  return (
    <div className="bg-offwhite">
      <SkipLink />
      <SiteHeader />
      <main id="main-content">
        <HeroSection />
        <TrustStrip />
        <AboutSection />
        <LearningPathFinder />
        <ProgramShowcase />
        <MascotCrew />
        <GallerySection />
        <TeamSection />
        <TestimonialsSection />
        <PricingSection />
        <WhatsAppInquiryForm />
      </main>
      <SiteFooter />
    </div>
  );
}

function App() {
  return (
    <LocaleProvider>
      <AppShell />
    </LocaleProvider>
  );
}

export default App;

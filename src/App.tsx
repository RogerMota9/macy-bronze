import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { useLenis } from './hooks/useLenis';
import { CustomCursor, OpeningCurtain } from './components/CinemaEffects';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { MarqueeBand } from './components/MarqueeBand';
import { ServicesSection } from './components/ServicesSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { AboutSection } from './components/AboutSection';
import { FaqSection } from './components/FaqSection';
import { ContactSection } from './components/ContactSection';
import { FinalCtaSection } from './components/FinalCtaSection';
import { Footer } from './components/Footer';
import { FloatingActions } from './components/FloatingActions';
import { SERVICES } from './data/studioData';

export default function App() {
  useLenis();
  const [selectedService, setSelectedService] = useState<string>(SERVICES[0].title);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white text-[#16181d] flex flex-col">
        <OpeningCurtain />
        <CustomCursor />

        <Header />

        <main className="flex-1">
          <Hero onSelectService={setSelectedService} />
          <MarqueeBand />
          <ServicesSection onSelectService={setSelectedService} />
          <HowItWorksSection />
          <AboutSection />
          <FaqSection />
          <ContactSection selectedService={selectedService} />
          <FinalCtaSection />
        </main>

        <Footer />
        <FloatingActions />
      </div>
    </MotionConfig>
  );
}

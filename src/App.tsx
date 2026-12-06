import React, { useState, useEffect } from 'react';
import { motion, MotionConfig } from 'motion/react';
import { Navbar, NavTab } from './components/Navbar.tsx';
import { HeroSection } from './components/HeroSection.tsx';
import { StudioIntro } from './components/StudioIntro.tsx';
import { MascotSpotlight } from './components/MascotSpotlight.tsx';
import { FeaturedGame } from './components/FeaturedGame.tsx';
import { CreativePhilosophy } from './components/CreativePhilosophy.tsx';
import { BehindTheBuild } from './components/BehindTheBuild.tsx';
import { TamilHeritageSection } from './components/TamilHeritageSection.tsx';
import { CallToAction } from './components/CallToAction.tsx';
import { Footer } from './components/Footer.tsx';
import { GamesCatalogView } from './components/GamesCatalogView.tsx';
import { GameDetailsView } from './components/GameDetailsView.tsx';
import { AboutView } from './components/AboutView.tsx';
import { DevlogView } from './components/DevlogView.tsx';
import { ContactView } from './components/ContactView.tsx';
import { PreRegisterModal } from './components/PreRegisterModal.tsx';
import { LegalModal } from './components/LegalModals.tsx';
import { PrivacyBanner } from './components/PrivacyBanner.tsx';
import { analytics } from './utils/analytics.ts';

type AppView = NavTab | 'game-details';

const STUDIO_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface SectionRevealProps {
  children: React.ReactNode;
  delay?: number;
  immediate?: boolean;
}

const SectionReveal: React.FC<SectionRevealProps> = ({
  children,
  delay = 0,
  immediate = false,
}) => {
  if (immediate) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay, ease: STUDIO_EASE }}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some', margin: '0px 0px -60px 0px' }}
      transition={{ duration: 0.65, delay, ease: STUDIO_EASE }}
    >
      {children}
    </motion.div>
  );
};

export default function App() {
  const [currentView, setCurrentView] = useState<AppView>('home');
  const [waitlistOpen, setWaitlistOpen] = useState(false);
  const [legalModal, setLegalModal] = useState<'privacy' | 'terms' | null>(null);

  // Sync hash routing
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '').toLowerCase();
      if (hash === 'games') setCurrentView('games');
      else if (hash === 'about') setCurrentView('about');
      else if (hash === 'devlog') setCurrentView('devlog');
      else if (hash === 'contact') setCurrentView('contact');
      else if (hash === 'cm-vijay' || hash === 'game-details') setCurrentView('game-details');
      else if (!hash || hash === 'home') setCurrentView('home');
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigate = (tab: NavTab) => {
    window.location.hash = tab === 'home' ? '' : tab;
    setCurrentView(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    analytics.track('page_view', { label: tab });
  };

  const handleOpenGameDetails = () => {
    window.location.hash = 'cm-vijay';
    setCurrentView('game-details');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    analytics.track('page_view', { label: 'cm-vijay-details' });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#17130F] text-[#F6ECDD] flex flex-col font-sans selection:bg-[#C99A45]/30 selection:text-[#F6ECDD]">
        {/* Sticky Header */}
        <Navbar
          activeTab={currentView === 'game-details' ? 'games' : currentView}
          onNavigate={handleNavigate}
          onOpenWaitlist={() => setWaitlistOpen(true)}
        />

        {/* Main Content Area */}
        <main className="flex-1">
          {currentView === 'home' && (
            <>
              <SectionReveal immediate>
                <HeroSection
                  onExploreGames={() => handleNavigate('games')}
                  onDiscoverStudio={() => handleNavigate('about')}
                />
              </SectionReveal>
              <SectionReveal>
                <StudioIntro />
              </SectionReveal>
              <SectionReveal>
                <MascotSpotlight />
              </SectionReveal>
              <SectionReveal>
                <FeaturedGame
                  onExploreGame={handleOpenGameDetails}
                  onOpenWaitlist={() => setWaitlistOpen(true)}
                />
              </SectionReveal>
              <SectionReveal>
                <CreativePhilosophy />
              </SectionReveal>
              <SectionReveal>
                <BehindTheBuild onNavigateDevlog={() => handleNavigate('devlog')} />
              </SectionReveal>
              <SectionReveal>
                <TamilHeritageSection />
              </SectionReveal>
              <SectionReveal>
                <CallToAction
                  onExploreGames={() => handleNavigate('games')}
                  onContactStudio={() => handleNavigate('contact')}
                />
              </SectionReveal>
            </>
          )}

          {currentView === 'games' && (
            <SectionReveal immediate>
              <GamesCatalogView
                onSelectGame={handleOpenGameDetails}
                onOpenWaitlist={() => setWaitlistOpen(true)}
              />
            </SectionReveal>
          )}

          {currentView === 'game-details' && (
            <SectionReveal immediate>
              <GameDetailsView
                onBack={() => handleNavigate('games')}
                onOpenWaitlist={() => setWaitlistOpen(true)}
                onContactSupport={() => handleNavigate('contact')}
              />
            </SectionReveal>
          )}

          {currentView === 'about' && (
            <>
              <SectionReveal immediate>
                <AboutView />
              </SectionReveal>
              <SectionReveal>
                <MascotSpotlight />
              </SectionReveal>
              <SectionReveal>
                <CallToAction
                  onExploreGames={() => handleNavigate('games')}
                  onContactStudio={() => handleNavigate('contact')}
                />
              </SectionReveal>
            </>
          )}

          {currentView === 'devlog' && (
            <SectionReveal immediate>
              <DevlogView />
            </SectionReveal>
          )}

          {currentView === 'contact' && (
            <SectionReveal immediate>
              <ContactView />
            </SectionReveal>
          )}
        </main>

        {/* Footer */}
        <SectionReveal>
          <Footer
            onNavigate={handleNavigate}
            onOpenPrivacyModal={() => setLegalModal('privacy')}
            onOpenTermsModal={() => setLegalModal('terms')}
          />
        </SectionReveal>

        {/* Interactive Modals */}
        <PreRegisterModal
          isOpen={waitlistOpen}
          onClose={() => setWaitlistOpen(false)}
        />

        <LegalModal
          type={legalModal || 'privacy'}
          isOpen={legalModal !== null}
          onClose={() => setLegalModal(null)}
        />

        {/* Privacy Consent Banner */}
        <PrivacyBanner />
      </div>
    </MotionConfig>
  );
}

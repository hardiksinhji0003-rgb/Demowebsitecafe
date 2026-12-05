import { LazyMotion, MotionConfig, domMax } from 'motion/react';
import { LanguageProvider } from './i18n/LanguageContext';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { DualExperienceSection } from './components/DualExperienceSection';
import { AboutSection, ReviewsSection } from './components/AboutAndReviewsSection';
import { BoxCricketSection } from './components/BoxCricketSection';
import { FoodMenuSection } from './components/FoodMenuSection';
import { GalleriesSection } from './components/GalleriesSection';
import { ContactFooterSection } from './components/ContactFooterSection';

export default function App() {
  return (
    <LanguageProvider>
      <LazyMotion features={domMax}>
        <MotionConfig reducedMotion="user">
          <div className="min-h-screen w-full max-w-full min-w-0 overflow-x-clip bg-[#09090B] text-[#FAFAFA] flex flex-col">
            <Navbar />
            <main className="flex-1 w-full min-w-0">
              <HeroSection />
              <div className="section-cv">
                <DualExperienceSection />
              </div>
              <div className="section-cv">
                <AboutSection />
              </div>
              <div className="section-cv">
                <BoxCricketSection />
              </div>
              <div className="section-cv">
                <FoodMenuSection />
              </div>
              <div className="section-cv">
                <GalleriesSection />
              </div>
              <div className="section-cv">
                <ReviewsSection />
              </div>
            </main>
            <div className="section-cv">
              <ContactFooterSection />
            </div>
          </div>
        </MotionConfig>
      </LazyMotion>
    </LanguageProvider>
  );
}

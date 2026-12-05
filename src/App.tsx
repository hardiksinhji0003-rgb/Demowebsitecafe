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
import { SectionDivider } from './components/SectionDivider';

export default function App() {
  return (
    <LanguageProvider>
      <LazyMotion features={domMax}>
        <MotionConfig reducedMotion="user">
          <div className="min-h-screen w-full max-w-full min-w-0 overflow-x-clip bg-[#09090B] text-[#FAFAFA] flex flex-col">
            <Navbar />
            <main className="flex-1 w-full min-w-0">
              <HeroSection />
              <SectionDivider variant="horizon-crest" fromColor="#09090B" toColor="#09090B" />
              <div className="section-cv">
                <DualExperienceSection />
              </div>
              <SectionDivider variant="asymmetric-step" fromColor="#09090B" toColor="#09090B" />
              <div className="section-cv">
                <AboutSection />
              </div>
              <SectionDivider variant="turf-arc" fromColor="#09090B" toColor="#0B0C10" />
              <div className="section-cv">
                <BoxCricketSection />
              </div>
              <SectionDivider variant="prism-horizon" fromColor="#0B0C10" toColor="#09090B" />
              <div className="section-cv">
                <FoodMenuSection />
              </div>
              <SectionDivider variant="lounge-ribbon" fromColor="#09090B" toColor="#0D0E12" />
              <div className="section-cv">
                <GalleriesSection />
              </div>
              <SectionDivider variant="calibrated-grid" fromColor="#0D0E12" toColor="#09090B" />
              <div className="section-cv">
                <ReviewsSection />
              </div>
              <SectionDivider variant="diagonal-chamfer" fromColor="#09090B" toColor="#0D0E12" />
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

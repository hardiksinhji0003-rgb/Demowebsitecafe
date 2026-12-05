import { MotionConfig } from 'motion/react';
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
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#09090B] text-[#FAFAFA] flex flex-col">
        <Navbar />
        <main className="flex-1">
          <HeroSection />
          <DualExperienceSection />
          <AboutSection />
          <BoxCricketSection />
          <FoodMenuSection />
          <GalleriesSection />
          <ReviewsSection />
        </main>
        <ContactFooterSection />
      </div>
    </MotionConfig>
  );
}

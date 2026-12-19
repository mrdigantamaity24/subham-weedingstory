import React from 'react';
import { MotionConfig } from 'framer-motion';
import { LanguageProvider } from './context/LanguageContext';
import { MusicProvider } from './context/MusicContext';
import WatercolorDefs from './components/illustrations/WatercolorDefs';
import FloatingPetals from './components/FloatingPetals';
import EntranceModal from './components/EntranceModal';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import LoveStory from './components/LoveStory';
import WeddingDate from './components/WeddingDate';
import Reception from './components/Reception';
import FamilyInvitation from './components/FamilyInvitation';
import Countdown from './components/Countdown';
import Footer from './components/Footer';

export default function App() {
  return (
    <LanguageProvider>
      <MusicProvider>
        <MotionConfig reducedMotion="user">
          <WatercolorDefs />
          <FloatingPetals />
          <EntranceModal />
          <Navbar />
          <main>
            <Hero />
            <LoveStory />
            <WeddingDate />
            <Reception />
            <FamilyInvitation />
            <Countdown />
          </main>
          <Footer />
        </MotionConfig>
      </MusicProvider>
    </LanguageProvider>
  );
}

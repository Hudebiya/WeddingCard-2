import React, { useState, useEffect } from 'react';
import RoyalGateIntro from './components/RoyalGateIntro';
import AudioPlayer from './components/AudioPlayer';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import CountdownTimer from './components/CountdownTimer';
import OurStory from './components/OurStory';
import TimelineSection from './components/TimelineSection';
import VenueSection from './components/VenueSection';
import DressCode from './components/DressCode';
import PhotoGallery from './components/PhotoGallery';
import RsvpForm from './components/RsvpForm';
import GiftRegistry from './components/GiftRegistry';
import Footer from './components/Footer';

export default function App() {
  const [videoFinished, setVideoFinished] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const handleVideoCompleted = () => {
    setVideoFinished(true);
    // Start romantic wedding soundtrack when card opens
    setIsPlayingAudio(true);
  };

  return (
    <div className="min-h-screen bg-[#0B0B0B] flex justify-center items-center py-0 sm:py-8 px-0 sm:px-4">
      {/* Mobile Device Frame */}
      <div 
        id="mobile-container"
        className={`ivory-floral-card w-full max-w-[430px] h-[100svh] sm:h-[92vh] sm:min-h-[900px] bg-[var(--rose-background)] dark:bg-[var(--rose-text)] text-[var(--rose-text)] dark:text-[var(--rose-background)] sm:rounded-[42px] sm:border-[8px] sm:border-[var(--rose-text)]/80 shadow-[0_0_60px_rgba(74,44,47,0.24)] ${videoFinished ? 'overflow-y-auto' : 'overflow-y-hidden'} overflow-x-hidden relative flex flex-col transition-colors duration-500 scroll-smooth`}
      >
        
        {/* 1. INTRO VIDEO (Plays once at start, then reveals card) */}
        {!videoFinished && (
          <RoyalGateIntro onVideoEnd={handleVideoCompleted} />
        )}

        {/* 2. MUSIC PLAYER */}
        <AudioPlayer 
          isPlaying={isPlayingAudio} 
          setIsPlaying={setIsPlayingAudio} 
        />

        {/* 3. STICKY TOP NAVBAR */}
        <Navbar 
          darkMode={darkMode} 
          setDarkMode={setDarkMode} 
        />

        {/* 4. THE COMPLETE WEDDING CARD INVITATION */}
        <main className="flex-1">
          <HeroSection />
          <CountdownTimer />
          <OurStory />
          <TimelineSection />
          <VenueSection />
          <DressCode />
          <PhotoGallery />
          <RsvpForm />
          <GiftRegistry />
        </main>

        {/* 5. FOOTER WITH WORKING BACK TO TOP */}
        <Footer />
      </div>
    </div>
  );
}
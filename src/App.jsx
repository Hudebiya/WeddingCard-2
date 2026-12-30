import { useState, useEffect } from 'react';
import RoyalGateIntro from './components/RoyalGateIntro';
import AudioPlayer from './components/AudioPlayer';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import DateScratchCard from './components/DateScratchCard';
import CountdownTimer from './components/CountdownTimer';
import OurStory from './components/OurStory';
import TimelineSection from './components/TimelineSection';
import VenueSection from './components/VenueSection';
import DressCode from './components/DressCode';
import PhotoGallery from './components/PhotoGallery';
import RsvpForm from './components/RsvpForm';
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

  useEffect(() => {
    if (!videoFinished) return undefined;

    const container = document.getElementById('mobile-container');
    const sections = Array.from(container?.querySelectorAll('main section:not(.scratch-section)') ?? []);
    if (!container || sections.length === 0 || typeof window.IntersectionObserver !== 'function') {
      return undefined;
    }
    const revealTargets = [
      ...sections,
      ...container.querySelectorAll(
        '.wedding-schedule-item, .section-floral-divider, .story-card',
      ),
    ];
    let hasObserverReported = false;

    const observer = new window.IntersectionObserver((entries, currentObserver) => {
      hasObserverReported = hasObserverReported || entries.length > 0;
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.remove('reveal-pending');
        entry.target.classList.add('is-in-view');
        currentObserver.unobserve(entry.target);
      });
    }, {
      root: container,
      threshold: 0.12,
      rootMargin: '0px 0px -24px 0px',
    });

    revealTargets.forEach((target) => observer.observe(target));
    sections.forEach((section) => section.classList.add('reveal-pending'));
    const fallbackTimeout = window.setTimeout(() => {
      if (hasObserverReported) return;
      sections.forEach((section) => {
        section.classList.remove('reveal-pending');
        section.classList.add('is-in-view');
      });
    }, 1500);

    return () => {
      window.clearTimeout(fallbackTimeout);
      observer.disconnect();
      sections.forEach((section) => section.classList.remove('reveal-pending'));
    };
  }, [videoFinished]);

  const handleVideoCompleted = () => {
    document.documentElement.classList.add('dark');
    setDarkMode(true);
    setVideoFinished(true);
    // Start romantic wedding soundtrack when card opens
    setIsPlayingAudio(true);
  };

  return (
    <div className="min-h-screen bg-[#0B0B0B] flex justify-center items-center py-0 sm:py-8 px-0 sm:px-4">
      {/* Mobile Device Frame */}
      <div 
        id="mobile-container"
        className={`w-full max-w-[430px] h-[100svh] sm:h-[92vh] sm:min-h-[900px] bg-[var(--rose-background)] text-[var(--rose-text)] sm:rounded-[42px] sm:border-[8px] sm:border-[var(--rose-text)]/80 shadow-[0_0_60px_rgba(74,21,37,0.24)] ${videoFinished ? 'overflow-y-auto' : 'overflow-y-hidden'} overflow-x-hidden relative flex flex-col transition-colors duration-500 scroll-smooth`}
      >
        
        {/* 1. INTRO VIDEO (Plays once at start, then reveals card) */}
        {!videoFinished && (
          <RoyalGateIntro onVideoEnd={handleVideoCompleted} />
        )}

        {/* 3. STICKY TOP NAVBAR */}
        <Navbar 
          darkMode={darkMode} 
          setDarkMode={setDarkMode} 
        />

        {/* 4. THE COMPLETE WEDDING CARD INVITATION */}
        <main className="flex-1">
          <HeroSection />
          <DateScratchCard />
          <CountdownTimer />
          <OurStory />
          <TimelineSection />
          <VenueSection />
          <DressCode />
          <PhotoGallery />
          <RsvpForm />
        </main>

        {/* 5. FOOTER WITH WORKING BACK TO TOP */}
        <Footer />
      </div>
      {videoFinished && (
        <AudioPlayer
          isPlaying={isPlayingAudio}
          setIsPlaying={setIsPlayingAudio}
        />
      )}
    </div>
  );
}
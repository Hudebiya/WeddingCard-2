import { useState, useRef, useEffect } from 'react';
import introVideo from '../assets/intro.mp4';
import { weddingData } from '../data/weddingData';

const seededValue = (seed) => ((seed * 9301 + 49297) % 233280) / 233280;
const petals = Array.from({ length: 18 }, (_, id) => ({
  id,
  left: `${seededValue(id + 1) * 95}%`,
  duration: `${4 + seededValue(id + 19) * 4}s`,
  delay: `${seededValue(id + 37) * 3}s`,
  size: seededValue(id + 55) * 8 + 12,
  rotation: seededValue(id + 73) * 360,
}));

const overlayMotionKeyframes = [
  { time: 4.2, x: -8, y: 14, rotation: -14, scale: 0.84 },
  { time: 4.55, x: 7, y: 8, rotation: 10, scale: 0.91 },
  { time: 4.9, x: -4, y: 3, rotation: -5, scale: 0.96 },
  { time: 5.25, x: 0, y: 0, rotation: 0, scale: 1 },
  { time: 5.9, x: 0, y: 0, rotation: 0, scale: 1 },
];

const getOverlayMotion = (currentTime) => {
  const nextIndex = overlayMotionKeyframes.findIndex((keyframe) => keyframe.time >= currentTime);
  if (nextIndex === -1) return overlayMotionKeyframes[overlayMotionKeyframes.length - 1];
  if (nextIndex === 0) return overlayMotionKeyframes[0];

  const previous = overlayMotionKeyframes[nextIndex - 1];
  const next = overlayMotionKeyframes[nextIndex];
  const progress = (currentTime - previous.time) / (next.time - previous.time);

  return {
    x: previous.x + (next.x - previous.x) * progress,
    y: previous.y + (next.y - previous.y) * progress,
    rotation: previous.rotation + (next.rotation - previous.rotation) * progress,
    scale: previous.scale + (next.scale - previous.scale) * progress,
  };
};

export default function RoyalGateIntro({ onVideoEnd }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isFading, setIsFading] = useState(false);
  const [isEnded, setIsEnded] = useState(false);
  const [showInvitationText, setShowInvitationText] = useState(false);
  const [overlayMotion, setOverlayMotion] = useState(overlayMotionKeyframes[0]);
  const videoRef = useRef(null);
  const { coupleNames, dateTime } = weddingData;
  const weddingDateParts = new Intl.DateTimeFormat('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  }).formatToParts(new Date(dateTime));
  const weddingWeekday = weddingDateParts.find((part) => part.type === 'weekday').value;
  const weddingDay = weddingDateParts.find((part) => part.type === 'day').value;
  const weddingMonthYear = weddingDateParts
    .filter((part) => part.type === 'month' || part.type === 'year')
    .map((part) => part.value)
    .join(' ');

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }
  }, []);

  const handleFinish = () => {
    videoRef.current?.pause();
    setIsFading(true);
    setTimeout(() => {
      if (onVideoEnd) onVideoEnd();
    }, 700);
  };

  const handleManualPlay = () => {
    if (videoRef.current) {
      videoRef.current.play();
      setIsPlaying(true);
    }
  };

  const handleVideoTimeUpdate = (event) => {
    const video = event.currentTarget;
    setOverlayMotion(getOverlayMotion(video.currentTime));
    if (video.currentTime >= overlayMotionKeyframes[0].time) {
      setShowInvitationText(true);
    }
  };

  return (
    /* CHANGE 1: 'fixed' ko 'absolute' kiya taake ye mobile container frame ke andar locked rahe */
    <div className={`absolute inset-0 z-50 bg-stone-950 w-full h-full flex flex-col items-center justify-center overflow-hidden transition-opacity duration-700 ${
      isFading ? 'opacity-0 pointer-events-none' : 'opacity-100'
    }`}>
      
      {/* 1. LUXURY WEDDING BACKGROUND IMAGE */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=2000&q=80"
          alt="Royal Wedding Setting"
          className="w-full h-full object-cover filter brightness-[0.35] blur-[3px] scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/50 to-stone-950/80" />
      </div>

      {/* 2. FLOATING PETALS */}
      <div className="absolute inset-0 pointer-events-none z-10 overflow-hidden">
        {petals.map((p) => (
          <div
            key={p.id}
            style={{
              left: p.left,
              animation: `petalDrift ${p.duration} ease-in-out infinite`,
              animationDelay: p.delay,
            }}
            className="absolute -top-10 opacity-0"
          >
            <svg
              style={{
                width: `${p.size}px`,
                height: `${p.size * 1.3}px`,
                transform: `rotate(${p.rotation}deg)`,
              }}
              viewBox="0 0 30 38"
              className="fill-rose-400/80 filter drop-shadow-[0_2px_4px_rgba(200,50,80,0.4)]"
            >
              <path d="M15 0 C26 4 30 20 15 38 C0 20 4 4 15 0 Z" />
            </svg>
          </div>
        ))}
      </div>

      {/* 3. YOUR MAIN VIDEO */}
      <div className="absolute inset-0 z-20 overflow-hidden pointer-events-none">
        <video
          ref={videoRef}
          src={introVideo}
          autoPlay
          muted
          playsInline
          preload="auto"
          onTimeUpdate={handleVideoTimeUpdate}
          onEnded={() => {
            setIsPlaying(false);
            setIsEnded(true);
            setShowInvitationText(true);
            setOverlayMotion(overlayMotionKeyframes[overlayMotionKeyframes.length - 1]);
          }}
          onPlay={() => setIsPlaying(true)}
          className="w-full h-full object-cover object-center absolute inset-0 block"
        />
      </div>

      <div
        className={`intro-invitation-copy${showInvitationText ? ' is-visible' : ''}`}
        style={{
          '--overlay-x': `${overlayMotion.x}px`,
          '--overlay-y': `${overlayMotion.y}px`,
          '--overlay-rotation': `${overlayMotion.rotation}deg`,
          '--overlay-scale': overlayMotion.scale,
        }}
        aria-hidden={!showInvitationText}
      >
        <div className="intro-copy-content">
          <div className="intro-copy-item intro-monogram" role="img" aria-label={`${coupleNames.first} and ${coupleNames.second}`}>
            <svg viewBox="0 0 48 48" aria-hidden="true">
              <circle cx="24" cy="24" r="17" />
              <path d="M11 33c-4-4-5-8-3-11 4 1 6 4 6 8m-1-11c-2-5-1-9 2-11 3 3 3 7 0 11m19 14c4-4 5-8 3-11-4 1-6 4-6 8m1-11c2-5 1-9-2-11-3 3-3 7 0 11" />
              <path d="M13 34c3 2 6 3 11 3s8-1 11-3" />
            </svg>
            <span>{coupleNames.first[0]} &amp; {coupleNames.second[0]}</span>
          </div>
          <p className="intro-copy-item intro-family-line">Together with their families</p>
          <h1 className="intro-copy-names">
            <span className="intro-copy-item intro-copy-name">{coupleNames.first}</span>
            <span className="intro-copy-item intro-copy-ampersand" aria-hidden="true">&amp;</span>
            <span className="intro-copy-item intro-copy-name">{coupleNames.second}</span>
          </h1>
          <svg className="intro-copy-item intro-floral-divider" viewBox="0 0 96 20" aria-hidden="true">
            <path d="M2 10h34m24 0h34M39 10c4-8 14-8 18 0-4 8-14 8-18 0Z" />
            <path d="M48 9c-5-7-10-6-10-2 0 3 5 4 10 2Zm0 2c5-7 10-6 10-2 0 3-5 4-10 2Z" />
            <circle cx="48" cy="10" r="1.5" />
          </svg>
          <div className="intro-date-layout">
            <span className="intro-copy-item intro-date-weekday">{weddingWeekday}</span>
            <span className="intro-copy-item intro-date-separator" aria-hidden="true" />
            <span className="intro-copy-item intro-date-day">{weddingDay}</span>
            <span className="intro-copy-item intro-date-separator" aria-hidden="true" />
            <span className="intro-copy-item intro-date-month-year">{weddingMonthYear}</span>
          </div>
        </div>
      </div>

      {/* 4. TAP TO PLAY BUTTON (If browser paused autoPlay) */}
      {!isPlaying && !isEnded && (
        <button
          onClick={handleManualPlay}
          className="absolute z-30 px-6 py-2.5 rounded-full bg-amber-500 text-stone-950 font-serif text-xs font-bold tracking-widest uppercase shadow-2xl border border-amber-300 animate-pulse cursor-pointer"
        >
          ▶ Tap To Play Video
        </button>
      )}

      {isEnded && (
        <button
          onClick={handleFinish}
          className="intro-open-button absolute z-30 px-6 py-3 rounded-full font-serif text-sm tracking-widest uppercase shadow-2xl cursor-pointer"
        >
          Open Invitation
        </button>
      )}

      {/* 5. SKIP INTRO BUTTON */}
      <button
        onClick={handleFinish}
        className="absolute top-5 right-4 z-30 text-[10px] font-sans uppercase tracking-[0.2em] text-amber-200 bg-black/60 border border-amber-500/40 backdrop-blur-md px-3.5 py-1.5 rounded-full cursor-pointer hover:bg-stone-900 active:scale-95 transition-all shadow-lg"
      >
        Skip Intro ✕
      </button>

      {/* ANIMATION KEYFRAME */}
      <style>{`
        @keyframes petalDrift {
          0% {
            transform: translateY(-20px) rotate(0deg) scale(0.6);
            opacity: 0;
          }
          15% {
            opacity: 0.85;
          }
          50% {
            transform: translateY(45vh) translateX(25px) rotate(180deg) scale(0.9);
          }
          100% {
            transform: translateY(105vh) translateX(-25px) rotate(360deg) scale(0.7);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
}
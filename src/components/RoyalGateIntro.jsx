import React, { useState, useRef, useEffect } from 'react';
import goldenVideo from "../assets/video (1).mp4";

export default function RoyalGateIntro({ onVideoEnd }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isFading, setIsFading] = useState(false);
  const videoRef = useRef(null);

  // Floating Petals
  const petals = Array.from({ length: 18 }).map((_, i) => ({
    id: i,
    left: `${Math.random() * 95}%`,
    duration: `${4 + Math.random() * 4}s`,
    delay: `${Math.random() * 3}s`,
    size: Math.random() * 8 + 12,
    rotation: Math.random() * 360,
  }));

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }
  }, []);

  const handleFinish = () => {
    setIsFading(true);
    // Smooth fade out into the card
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
      <div className="relative z-20 w-full h-full overflow-hidden">
        <video
          ref={videoRef}
          src={goldenVideo}
          autoPlay
          muted
          playsInline
          preload="auto"
          /* CHANGE 2: Slow motion 0.5x speed add ki */
          onLoadedMetadata={(e) => {
            e.target.playbackRate = 0.5;
          }}
          onEnded={handleFinish}
          onPlay={() => setIsPlaying(true)}
          /* CHANGE 3: object-cover use kiya taake video poori mobile screen par edge-to-edge fit ho */
          className="w-full h-full object-cover object-center absolute inset-0 block"
        />
      </div>

      {/* 4. TAP TO PLAY BUTTON (If browser paused autoPlay) */}
      {!isPlaying && (
        <button
          onClick={handleManualPlay}
          className="absolute z-30 px-6 py-2.5 rounded-full bg-amber-500 text-stone-950 font-serif text-xs font-bold tracking-widest uppercase shadow-2xl border border-amber-300 animate-pulse cursor-pointer"
        >
          ▶ Tap To Play Video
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
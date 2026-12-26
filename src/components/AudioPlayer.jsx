import React, { useRef, useEffect } from 'react';

export default function AudioPlayer({ isPlaying, setIsPlaying }) {
  const audioRef = useRef(null);
  const audioUrl = "https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf07a.mp3?filename=romantic-wedding-piano-112191.mp3";

  useEffect(() => {
    if (isPlaying && audioRef.current) {
      audioRef.current.play().catch(() => {
        // Browser restrictions handled
        setIsPlaying(false);
      });
    } else if (audioRef.current) {
      audioRef.current.pause();
    }
  }, [isPlaying, setIsPlaying]);

  return (
    <div className="fixed bottom-6 right-5 z-40">
      <audio ref={audioRef} src={audioUrl} loop preload="auto" />
      
      <button
        onClick={() => setIsPlaying(!isPlaying)}
        className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-stone-900/90 text-amber-400 border border-amber-500/40 shadow-2xl backdrop-blur-md cursor-pointer transition-all hover:scale-105 active:scale-95"
      >
        {isPlaying ? (
          <>
            {/* Equalizer animation waves */}
            <div className="flex items-end gap-0.5 h-3.5">
              <span className="w-0.5 bg-amber-400 h-2 animate-pulse" />
              <span className="w-0.5 bg-amber-400 h-3.5 animate-pulse" />
              <span className="w-0.5 bg-amber-400 h-1.5 animate-pulse" />
            </div>
            <span className="text-[10px] font-sans tracking-wider uppercase font-semibold">Music On</span>
          </>
        ) : (
          <>
            {/* Simple Muted Icon */}
            <svg className="w-3.5 h-3.5 text-stone-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
              <line x1="23" y1="9" x2="17" y2="15" />
              <line x1="17" y1="9" x2="23" y2="15" />
            </svg>
            <span className="text-[10px] font-sans tracking-wider uppercase text-stone-300">Play Music</span>
          </>
        )}
      </button>
    </div>
  );
}
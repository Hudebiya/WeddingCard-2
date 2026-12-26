import React, { useState } from 'react';

export default function TimelineSection() {
  const [activeTrack, setActiveTrack] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  const playlist = [
    {
      id: 0,
      title: "Canon in D (Strings)",
      artist: "Royal Chamber Orchestra",
      occasion: "The Grand Bridal Entrance",
      moment: "As the bride walks down the floral aisle",
      image: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=600&q=80",
      duration: "3:45"
    },
    {
      id: 1,
      title: "Can't Help Falling in Love",
      artist: "Acoustic Piano & Cello",
      occasion: "Sacred Vows & Ring Exchange",
      moment: "The sacred union of two loving souls",
      image: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=600&q=80",
      duration: "4:12"
    },
    {
      id: 2,
      title: "La Vie En Rose",
      artist: "Midnight Jazz Quartet",
      occasion: "Starlit First Dance",
      moment: "Dancing under the chandeliers and stars",
      image: "https://images.unsplash.com/photo-1527529482837-4698179dc6ce?auto=format&fit=crop&w=600&q=80",
      duration: "3:30"
    }
  ];

  return (
    <section id="soundtrack" className="py-16 px-4 bg-ivory-50 dark:bg-stone-900 transition-colors text-center">
      <div className="max-w-sm mx-auto">
        
        {/* Header Badge */}
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-400/30 text-amber-600 dark:text-amber-400 text-[10px] tracking-[0.25em] uppercase font-sans mb-2">
          🎼 Wedding Melodies 🎼
        </div>

        <h2 className="font-serif text-3xl sm:text-4xl text-stone-900 dark:text-ivory-50 mb-2">
          The Soundtrack of Us
        </h2>
        <p className="font-serif italic text-stone-600 dark:text-stone-300 text-sm mb-8">
          "The meaningful melodies chosen for our most sacred moments."
        </p>

        {/* 1. REALISTIC SPINNING GOLDEN VINYL RECORD */}
        <div className="relative w-64 h-64 mx-auto mb-8 flex items-center justify-center">
          
          {/* Vinyl Disc Outer Glow */}
          <div className="absolute inset-0 rounded-full bg-amber-500/10 blur-xl pointer-events-none" />

          {/* THE VINYL RECORD */}
          <div 
            style={{ animationPlayState: isPlaying ? 'running' : 'paused' }}
            className="w-56 h-56 rounded-full bg-stone-950 border-4 border-amber-600/60 shadow-[0_10px_35px_rgba(0,0,0,0.7)] flex items-center justify-center animate-[spin_12s_linear_infinite] relative overflow-hidden"
          >
            {/* Realistic Vinyl Grooves Rings */}
            <div className="absolute inset-2 rounded-full border border-stone-800/80" />
            <div className="absolute inset-5 rounded-full border border-stone-800/80" />
            <div className="absolute inset-8 rounded-full border border-stone-800/80" />
            <div className="absolute inset-11 rounded-full border border-stone-800/80" />
            
            {/* Golden Sheen Effect across vinyl */}
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-amber-400/10 to-transparent pointer-events-none" />

            {/* Center Label (Displays Active Song Photo) */}
            <div className="w-24 h-24 rounded-full p-1 bg-gradient-to-br from-amber-400 via-amber-600 to-amber-700 shadow-inner z-10 flex items-center justify-center relative overflow-hidden">
              <img
                src={playlist[activeTrack].image}
                alt="Album Cover"
                className="w-full h-full object-cover rounded-full filter brightness-95"
              />
              {/* Spindle Center Hole */}
              <div className="absolute w-4 h-4 rounded-full bg-stone-950 border-2 border-amber-300 shadow-md" />
            </div>
          </div>

          {/* Playing / Pause Indicator Badge */}
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="absolute -bottom-2 px-3 py-1 rounded-full bg-stone-950/85 border border-amber-400/50 text-[10px] font-sans tracking-widest text-amber-300 uppercase shadow-lg backdrop-blur-sm cursor-pointer hover:bg-stone-900 transition-all"
          >
            {isPlaying ? "⏸ Spinning" : "▶ Paused"}
          </button>
        </div>

        {/* 2. PLAYLIST TRACKS WITH IMAGES */}
        <div className="space-y-3 text-left">
          {playlist.map((track, idx) => (
            <div
              key={track.id}
              onClick={() => {
                setActiveTrack(idx);
                setIsPlaying(true);
              }}
              className={`p-3 rounded-2xl border transition-all duration-300 cursor-pointer flex items-center gap-3.5 ${
                activeTrack === idx
                  ? 'bg-amber-500/15 border-amber-500 shadow-md shadow-amber-500/10 scale-[1.02]'
                  : 'bg-white dark:bg-stone-800/70 border-amber-500/20 hover:border-amber-400/50'
              }`}
            >
              {/* Track Photo */}
              <div className="relative w-14 h-14 rounded-xl overflow-hidden shadow-md flex-shrink-0 border border-amber-400/40">
                <img
                  src={track.image}
                  alt={track.title}
                  className="w-full h-full object-cover"
                />
                {activeTrack === idx && isPlaying && (
                  <div className="absolute inset-0 bg-stone-950/50 flex items-center justify-center">
                    <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
                  </div>
                )}
              </div>

              {/* Track Info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <span className="text-[9px] font-sans uppercase tracking-widest text-amber-600 dark:text-amber-400 font-semibold truncate">
                    {track.occasion}
                  </span>
                  <span className="text-[10px] font-sans text-stone-400">
                    {track.duration}
                  </span>
                </div>
                
                <h4 className="font-serif text-base text-stone-900 dark:text-ivory-50 truncate font-medium">
                  {track.title}
                </h4>
                
                <p className="text-[11px] font-sans text-stone-500 dark:text-stone-400 truncate">
                  {track.artist}
                </p>
              </div>

              {/* Selection Check/Play Icon */}
              <div className="text-amber-500 pl-1">
                {activeTrack === idx ? (
                  <div className="w-5 h-5 rounded-full bg-amber-500 text-stone-950 flex items-center justify-center text-[10px] font-bold">
                    ✓
                  </div>
                ) : (
                  <span className="text-xs text-stone-400">›</span>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Selected Track Moment Note */}
        <div className="mt-4 p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-center">
          <p className="text-[11px] font-serif italic text-amber-800 dark:text-amber-300">
            "{playlist[activeTrack].moment}"
          </p>
        </div>

      </div>
    </section>
  );
}
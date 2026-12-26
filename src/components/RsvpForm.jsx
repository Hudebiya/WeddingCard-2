import React from 'react';

export default function RsvpForm() {
  // Classy Animated Wedding Ballroom Dance GIF
  const dancingGifUrl = "https://i.pinimg.com/originals/d3/8b/a9/d38ba9bbbf5e7c61cb1438d90540d6ca.gif";

  return (
    <section id="dance" className="py-16 px-4 bg-ivory-50 dark:bg-stone-900 transition-colors text-center">
      <div className="max-w-sm mx-auto">
        
        {/* Header Badge */}
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-400/30 text-amber-600 dark:text-amber-400 text-[10px] tracking-[0.25em] uppercase font-sans mb-2">
          ✨ Celebration &amp; Party ✨
        </div>

        <h2 className="font-serif text-3xl sm:text-4xl text-stone-900 dark:text-ivory-50 mb-2">
          Dance The Night Away
        </h2>
        <p className="font-serif italic text-stone-600 dark:text-stone-300 text-sm mb-6">
          "Join us under the starlit sky for music, joy, and unforgettable dances."
        </p>

        {/* DANCING GIF CARD CONTAINER */}
        <div className="relative rounded-3xl overflow-hidden shadow-2xl border-2 border-amber-500/40 bg-black/30 group">
          <img
            src={dancingGifUrl}
            alt="Wedding Celebration Dance"
            className="w-full h-64 sm:h-72 object-cover object-center filter contrast-105 group-hover:scale-105 transition-transform duration-700"
          />

          {/* Golden Ambient Overlay Gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-transparent to-stone-950/20 flex flex-col justify-end p-4">
            <span className="font-serif text-base text-amber-200 tracking-wider">
              Music &amp; Festivities
            </span>
            <span className="text-[10px] font-sans tracking-widest uppercase text-stone-300">
              10:30 PM • Grand Ballroom
            </span>
          </div>
        </div>

        {/* Cute Festive Note */}
        <div className="mt-6 p-4 rounded-2xl bg-white dark:bg-stone-800/80 border border-amber-500/20 shadow-sm">
          <p className="text-xs font-sans text-stone-600 dark:text-stone-300 leading-relaxed">
            👞 <b>Dress to Celebrate:</b> Don't forget your comfortable dancing shoes! The dance floor is open to all guests to make joyful memories together.
          </p>
        </div>

      </div>
    </section>
  );
}
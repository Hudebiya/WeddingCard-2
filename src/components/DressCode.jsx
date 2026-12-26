import React from 'react';
import { Sparkles } from 'lucide-react';

export default function DressCode() {
  const colors = [
    { name: "Champagne", hex: "var(--rose-background)" },
    { name: "Soft Sage", hex: "var(--rose-blush)" },
    { name: "Warm Gold", hex: "var(--rose-gold)" },
    { name: "Dusky Rose", hex: "var(--rose-gold)" },
    { name: "Midnight Navy", hex: "var(--rose-text)" },
  ];

  return (
    <section id="dresscode" className="py-24 px-4 bg-ivory-50 dark:bg-stone-950 transition-colors">
      <div className="max-w-4xl mx-auto text-center">
        <p className="font-cinzel text-xs tracking-[0.3em] text-gold-600 dark:text-gold-400 uppercase mb-2">
          What to Wear
        </p>
        <h2 className="font-serif text-4xl sm:text-5xl text-stone-900 dark:text-ivory-50 mb-4">
          Dress Code &amp; Palette
        </h2>
        <div className="w-16 h-0.5 bg-gold-500/40 mx-auto mb-8" />

        <div className="inline-block px-6 py-2 rounded-full border border-gold-500/30 bg-gold-500/10 text-gold-700 dark:text-gold-300 font-cinzel text-sm uppercase tracking-widest mb-6">
          Black Tie &amp; Elegant Evening Attire
        </div>

        <p className="max-w-2xl mx-auto text-stone-600 dark:text-stone-300 font-serif text-lg italic mb-10">
          "We kindly invite our guests to dress in black tie or formal evening gowns inspired by our romantic neutral &amp; pastel palette."
        </p>

        {/* Color Palette Swatches */}
        <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-8">
          {colors.map((c, i) => (
            <div key={i} className="flex flex-col items-center group">
              <div
                style={{ backgroundColor: c.hex }}
                className="w-14 h-14 sm:w-16 sm:h-16 rounded-full shadow-lg border-2 border-white dark:border-stone-800 transition-transform group-hover:scale-110"
              />
              <span className="text-[11px] font-sans tracking-widest text-stone-700 dark:text-stone-300 uppercase mt-2.5">
                {c.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
import React from "react";
import { weddingData } from "../data/weddingData";

export default function Footer() {
  const { coupleNames, hashtag, venue } = weddingData;
  const locationLabel = venue.address.includes('Provence')
    ? venue.address.split(', 84000').pop().replace(/^, /, '')
    : venue.address;

  const scrollToTop = () => {
    const container = document.getElementById('mobile-container');
    if (container) {
      // Mobile frame ko smoothly top par scroll karein
      container.scrollTo({ top: 0, behavior: 'smooth' });
    }
    // Fallback for full page
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-12 px-4 bg-white dark:bg-stone-950 border-t border-amber-500/20 text-center transition-colors">
      <div className="max-w-sm mx-auto space-y-4">
        
        {/* Monogram */}
        <div className="w-10 h-10 rounded-full border border-amber-500/40 mx-auto flex items-center justify-center font-serif text-amber-500 text-sm font-bold">
          {coupleNames.first[0]}&amp;{coupleNames.second[0]}
        </div>
        
        <h3 className="font-serif text-xl text-stone-900 dark:text-ivory-50">
          {coupleNames.first} &amp; {coupleNames.second}
        </h3>
        
        <p className="font-sans text-[10px] tracking-widest text-stone-500 uppercase">
          {hashtag} • {locationLabel}
        </p>

        {/* Back to Top Button */}
        <div className="pt-2">
          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-amber-500/40 text-amber-600 dark:text-amber-400 hover:bg-amber-500/10 text-xs font-sans tracking-widest uppercase transition-all shadow-sm active:scale-95 cursor-pointer"
            title="Back to Top"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 10l7-7m0 0l7 7m-7-7v18" />
            </svg>
            <span>Back to Top</span>
          </button>
        </div>

      </div>
    </footer>
  );
}
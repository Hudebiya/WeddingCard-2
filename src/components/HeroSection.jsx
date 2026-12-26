import React from 'react';
import { weddingData } from '../data/weddingData';

export default function HeroSection() {
  const { coupleNames, dateTime, venue } = weddingData;
  const formattedDate = new Intl.DateTimeFormat('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(dateTime));

  return (
    <section id="hero" className="hero-floral relative min-h-[620px] flex items-center justify-center px-4 py-12 overflow-hidden text-center">

      {/* Hero Content Card */}
      <div className="hero-floral-frame relative z-10 w-full max-w-sm mx-auto px-6 py-9 glass-panel">
        <svg className="floral-corner floral-corner-top-left" viewBox="0 0 80 80" aria-hidden="true">
          <path d="M8 72C9 43 24 19 56 8M18 58c-7-10-7-20-3-29M30 46c-9-3-15-9-18-17M43 34c-7-1-12-5-16-11M27 48c9 1 16-2 21-8M43 34c10 0 17-4 22-10" />
          <circle cx="15" cy="29" r="3" />
          <circle cx="27" cy="29" r="2.5" />
          <circle cx="64" cy="24" r="2.5" />
        </svg>
        <svg className="floral-corner floral-corner-bottom-right" viewBox="0 0 80 80" aria-hidden="true">
          <path d="M8 72C9 43 24 19 56 8M18 58c-7-10-7-20-3-29M30 46c-9-3-15-9-18-17M43 34c-7-1-12-5-16-11M27 48c9 1 16-2 21-8M43 34c10 0 17-4 22-10" />
          <circle cx="15" cy="29" r="3" />
          <circle cx="27" cy="29" r="2.5" />
          <circle cx="64" cy="24" r="2.5" />
        </svg>
        
        {/* Monogram */}
        <div className="mx-auto w-14 h-14 rounded-full border border-[var(--rose-gold)]/60 flex items-center justify-center mb-5 bg-[var(--rose-background)]/70 dark:bg-[var(--rose-text)]/70">
          <span className="font-serif text-xl text-[var(--rose-gold)] dark:text-[var(--rose-blush)] font-semibold tracking-wider">
            {coupleNames.first[0]} &amp; {coupleNames.second[0]}
          </span>
        </div>

        <p className="font-sans text-[10px] tracking-[0.3em] text-[var(--rose-gold)] dark:text-[var(--rose-blush)] uppercase mb-3">
          Together With Their Families
        </p>

        {/* Couple Names */}
        <h1 className="hero-script text-[3.35rem] sm:text-[4.25rem] text-[var(--rose-text)] dark:text-[var(--rose-background)] leading-none mb-4">
          {coupleNames.first} <span className="text-[var(--rose-gold)] dark:text-[var(--rose-blush)]">&amp;</span> {coupleNames.second}
        </h1>

        <div className="floral-divider" aria-hidden="true"><span /></div>

        <p className="font-serif text-[15px] leading-relaxed text-[var(--rose-text)]/80 dark:text-[var(--rose-background)]/85 max-w-xs mx-auto my-5">
          "Cordially invite you to celebrate our sacred union and joyful wedding ceremony."
        </p>

        {/* Date & Venue Badges */}
        <div className="space-y-2 text-[11px] font-sans tracking-wider uppercase text-[var(--rose-text)] dark:text-[var(--rose-background)]">
          <div className="flex items-center justify-center gap-2 py-2 px-3 rounded-full bg-[var(--rose-blush)]/25 border border-[var(--rose-gold)]/35">
            <svg className="w-3.5 h-3.5 text-[var(--rose-gold)] dark:text-[var(--rose-blush)]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
              <line x1="16" y1="2" x2="16" y2="6" />
              <line x1="8" y1="2" x2="8" y2="6" />
              <line x1="3" y1="10" x2="21" y2="10" />
            </svg>
            <span>{formattedDate}</span>
          </div>

          <div className="flex items-center justify-center gap-2 py-2 px-3 rounded-full bg-[var(--rose-blush)]/25 border border-[var(--rose-gold)]/35">
            <svg className="w-3.5 h-3.5 text-[var(--rose-gold)] dark:text-[var(--rose-blush)]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <span>{venue.name}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
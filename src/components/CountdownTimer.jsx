import { useState, useEffect } from 'react';
import { weddingData } from '../data/weddingData';
import SectionFloralDivider from './SectionFloralDivider';

export default function CountdownTimer() {
  const targetDate = new Date(weddingData.dateTime).getTime();
  const { coupleNames, venue } = weddingData;
  const eventStart = new Date(weddingData.dateTime);
  const eventEnd = new Date(eventStart.getTime() + 8 * 60 * 60 * 1000);

  const formatCalendarDate = (date) =>
    date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');

  const googleCalendarUrl =
    'https://calendar.google.com/calendar/render?' +
    new URLSearchParams({
      action: 'TEMPLATE',
      text: `Wedding of ${coupleNames.first} & ${coupleNames.second}`,
      dates: `${formatCalendarDate(eventStart)}/${formatCalendarDate(eventEnd)}`,
      details: `Celebrating the wedding of ${coupleNames.first} and ${coupleNames.second}`,
      location: `${venue.name}, ${venue.address}`,
    }).toString();

  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const updateCountdown = () => {
      const now = new Date().getTime();
      const distance = targetDate - now;

      if (distance > 0) {
        setTimeLeft({
          days: Math.floor(distance / (1000 * 60 * 60 * 24)),
          hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((distance % (1000 * 60)) / 1000),
        });
      }
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, [targetDate]);

  return (
    <section id="countdown" className="py-12 px-3 bg-ivory-50 dark:bg-stone-900 transition-colors text-center">
      <div className="w-full max-w-sm mx-auto">
        
        <p className="font-sans text-[10px] tracking-[0.3em] text-amber-600 dark:text-amber-400 uppercase mb-1">
          Until We Say "I Do"
        </p>
        <h2 className="font-serif text-2xl sm:text-3xl text-stone-900 dark:text-ivory-50 mb-6">
          Counting Down The Moments
        </h2>
        <SectionFloralDivider />

        {/* 4 Fitted Columns with Guaranteed Zero-Overflow */}
        <div className="grid grid-cols-4 gap-2 mb-6">
          {[
            { label: 'Days', value: timeLeft.days },
            { label: 'Hours', value: timeLeft.hours },
            { label: 'Mins', value: timeLeft.minutes },
            { label: 'Secs', value: timeLeft.seconds },
          ].map((item, index) => (
            <div
              key={index}
              className="py-3 px-1 rounded-xl bg-white dark:bg-stone-800/90 border border-amber-500/25 shadow-sm flex flex-col items-center justify-center overflow-hidden"
            >
              <span
                key={item.value}
                className="countdown-number block font-serif text-2xl sm:text-3xl font-bold text-amber-600 dark:text-amber-400 tabular-nums leading-none"
              >
                {String(item.value).padStart(2, '0')}
              </span>
              <span className="block text-[9px] font-sans tracking-wider uppercase text-stone-500 dark:text-stone-400 mt-1.5 font-medium">
                {item.label}
              </span>
            </div>
          ))}
        </div>

        {/* Add To Calendar Button */}
        <a
          href={googleCalendarUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="theme-button-outline theme-dark-contrast-control inline-flex items-center gap-1.5 px-4 py-2 rounded-full border text-[11px] font-sans tracking-wider uppercase transition-all"
        >
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
            <line x1="16" y1="2" x2="16" y2="6" />
            <line x1="8" y1="2" x2="8" y2="6" />
            <line x1="3" y1="10" x2="21" y2="10" />
            <line x1="12" y1="14" x2="12" y2="18" />
            <line x1="10" y1="16" x2="14" y2="16" />
          </svg>
          Add to Google Calendar
        </a>
      </div>
    </section>
  );
}
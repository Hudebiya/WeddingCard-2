import React from 'react';

export default function GiftRegistry() {
  return (
    <section className="py-20 px-4 bg-ivory-100/50 dark:bg-stone-900/40 text-center transition-colors">
      <div className="max-w-3xl mx-auto">
        {/* Gift Icon */}
        <svg className="w-10 h-10 text-gold-500 mx-auto mb-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <polyline points="20 12 20 22 4 22 4 12" />
          <rect x="2" y="7" width="20" height="5" />
          <line x1="12" y1="22" x2="12" y2="7" />
          <path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z" />
          <path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z" />
        </svg>
        <h2 className="font-serif text-3xl sm:text-4xl text-stone-900 dark:text-ivory-50 mb-4">
          The Wishing Well
        </h2>
        <div className="w-16 h-0.5 bg-gold-500/40 mx-auto mb-6" />
        <p className="font-serif text-lg text-stone-700 dark:text-stone-300 italic leading-relaxed max-w-xl mx-auto">
          "Your presence at our celebration is the greatest gift of all. However, should you wish to honor us with a gift, a contribution toward our honeymoon adventure would be received with deepest warmth."
        </p>
      </div>
    </section>
  );
}
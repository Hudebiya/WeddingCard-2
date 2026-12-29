import { weddingData } from '../data/weddingData';

export default function Navbar({ darkMode, setDarkMode }) {
  const { coupleNames } = weddingData;
  return (
    <header className="sticky top-0 left-0 right-0 z-30 transition-colors duration-300 bg-ivory-50/85 dark:bg-stone-900/85 backdrop-blur-md border-b border-amber-500/15">
      <div className="px-4 h-14 flex items-center justify-between">
        
        {/* Monogram Brand */}
        <a href="#hero" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full border border-amber-500/50 flex items-center justify-center text-amber-600 dark:text-amber-400 font-serif text-xs font-bold">
            {coupleNames.first[0]}&amp;{coupleNames.second[0]}
          </div>
          <span className="font-serif text-xs tracking-widest text-stone-800 dark:text-amber-200 uppercase">
            {coupleNames.first} &amp; {coupleNames.second}
          </span>
        </a>

        {/* Actions: Theme Toggle, Schedule & RSVP */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="p-2 rounded-full border border-amber-500/30 text-stone-700 dark:text-amber-300 hover:bg-amber-500/10 cursor-pointer"
            title="Toggle Light / Dark"
          >
            {darkMode ? (
              <svg className="w-4 h-4 text-amber-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="5" />
                <path strokeLinecap="round" d="M12 1v2m0 18v2M4.22 4.22l1.42 1.42m12.72 12.72 1.42 1.42M1 12h2m18 0h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
              </svg>
            ) : (
              <svg className="w-4 h-4 text-stone-700" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            )}
          </button>

          <a
            href="#schedule"
            className="px-2 py-1.5 rounded-full text-stone-800 dark:text-amber-200 font-sans font-semibold text-[10px] tracking-wider uppercase"
          >
            Schedule
          </a>

          <a
            href="#rsvp"
            className="px-3.5 py-1.5 rounded-full bg-amber-500 hover:bg-amber-600 text-stone-950 font-sans font-semibold text-[11px] tracking-wider uppercase transition-all shadow-sm"
          >
            RSVP
          </a>
        </div>
      </div>
    </header>
  );
}
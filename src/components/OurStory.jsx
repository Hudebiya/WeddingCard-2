import { weddingData } from '../data/weddingData';
import SectionFloralDivider from './SectionFloralDivider';

export default function OurStory() {
  const { coupleNames } = weddingData;
  return (
    <section id="story" className="story-motion-section py-14 px-4 bg-ivory-100/50 dark:bg-stone-900/60 text-center transition-colors">
      <div className="max-w-sm mx-auto">
        
        <p className="font-sans text-[10px] tracking-[0.3em] text-amber-600 dark:text-amber-400 uppercase mb-1">
          Our Journey
        </p>
        <h2 className="font-serif text-3xl text-stone-900 dark:text-ivory-50 mb-3">
          A Blessed Union
        </h2>
        <SectionFloralDivider />

        {/* Formal Wedding Rings Picture (Respectful & Modest) */}
        <div className="relative mb-6 rounded-2xl overflow-hidden shadow-lg border border-amber-500/30">
          <img
            src="https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=800&q=80"
            alt="Wedding Rings and Floral Decor"
            className="w-full h-52 object-cover"
          />
        </div>

        {/* Respectful & Formal Narrative */}
        <div className="story-card-stack">
          <div className="story-card story-card--from-left">
            <p className="text-stone-700 dark:text-stone-300 font-serif text-base leading-relaxed">
              "With the blessings of our families and elders, two lives come together in harmony, shared values, and mutual devotion."
            </p>
          </div>
          <div className="story-card story-card--from-right">
            <p className="text-stone-600 dark:text-stone-400 font-sans text-xs leading-relaxed">
              We warmly invite you to witness our formal wedding vows and share in the joy of this memorable new chapter.
            </p>
            <div className="mt-4 font-serif italic text-amber-600 dark:text-amber-400 text-sm">
              — {coupleNames.first} &amp; {coupleNames.second}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
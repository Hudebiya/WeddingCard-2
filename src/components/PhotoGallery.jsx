import { useState, useEffect } from 'react';

export default function PhotoGallery() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const photos = [
    {
      url: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=800&q=80",
      caption: "Floral Ceremony Arch",
      tag: "The Decor"
    },
    {
      url: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=800&q=80",
      caption: "Bridal Bouquet & Stationery",
      tag: "Details"
    },
    {
      url: "https://images.unsplash.com/photo-1532712938310-34cb3982ef74?auto=format&fit=crop&w=800&q=80",
      caption: "Royal Wedding Cake",
      tag: "Celebration"
    },
    {
      url: "https://images.unsplash.com/photo-1527529482837-4698179dc6ce?auto=format&fit=crop&w=800&q=80",
      caption: "Evening Candlelit Tables",
      tag: "The Banquet"
    },
    {
      url: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=800&q=80",
      caption: "Golden Rings & Eternal Vows",
      tag: "Sacred Vows"
    }
  ];

  // Auto-play loop: Har 3.5 seconds baad automatically next photo aayegi
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % photos.length);
    }, 3500);
    return () => clearInterval(timer);
  }, [photos.length]);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? photos.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % photos.length);
  };

  return (
    <section id="gallery" className="py-14 px-4 bg-ivory-100/50 dark:bg-stone-900/60 transition-colors">
      <div className="max-w-sm mx-auto text-center">
        
        <p className="font-sans text-[10px] tracking-[0.3em] text-amber-600 dark:text-amber-400 uppercase mb-1">
          Moments &amp; Decor
        </p>
        <h2 className="font-serif text-3xl text-stone-900 dark:text-ivory-50 mb-4">
          Event Gallery
        </h2>
        <div className="w-12 h-0.5 bg-amber-500/40 mx-auto mb-6" />

        {/* SINGLE CARD AUTO-LOOP SLIDESHOW */}
        <div className="relative w-full h-[380px] rounded-3xl overflow-hidden shadow-2xl border-2 border-amber-500/40 bg-black group">
          
          {/* Photos Slides */}
          {photos.map((photo, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                index === currentIndex ? 'opacity-100 z-10' : 'opacity-0 z-0'
              }`}
            >
              <img
                src={photo.url}
                alt={photo.caption}
                className={`gallery-photo w-full h-full object-cover object-center filter brightness-[0.9] ${
                  index === currentIndex ? 'is-active' : ''
                }`}
              />
              
              {/* Bottom Caption Overlay */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-stone-950 via-stone-950/70 to-transparent p-5 text-left flex flex-col justify-end">
                <span className="text-[9px] font-sans uppercase tracking-[0.25em] text-amber-400 font-semibold mb-1">
                  {photo.tag}
                </span>
                <p className="font-serif text-lg text-white font-medium">
                  {photo.caption}
                </p>
              </div>
            </div>
          ))}

          {/* Left Arrow Button */}
          <button
            onClick={prevSlide}
            className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-stone-950/60 border border-amber-500/40 text-amber-300 flex items-center justify-center hover:bg-stone-900 active:scale-95 transition-all cursor-pointer backdrop-blur-sm"
            aria-label="Previous"
          >
            ‹
          </button>

          {/* Right Arrow Button */}
          <button
            onClick={nextSlide}
            className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-stone-950/60 border border-amber-500/40 text-amber-300 flex items-center justify-center hover:bg-stone-900 active:scale-95 transition-all cursor-pointer backdrop-blur-sm"
            aria-label="Next"
          >
            ›
          </button>

          {/* Dots Indicators */}
          <div className="absolute top-4 right-4 z-20 flex gap-1.5 bg-stone-950/60 px-2.5 py-1.5 rounded-full border border-amber-500/30 backdrop-blur-sm">
            {photos.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentIndex(i)}
                className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                  i === currentIndex ? 'w-5 bg-amber-400' : 'w-1.5 bg-stone-500'
                }`}
              />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
import { weddingData } from '../data/weddingData';

export default function VenueSection() {
  const { venue } = weddingData;
  const directionsUrl =
    'https://www.google.com/maps/search/?api=1&query=' +
    encodeURIComponent(venue.address);

  return (
    <section id="venue" className="py-24 px-4 bg-ivory-100/50 dark:bg-stone-900/40 transition-colors">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <p className="font-cinzel text-xs tracking-[0.3em] text-gold-600 dark:text-gold-400 uppercase mb-2">
            The Destination
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl text-stone-900 dark:text-ivory-50">
            {venue.name}
          </h2>
          <div className="w-16 h-0.5 bg-gold-500/40 mx-auto mt-4" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-gold-500/30 group">
            <img
              src="https://images.unsplash.com/photo-1544971587-b842c27f8e14?auto=format&fit=crop&w=1200&q=80"
              alt={`${venue.name} Venue`}
              className="w-full h-80 sm:h-96 object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-transparent to-transparent flex items-end p-6">
              <div>
                <p className="text-xs font-cinzel text-gold-300 uppercase tracking-widest">{venue.region}</p>
                <h3 className="font-serif text-2xl text-white">{venue.streetAddress}</h3>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <p className="text-stone-600 dark:text-stone-300 font-sans text-sm leading-relaxed">
              We look forward to welcoming you to {venue.name} to celebrate together.
            </p>

            <div className="pt-4">
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-gold-500 hover:bg-gold-600 text-stone-950 font-sans font-medium text-xs tracking-widest uppercase transition-all shadow-lg hover:shadow-gold-500/20"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <polygon points="3 11 22 2 13 21 11 13 3 11" />
                </svg>
                Get Directions on Google Maps
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
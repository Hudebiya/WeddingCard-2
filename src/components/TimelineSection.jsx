import { useEffect, useRef } from 'react';
import SectionFloralDivider from './SectionFloralDivider';

const schedule = [
  { time: '5:00 PM', label: 'Guests Arrive' },
  { time: '5:30 PM', label: 'Ceremony' },
  { time: '7:00 PM', label: 'Dinner' },
  { time: '8:30 PM', label: 'Celebration' },
];

export default function TimelineSection() {
  const listRef = useRef(null);

  useEffect(() => {
    const container = document.getElementById('mobile-container');
    const list = listRef.current;
    if (!container || !list) return undefined;

    const updateTimelineProgress = () => {
      const containerBounds = container.getBoundingClientRect();
      const listBounds = list.getBoundingClientRect();
      const travelDistance = containerBounds.height + listBounds.height;
      const progress = (containerBounds.bottom - listBounds.top) / travelDistance;
      list.style.setProperty('--timeline-progress', String(Math.min(1, Math.max(0, progress))));
    };

    updateTimelineProgress();
    container.addEventListener('scroll', updateTimelineProgress, { passive: true });
    window.addEventListener('resize', updateTimelineProgress);

    return () => {
      container.removeEventListener('scroll', updateTimelineProgress);
      window.removeEventListener('resize', updateTimelineProgress);
    };
  }, []);

  return (
    <section
      id="schedule"
      className="wedding-schedule-section py-16 px-4 text-center"
      aria-labelledby="schedule-heading"
    >
      <div className="max-w-sm mx-auto">
        <p className="wedding-schedule-eyebrow">The moments we’ll share</p>
        <h2 id="schedule-heading" className="wedding-schedule-title">
          Wedding Day Schedule
        </h2>
        <SectionFloralDivider />
        <ol ref={listRef} className="wedding-schedule-list">
          {schedule.map((item) => (
            <li className="wedding-schedule-item" key={item.time}>
              <time className="wedding-schedule-time">{item.time}</time>
              <span className="wedding-schedule-event">{item.label}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

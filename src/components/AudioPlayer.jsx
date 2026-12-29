import { useRef, useEffect } from 'react';
import song from '../assets/song.mp3';

export default function AudioPlayer({ isPlaying, setIsPlaying }) {
  const audioRef = useRef(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return undefined;

    if (isPlaying) {
      let cancelled = false;
      audio.play().catch(() => {
        if (!cancelled) setIsPlaying(false);
      });
      return () => {
        cancelled = true;
      };
    } else {
      audio.pause();
    }
  }, [isPlaying, setIsPlaying]);

  return (
    <div className={`our-song-player${isPlaying ? ' is-playing' : ''}`}>
      <audio
        ref={audioRef}
        src={song}
        loop
        preload="auto"
      />
      <button
        type="button"
        className="our-song-button"
        onClick={() => setIsPlaying((playing) => !playing)}
        aria-label={isPlaying ? 'Pause Our Song' : 'Play Our Song'}
        aria-pressed={isPlaying}
      >
        <span className="gift-hearts" aria-hidden="true">
          <span>♥</span>
          <span>♥</span>
          <span>♥</span>
        </span>
        <span className="gift-lid" aria-hidden="true" />
        <span className="gift-box" aria-hidden="true">
          <span className="gift-ribbon" />
        </span>
      </button>
      <span className="our-song-status" role="status" aria-live="polite">
        Music {isPlaying ? 'On' : 'Off'}
      </span>
    </div>
  );
}

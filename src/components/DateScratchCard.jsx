import { useEffect, useRef, useState } from 'react';
import { weddingData } from '../data/weddingData';

const confettiPieces = Array.from({ length: 10 }, (_, index) => index);

export default function DateScratchCard() {
  const canvasRef = useRef(null);
  const isScratching = useRef(false);
  const scratchMoves = useRef(0);
  const isRevealedRef = useRef(false);
  const hasScratched = useRef(false);
  const [isRevealed, setIsRevealed] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const drawLayer = () => {
      const bounds = canvas.getBoundingClientRect();
      if (!bounds.width || !bounds.height) return;

      const pixelRatio = window.devicePixelRatio || 1;
      canvas.width = Math.round(bounds.width * pixelRatio);
      canvas.height = Math.round(bounds.height * pixelRatio);

      const context = canvas.getContext('2d');
      if (!context) return;
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

      const colors = getComputedStyle(document.documentElement);
      const gradient = context.createLinearGradient(0, 0, bounds.width, bounds.height);
      gradient.addColorStop(0, colors.getPropertyValue('--rose-gold').trim());
      gradient.addColorStop(0.52, colors.getPropertyValue('--rose-blush').trim());
      gradient.addColorStop(1, colors.getPropertyValue('--rose-gold').trim());
      context.fillStyle = gradient;
      context.fillRect(0, 0, bounds.width, bounds.height);

      context.fillStyle = 'rgba(255, 246, 243, 0.22)';
      for (let x = 14; x < bounds.width; x += 24) {
        for (let y = 12; y < bounds.height; y += 24) {
          context.beginPath();
          context.arc(x, y, 1.2, 0, Math.PI * 2);
          context.fill();
        }
      }

      context.fillStyle = '#FFF6F3';
      context.font = '600 17px "Cormorant Garamond", Georgia, serif';
      context.textAlign = 'center';
      context.textBaseline = 'middle';
      context.fillText('Scratch to reveal the venue', bounds.width / 2, bounds.height / 2);
    };

    drawLayer();
    const observer = new ResizeObserver(() => {
      if (!hasScratched.current && !isRevealedRef.current) drawLayer();
    });
    observer.observe(canvas);
    return () => observer.disconnect();
  }, []);

  const revealVenue = () => {
    if (isRevealedRef.current) return;
    isRevealedRef.current = true;
    setIsRevealed(true);
    setShowConfetti(true);
  };

  const checkScratchProgress = () => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context || isRevealedRef.current) return;

    const pixels = context.getImageData(0, 0, canvas.width, canvas.height).data;
    let clearedPixels = 0;
    const totalPixels = pixels.length / 4;

    for (let index = 3; index < pixels.length; index += 4) {
      if (pixels[index] < 32) clearedPixels += 1;
    }

    if (clearedPixels / totalPixels >= 0.5) revealVenue();
  };

  const scratchAt = (event) => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context || !isScratching.current || isRevealedRef.current) return;

    const bounds = canvas.getBoundingClientRect();
    const x = event.clientX - bounds.left;
    const y = event.clientY - bounds.top;
    context.globalCompositeOperation = 'destination-out';
    context.lineWidth = 30;
    context.lineCap = 'round';
    context.lineJoin = 'round';
    context.lineTo(x, y);
    context.stroke();
    context.beginPath();
    context.moveTo(x, y);

    scratchMoves.current += 1;
    if (scratchMoves.current % 4 === 0) checkScratchProgress();
  };

  const handlePointerDown = (event) => {
    if (isRevealedRef.current) return;
    event.preventDefault();
    isScratching.current = true;
    hasScratched.current = true;
    scratchMoves.current = 0;
    event.currentTarget.setPointerCapture(event.pointerId);

    const context = canvasRef.current?.getContext('2d');
    if (context) {
      const bounds = event.currentTarget.getBoundingClientRect();
      const x = event.clientX - bounds.left;
      const y = event.clientY - bounds.top;
      context.globalCompositeOperation = 'destination-out';
      context.beginPath();
      context.arc(x, y, 15, 0, Math.PI * 2);
      context.fill();
      context.beginPath();
      context.moveTo(x, y);
    }
  };

  const handlePointerUp = (event) => {
    if (!isScratching.current) return;
    scratchAt(event);
    isScratching.current = false;
    checkScratchProgress();
  };

  return (
    <section className="scratch-section" aria-label="Wedding venue reveal">
      <div className="scratch-card">
        <p className="scratch-eyebrow">A little surprise</p>
        <p
          id="scratch-revealed-venue"
          className="scratch-date"
          aria-live="polite"
          aria-hidden={!isRevealed}
        >
          {weddingData.venue.name}
        </p>
        <p className="scratch-instruction">Scratch to reveal the venue</p>
        <canvas
          ref={canvasRef}
          className={`scratch-layer${isRevealed ? ' is-revealed' : ''}`}
          aria-hidden="true"
          onPointerDown={handlePointerDown}
          onPointerMove={scratchAt}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onLostPointerCapture={handlePointerUp}
          onContextMenu={(event) => event.preventDefault()}
          width={700}
          height={220}
        />
        {showConfetti && (
          <div className="scratch-confetti" aria-hidden="true">
            {confettiPieces.map((piece) => (
              <span key={piece} />
            ))}
          </div>
        )}
      </div>
      <button
        type="button"
        className="scratch-reveal-button"
        onClick={revealVenue}
        aria-controls="scratch-revealed-venue"
      >
        Reveal wedding venue
      </button>
    </section>
  );
}

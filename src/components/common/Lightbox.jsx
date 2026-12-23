import { useState, useEffect } from 'react';
import { mediaUrl } from '../../lib/api';

export const Icon = ({ d, className = 'h-5 w-5' }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={d} />
  </svg>
);

/* Full-screen photo viewer: arrows, Esc, and swipe on phones. */
const Lightbox = ({ photos, index, onClose, onMove }) => {
  const [touchX, setTouchX] = useState(null);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onMove(1);
      if (e.key === 'ArrowLeft') onMove(-1);
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [onClose, onMove]);

  return (
    <div role="dialog" aria-modal="true" aria-label="Photo viewer"
      className="fixed inset-0 z-[100] flex items-center justify-center bg-primary-dark/95 backdrop-blur-sm"
      onClick={(e) => e.target === e.currentTarget && onClose()}
      onTouchStart={(e) => setTouchX(e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX === null) return;
        const dx = e.changedTouches[0].clientX - touchX;
        if (Math.abs(dx) > 40) onMove(dx < 0 ? 1 : -1);
        setTouchX(null);
      }}>
      <img src={mediaUrl(photos[index])} alt="" className="max-h-[85svh] max-w-[92vw] rounded-lg object-contain shadow-2xl" />

      <button type="button" onClick={onClose} aria-label="Close"
        className="absolute right-4 top-4 rounded-full bg-white/10 p-2.5 text-white transition-colors hover:bg-white/20">
        <Icon d="M6 18L18 6M6 6l12 12" />
      </button>
      {photos.length > 1 && (
        <>
          <button type="button" onClick={() => onMove(-1)} aria-label="Previous photo"
            className="absolute left-3 top-1/2 hidden -translate-y-1/2 rounded-full bg-white/10 p-3 text-white transition-colors hover:bg-white/20 sm:block">
            <Icon d="M15 19l-7-7 7-7" />
          </button>
          <button type="button" onClick={() => onMove(1)} aria-label="Next photo"
            className="absolute right-3 top-1/2 hidden -translate-y-1/2 rounded-full bg-white/10 p-3 text-white transition-colors hover:bg-white/20 sm:block">
            <Icon d="M9 5l7 7-7 7" />
          </button>
          <p className="absolute bottom-5 left-1/2 -translate-x-1/2 text-sm text-white/70">{index + 1} / {photos.length}</p>
        </>
      )}
    </div>
  );
};

export default Lightbox;

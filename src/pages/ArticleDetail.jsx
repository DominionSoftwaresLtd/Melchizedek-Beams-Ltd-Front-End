import { useState, useEffect, useCallback } from 'react';
import { useParams, Link } from 'react-router-dom';

import { API, mediaUrl } from '../lib/api';

const full = (d) => new Date(d).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
const time = (d) => new Date(d).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });

const Icon = ({ d, className = 'h-5 w-5' }) => (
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

const ArticleDetail = () => {
  const { slug }              = useParams();
  const [post, setPost]       = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState('');
  const [viewing, setViewing] = useState(null);

  useEffect(() => {
    fetch(`${API}/articles/${slug}`)
      .then((r) => r.json())
      .then((d) => { if (d.success) setPost(d.data); else setError('This post could not be found.'); })
      .catch(() => setError('Could not load this post.'))
      .finally(() => setLoading(false));
  }, [slug]);

  const photos = post
    ? [post.featuredImage, ...(post.images || [])]
        .filter((src) => src && !src.includes('/images/articles/default'))
        .filter((src, i, all) => all.indexOf(src) === i)
    : [];

  const move = useCallback((step) => setViewing((i) => (i + step + photos.length) % photos.length), [photos.length]);
  const close = useCallback(() => setViewing(null), []);

  if (loading) return (
    <div className="flex min-h-[60vh] items-center justify-center bg-cream">
      <div className="h-7 w-7 animate-spin rounded-full border-2 border-primary border-t-transparent" />
    </div>
  );

  if (error || !post) return (
    <div className="flex min-h-[60vh] items-center justify-center bg-cream px-4 text-center">
      <div>
        <p className="mb-5 text-gray-600">{error || 'This post could not be found.'}</p>
        <Link to="/news" className="btn btn-primary !rounded-lg">Back to News</Link>
      </div>
    </div>
  );

  const [coverPhoto, ...more] = photos;
  const date = post.eventDate || post.createdAt;
  const hasTime = post.eventDate && time(post.eventDate) !== '00:00';

  return (
    <div className="bg-cream">
      <article className="container-custom max-w-4xl py-8 md:py-14">
        <Link to="/news" className="inline-flex items-center gap-1.5 text-sm font-medium text-gray-500 transition-colors hover:text-primary">
          <Icon d="M15 19l-7-7 7-7" className="h-4 w-4" /> News
        </Link>

        <h1 className="mt-4 font-display text-3xl leading-tight text-primary-dark text-balance md:text-5xl">{post.title}</h1>

        <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-[15px] text-gray-600">
          <span className="inline-flex items-center gap-2">
            <Icon d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" className="h-4 w-4 text-secondary-dark" />
            {full(date)}{hasTime && `, ${time(post.eventDate)}`}
          </span>
          {post.eventVenue && (
            <span className="inline-flex items-center gap-2">
              <Icon d="M17.657 16.657L13.414 20.9a2 2 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0zM15 11a3 3 0 11-6 0 3 3 0 016 0z" className="h-4 w-4 text-secondary-dark" />
              {post.eventVenue}
            </span>
          )}
        </div>

        {coverPhoto && (
          <button type="button" onClick={() => setViewing(0)} className="mt-8 block w-full overflow-hidden rounded-2xl bg-gray-100">
            <img src={mediaUrl(coverPhoto)} alt={post.title} className="max-h-[70svh] w-full object-cover" />
          </button>
        )}

        <div className="mt-8 max-w-3xl whitespace-pre-line text-[17px] leading-8 text-gray-700 md:mt-10">
          {post.content}
        </div>

        {more.length > 0 && (
          <section className="mt-12 md:mt-16">
            <h2 className="font-display text-2xl text-primary-dark md:text-3xl">Photos</h2>
            <div className="mt-5 grid grid-cols-2 gap-2 sm:gap-3 md:grid-cols-3">
              {more.map((src, i) => (
                <button key={src} type="button" onClick={() => setViewing(i + 1)}
                  className={`group overflow-hidden rounded-xl bg-gray-100 ${more.length % 2 && i === 0 ? 'col-span-2 md:col-span-1' : ''}`}>
                  <img src={mediaUrl(src)} alt="" loading="lazy" decoding="async"
                    className="aspect-[4/3] h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                </button>
              ))}
            </div>
          </section>
        )}
      </article>

      {viewing !== null && <Lightbox photos={photos} index={viewing} onClose={close} onMove={move} />}
    </div>
  );
};

export default ArticleDetail;

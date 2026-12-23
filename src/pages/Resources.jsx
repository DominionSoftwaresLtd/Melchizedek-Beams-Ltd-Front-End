import { useState, useEffect, useCallback } from 'react';
import PageHero from '../components/common/PageHero';
import Reveal from '../components/common/Reveal';
import Lightbox, { Icon } from '../components/common/Lightbox';
import BibleReader from '../components/resources/BibleReader';
import { LogoMark } from '../components/common/Logo';
import { API, mediaUrl } from '../lib/api';
import { youtubeId } from '../lib/media';

const FILTERS = [
  { id: 'all',   label: 'All' },
  { id: 'PDF',   label: 'Documents' },
  { id: 'Video', label: 'Videos' },
  { id: 'Photo', label: 'Photos' },
  { id: 'Link',  label: 'Links' },
];

const ICONS = {
  PDF:   'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z',
  Video: 'M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z M21 12a9 9 0 11-18 0 9 9 0 0118 0z',
  Photo: 'M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z',
  Link:  'M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14',
};
const ACTION = { PDF: 'Read', Video: 'Watch', Photo: 'View photos', Link: 'Visit' };
const LABEL  = { PDF: 'Document', Video: 'Video', Photo: 'Photos', Link: 'Link' };

const sizeText = (b) => (b ? (b > 1048576 ? `${(b / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(b / 1024))} KB`) : '');
const host = (u) => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch { return ''; } };

const coverOf = (r) => {
  if (r.thumbnail) return mediaUrl(r.thumbnail);
  if (r.kind === 'Photo') return mediaUrl(r.images?.[0] || r.url);
  if (r.kind === 'Video') { const id = youtubeId(r.url); return id ? `https://i.ytimg.com/vi/${id}/hqdefault.jpg` : ''; }
  return '';
};

/* The visual at the top of each card. */
const Cover = ({ r }) => {
  const src = coverOf(r);
  return (
    <div className="relative aspect-[16/10] overflow-hidden bg-primary-dark">
      {src ? (
        <img src={src} alt="" loading="lazy" decoding="async"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
      ) : r.kind === 'PDF' ? (
        // A book-like cover for documents without an image
        <div className="flex h-full items-center justify-center bg-gradient-to-br from-primary-dark via-primary to-primary-light p-6">
          <div className="relative flex h-full max-h-40 w-28 flex-col justify-between rounded-r-md rounded-l-sm border-l-4 border-secondary bg-cream p-3 shadow-2xl transition-transform duration-500 group-hover:-rotate-2">
            <p className="line-clamp-4 font-display text-[11px] leading-tight text-primary-dark">{r.title}</p>
            <LogoMark tone="dark" className="h-7 w-7 self-end opacity-70" small />
          </div>
        </div>
      ) : (
        <div className="flex h-full items-center justify-center bg-gradient-to-br from-primary-dark to-primary">
          <span className="font-display text-2xl text-white/80">{host(r.url)}</span>
        </div>
      )}

      {r.kind === 'Video' && (
        <span className="absolute inset-0 flex items-center justify-center bg-primary-dark/20 transition-colors group-hover:bg-primary-dark/35">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/95 text-primary-dark shadow-xl transition-transform duration-300 group-hover:scale-110">
            <svg className="ml-1 h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>
          </span>
        </span>
      )}
      {r.kind === 'Photo' && (r.images?.length || 0) > 1 && (
        <span className="absolute bottom-3 right-3 rounded-full bg-primary-dark/80 px-3 py-1 text-xs font-medium text-white backdrop-blur">{r.images.length} photos</span>
      )}
      <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-primary-dark shadow">
        <Icon d={ICONS[r.kind]} className="h-3.5 w-3.5 text-secondary-dark" /> {LABEL[r.kind]}
      </span>
    </div>
  );
};

/* Plays a YouTube video in place. */
const VideoModal = ({ r, onClose }) => {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [onClose]);
  return (
    <div role="dialog" aria-modal="true" aria-label={r.title}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-primary-dark/95 p-4 backdrop-blur-sm"
      onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="w-full max-w-5xl">
        <div className="aspect-video overflow-hidden rounded-xl bg-black shadow-2xl">
          <iframe title={r.title} className="h-full w-full" allowFullScreen
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            src={`https://www.youtube-nocookie.com/embed/${youtubeId(r.url)}?autoplay=1&rel=0`} />
        </div>
        <p className="mt-4 font-display text-xl text-white">{r.title}</p>
      </div>
      <button type="button" onClick={onClose} aria-label="Close"
        className="absolute right-4 top-4 rounded-full bg-white/10 p-2.5 text-white transition-colors hover:bg-white/20">
        <Icon d="M6 18L18 6M6 6l12 12" />
      </button>
    </div>
  );
};

const Resources = () => {
  const [items, setItems]     = useState([]);
  const [filter, setFilter]   = useState('all');
  const [video, setVideo]     = useState(null);
  const [album, setAlbum]     = useState(null);   // { photos, index }

  useEffect(() => {
    fetch(`${API}/resources`).then((r) => r.json()).then((d) => { if (d.success) setItems(d.data); }).catch(() => {});
  }, []);

  const count = (k) => items.filter((r) => r.kind === k).length;
  const shown = filter === 'all' ? items : items.filter((r) => r.kind === filter);
  const filters = FILTERS.filter((f) => f.id === 'all' || count(f.id) > 0);

  const open = (r) => {
    fetch(`${API}/resources/${r._id}/download`).catch(() => {});   // count opens
    if (r.kind === 'Video' && youtubeId(r.url)) return setVideo(r);
    if (r.kind === 'Photo') return setAlbum({ photos: r.images?.length ? r.images : [r.url], index: 0 });
    window.open(mediaUrl(r.url), '_blank', 'noopener,noreferrer');
  };

  const moveAlbum = useCallback((step) => setAlbum((a) => ({ ...a, index: (a.index + step + a.photos.length) % a.photos.length })), []);
  const closeAlbum = useCallback(() => setAlbum(null), []);
  const closeVideo = useCallback(() => setVideo(null), []);

  return (
    <div className="bg-cream">
      <PageHero slim rule={false} title="Resources" image="/images/community/bible-study-workshop.webp" />

      {/* ── The Bible ── */}
      <section className="relative isolate overflow-x-clip bg-primary-dark pb-12 pt-4 md:pb-20 md:pt-6">
        <LogoMark tone="light" className="pointer-events-none absolute -right-24 -top-24 -z-10 hidden h-[28rem] w-[28rem] opacity-[0.04] lg:block" />
        <div className="absolute -left-40 bottom-0 -z-10 h-[420px] w-[420px] rounded-full bg-secondary-light/10 blur-3xl" aria-hidden="true" />
        <div className="container-custom max-w-5xl">
          <Reveal className="mb-6 text-center md:mb-8">
            <h2 className="font-display text-3xl text-white md:text-5xl">The Holy <em className="font-medium italic text-secondary-light">Bible</em></h2>
            <p className="mx-auto mt-3 max-w-xl text-white/70">&ldquo;Your word is a lamp to my feet and a light to my path.&rdquo; <span className="whitespace-nowrap text-secondary-light">Psalm 119:105</span></p>
            {items.length > 0 && (
              <a href="#library" onClick={(e) => { e.preventDefault(); document.getElementById('library')?.scrollIntoView({ behavior: 'smooth' }); }}
                className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:border-secondary-light hover:text-secondary-light">
                Study library: documents, videos &amp; photos
                <Icon d="M19 14l-7 7m0 0l-7-7m7 7V3" className="h-4 w-4" />
              </a>
            )}
          </Reveal>
          <BibleReader />
        </div>
      </section>

      {/* ── Library (uploaded by the admin) ── */}
      {items.length > 0 && (
        <section id="library" className="scroll-mt-28 py-12 md:py-20 lg:scroll-mt-32">
          <div className="container-custom">
            <div className="mb-8 flex flex-col gap-5 md:mb-10 md:flex-row md:items-end md:justify-between">
              <h2 className="section-title">Study <em className="font-medium italic text-secondary">library</em></h2>
              {filters.length > 2 && (
                <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 md:mx-0 md:px-0" role="tablist">
                  {filters.map((f) => (
                    <button key={f.id} type="button" role="tab" aria-selected={filter === f.id} onClick={() => setFilter(f.id)}
                      className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition-colors ${filter === f.id ? 'bg-primary-dark text-white' : 'bg-white text-primary ring-1 ring-primary/10 hover:ring-primary/30'}`}>
                      {f.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {shown.map((r, i) => (
                <Reveal key={r._id} delay={(i % 3) * 80}>
                  <button type="button" onClick={() => open(r)}
                    className="group flex h-full w-full flex-col overflow-hidden rounded-2xl bg-white text-left ring-1 ring-primary/5 transition-all duration-500 hover:-translate-y-1 hover:shadow-lift">
                    <Cover r={r} />
                    <div className="flex flex-1 flex-col p-5 md:p-6">
                      <h3 className="font-display text-xl leading-snug text-primary-dark transition-colors group-hover:text-secondary-dark">{r.title}</h3>
                      {r.description && <p className="mt-2 line-clamp-3 text-[15px] leading-relaxed text-gray-600">{r.description}</p>}
                      <div className="mt-auto flex items-center justify-between gap-3 pt-5 text-sm">
                        <span className="inline-flex items-center gap-1.5 font-semibold text-primary">
                          {ACTION[r.kind]}
                          <Icon d="M17 8l4 4m0 0l-4 4m4-4H3" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                        </span>
                        <span className="text-gray-400">
                          {r.kind === 'PDF' ? sizeText(r.fileSize) : r.kind === 'Link' ? host(r.url) : ''}
                        </span>
                      </div>
                    </div>
                  </button>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {video && <VideoModal r={video} onClose={closeVideo} />}
      {album && <Lightbox photos={album.photos} index={album.index} onClose={closeAlbum} onMove={moveAlbum} />}
    </div>
  );
};

export default Resources;

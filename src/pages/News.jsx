import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

import { API, mediaUrl } from '../lib/api';
import PageHero from '../components/common/PageHero';
import Reveal from '../components/common/Reveal';
import { LogoMark } from '../components/common/Logo';

const day   = (d) => new Date(d).toLocaleDateString('en-GB', { day: '2-digit' });
const month = (d) => new Date(d).toLocaleDateString('en-GB', { month: 'short' });
const full  = (d) => new Date(d).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'long', year: 'numeric' });

const cover = (a) => (a.featuredImage && !a.featuredImage.includes('/images/articles/default') ? a.featuredImage : a.images?.[0]);
const photoCount = (a) => (cover(a) ? 1 : 0) + (a.images?.filter((x) => x !== cover(a)).length || 0);
const when = (a) => a.eventDate || a.createdAt;

/* Image or a branded placeholder when a post has no photo. */
const Cover = ({ a, className = '' }) => {
  const src = cover(a);
  return (
    <div className={`relative overflow-hidden bg-primary-dark ${className}`}>
      {src ? (
        <img src={mediaUrl(src)} alt="" loading="lazy" decoding="async"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
      ) : (
        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-primary-dark to-primary">
          <LogoMark tone="light" className="h-24 w-24 opacity-25" />
        </div>
      )}
      <div className="absolute left-4 top-4 rounded-xl bg-white px-3 py-2 text-center shadow-lg">
        <p className="font-display text-2xl leading-none text-primary-dark">{day(when(a))}</p>
        <p className="mt-1 text-[11px] font-semibold uppercase tracking-wider text-secondary-dark">{month(when(a))}</p>
      </div>
      {photoCount(a) > 1 && (
        <span className="absolute bottom-3 right-3 rounded-full bg-primary-dark/80 px-3 py-1 text-xs font-medium text-white backdrop-blur">
          {photoCount(a)} photos
        </span>
      )}
    </div>
  );
};

const Meta = ({ a, light = false }) => (
  <p className={`text-sm ${light ? 'text-white/70' : 'text-gray-500'}`}>
    {full(when(a))}{a.eventVenue && <> · {a.eventVenue}</>}
  </p>
);

const News = () => {
  const [posts, setPosts]     = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API}/articles?published=true`)
      .then((r) => r.json())
      .then((d) => { if (d.success) setPosts(d.data); })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const [lead, ...rest] = posts;

  return (
    <div className="bg-cream">
      <PageHero slim title="News" image="/images/community/word-ministry-podium.webp" />

      <section className="py-10 md:py-16">
        <div className="container-custom">
          {loading ? (
            <div className="py-24 text-center">
              <div className="mx-auto h-7 w-7 animate-spin rounded-full border-2 border-primary border-t-transparent" />
            </div>
          ) : !posts.length ? (
            <div className="mx-auto max-w-md py-20 text-center">
              <LogoMark tone="dark" className="mx-auto h-20 w-20 opacity-60" />
              <h2 className="mt-6 font-display text-2xl text-primary-dark">No events yet</h2>
              <p className="mt-2 text-gray-600">Upcoming events and highlights will appear here.</p>
            </div>
          ) : (
            <>
              {/* Latest post, featured */}
              <Reveal>
                <Link to={`/news/${lead.slug}`} className="group grid overflow-hidden rounded-2xl bg-white ring-1 ring-primary/5 transition-shadow duration-500 hover:shadow-lift md:grid-cols-12">
                  <Cover a={lead} className="aspect-[4/3] md:col-span-7 md:aspect-auto md:min-h-[420px]" />
                  <div className="flex flex-col justify-center p-6 md:col-span-5 md:p-10">
                    <Meta a={lead} />
                    <h2 className="mt-3 font-display text-2xl leading-snug text-primary-dark transition-colors group-hover:text-secondary-dark md:text-4xl md:leading-tight">{lead.title}</h2>
                    {lead.summary && <p className="mt-4 line-clamp-4 leading-relaxed text-gray-600">{lead.summary}</p>}
                    <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                      View {photoCount(lead) > 1 ? 'photos & details' : 'details'}
                      <svg className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </span>
                  </div>
                </Link>
              </Reveal>

              {rest.length > 0 && (
                <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 md:mt-10">
                  {rest.map((a, i) => (
                    <Reveal key={a._id} delay={(i % 3) * 80}>
                      <Link to={`/news/${a.slug}`} className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white ring-1 ring-primary/5 transition-all duration-500 hover:-translate-y-1 hover:shadow-lift">
                        <Cover a={a} className="aspect-[4/3]" />
                        <div className="flex flex-1 flex-col p-5 md:p-6">
                          <Meta a={a} />
                          <h3 className="mt-2 font-display text-xl leading-snug text-primary-dark transition-colors group-hover:text-secondary-dark">{a.title}</h3>
                          {a.summary && <p className="mt-2 line-clamp-2 text-[15px] leading-relaxed text-gray-600">{a.summary}</p>}
                        </div>
                      </Link>
                    </Reveal>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </div>
  );
};

export default News;

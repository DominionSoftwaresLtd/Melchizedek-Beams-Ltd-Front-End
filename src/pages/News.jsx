import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

import { API, mediaUrl } from '../lib/api';
import PageHero from '../components/common/PageHero';

const TYPE_COLORS = {
  Event:      'bg-accent text-primary',
  Devotional: 'bg-accent text-primary',
  Article:    'bg-accent text-primary',
};
const CAT_COLORS = {
  Devotionals:           'bg-accent text-primary',
  Events:                'bg-accent text-primary',
  Announcements:         'bg-blue-50 text-blue-700',
  'Discipleship Insights':'bg-accent text-primary',
  'Study Notes':          'bg-gray-100 text-gray-600',
};

const fmt = (d) => new Date(d).toLocaleDateString('en-GB', { day:'numeric', month:'short', year:'numeric' });

const News = () => {
  const [articles, setArticles] = useState([]);
  const [loading,  setLoading]  = useState(true);

  useEffect(() => {
    fetch(`${API}/articles?published=true`)
      .then(r => r.json())
      .then(d => { if (d.success) setArticles(d.data); })
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen bg-cream">

      {/* Hero */}
            <PageHero
        eyebrow="News & Devotionals"
        title="News, Events & Devotionals"
        crumb="News"
        compact
        image="/images/community/word-ministry-podium.webp"
        lead="Articles, events and devotionals from our community."
      />

      {/* Content */}
      <section className="py-14 md:py-20">
        <div className="container-custom px-4">
          {loading ? (
            <div className="py-20 text-center">
              <div className="w-7 h-7 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
            </div>
          ) : articles.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-gray-400 text-sm">No posts yet. Check back soon!</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {articles.map(a => (
                <Link key={a._id} to={`/news/${a.slug}`} className="group">
                  <div className="card h-full flex flex-col hover:-translate-y-1 transition-transform duration-300">
                    {/* Image */}
                    {a.featuredImage && !a.featuredImage.includes('default') && (
                      <div className="aspect-[16/9] overflow-hidden bg-gray-100">
                        <img loading="lazy" decoding="async" src={mediaUrl(a.featuredImage)} alt={a.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      </div>
                    )}
                    <div className="p-4 flex flex-col flex-grow">
                      {/* Type + category */}
                      <div className="flex gap-2 mb-2.5 flex-wrap">
                        <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${TYPE_COLORS[a.type||'Article']}`}>
                          {a.type || 'Article'}
                        </span>
                        <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${CAT_COLORS[a.category]||'bg-gray-100 text-gray-500'}`}>
                          {a.category}
                        </span>
                      </div>

                      {/* Event date */}
                      {a.type === 'Event' && a.eventDate && (
                        <div className="flex items-center gap-1.5 mb-2 text-purple-700 text-xs font-semibold">
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                          </svg>
                          {fmt(a.eventDate)}{a.eventVenue && ` · ${a.eventVenue}`}
                        </div>
                      )}

                      <h5 className="text-sm font-bold leading-snug mb-2 line-clamp-2 group-hover:text-secondary transition-colors">
                        {a.title}
                      </h5>
                      <p className="text-gray-600 text-sm leading-relaxed line-clamp-2 flex-grow mb-3">{a.summary}</p>

                      <div className="flex items-center justify-between text-xs text-gray-400 pt-3 border-t border-gray-100">
                        <span className="font-medium text-gray-600 truncate">{a.author}</span>
                        <span>{fmt(a.createdAt)}</span>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default News;

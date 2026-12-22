import { Link } from 'react-router-dom';
import Reveal from '../common/Reveal';
import SectionHeader from '../common/SectionHeader';

const articles = [
  { id: '1', title: 'The Heart of Discipleship: Following Christ Daily', slug: 'heart-of-discipleship', category: 'Devotionals', author: 'Rev. Samuel Kariuki', publishedDate: '2026-10-10', readTime: '5 min', image: '/images/community/word-ministry-podium.webp', summary: 'Discover what it truly means to be a disciple of Jesus in everyday life, beyond Sunday services and church activities.' },
  { id: '2', title: 'Prayer: The Foundation of Kingdom Impact', slug: 'prayer-foundation-kingdom-impact', category: 'Devotionals', author: 'Mama Esther Njeri', publishedDate: '2026-10-08', readTime: '6 min', image: '/images/community/prayer-anointing-commissioning.webp', summary: 'How prayer is not just a spiritual discipline but the very foundation of all effective ministry.' },
  { id: '3', title: 'Walking in Holiness in a Compromising World', slug: 'walking-holiness', category: 'Discipleship Insights', author: 'Sister Grace Wanjiru', publishedDate: '2026-10-05', readTime: '7 min', image: '/images/community/pulpit-teaching-session.webp', summary: 'Practical guidance on maintaining biblical standards and living a set-apart life.' },
];

const fmt = (d) => new Date(d).toLocaleDateString('en-GB', { month: 'long', year: 'numeric' });

const LatestDevotionals = () => (
  <section className="section bg-white">
    <div className="container-custom">
      <SectionHeader eyebrow="News & Updates" title="Latest from the ministry" />
      <div className="grid gap-7 md:grid-cols-3">
        {articles.map((a, i) => (
          <Reveal key={a.id} delay={i * 90}>
            <Link to={`/news/${a.slug}`} className="card card-hover group flex h-full flex-col !rounded-xl">
              <div className="relative aspect-[16/10] overflow-hidden">
                <img src={a.image} alt="" aria-hidden="true" loading="lazy" decoding="async"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <span className="absolute left-4 top-4 rounded-full bg-secondary-light px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-primary-dark">{a.category}</span>
              </div>
              <div className="flex flex-grow flex-col p-6">
                <p className="text-sm text-gray-500">{fmt(a.publishedDate)} — {a.author}</p>
                <h3 className="mt-2 font-display text-xl font-semibold leading-snug text-primary transition-colors group-hover:text-secondary-dark">{a.title}</h3>
                <p className="mt-3 flex-grow text-[15px] leading-relaxed text-gray-600 line-clamp-3">{a.summary}</p>
                <span className="mt-5 text-sm font-semibold text-secondary-dark">Read more</span>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
      <div className="mt-12 text-center">
        <Link to="/news" className="btn btn-outline !rounded-lg">View All News</Link>
      </div>
    </div>
  </section>
);

export default LatestDevotionals;

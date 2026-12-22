import { useState } from 'react';
import { Link } from 'react-router-dom';
import Reveal from '../common/Reveal';

const ministries = [
  { name: 'Discipleship',       to: '/discipleship',    text: 'Grounded leaders trained to make disciples who make disciples.', image: '/images/community/discipleship-study-tables.webp' },
  { name: 'Marketplace',        to: '/marketplace',     text: 'Restoring believers as a royal priesthood in their places of work.', image: '/images/community/marketplace-conference-session.webp' },
  { name: 'Church Planting',    to: '/church-planting', text: 'Specialty groups that help every member find their place and grow.', image: '/images/community/church-planting-leadership.webp' },
  { name: 'Life Coaching',      to: '/programmes',      text: 'Coaching and skills development for a better livelihood.', image: '/images/community/pastoral-mentorship-counsel.webp' },
  { name: 'Community Projects', to: '/about',           text: 'Social and economic projects alongside vulnerable communities.', image: '/images/community/outreach-mentorship-field.webp' },
];

/** Ministries: a photo that follows the hovered ministry, beside a numbered list. */
const CorePillars = () => {
  const [active, setActive] = useState(0);

  return (
    <section className="section bg-white">
      <div className="container-custom">
        <Reveal className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="eyebrow mb-4">What We Do</p>
            <h2 className="section-title">Our Ministries</h2>
          </div>
          <Link to="/programmes" className="btn btn-outline !rounded-lg shrink-0">View Programmes</Link>
        </Reveal>

        <div className="grid items-start gap-10 lg:grid-cols-12">
          <Reveal className="relative hidden lg:col-span-5 lg:block">
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-primary-dark shadow-lift">
              {ministries.map((m, i) => (
                <img key={m.name} src={m.image} alt="" aria-hidden="true" loading="lazy" decoding="async"
                  className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ${i === active ? 'scale-100 opacity-100' : 'scale-105 opacity-0'}`} />
              ))}
              <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/85 via-primary-dark/10 to-transparent" aria-hidden="true" />
              <div className="absolute inset-x-0 bottom-0 p-8">
                <p className="font-display text-5xl text-secondary-light">{String(active + 1).padStart(2, '0')}</p>
                <p className="mt-2 font-display text-2xl text-white">{ministries[active].name}</p>
              </div>
            </div>
            <span className="absolute -bottom-4 -left-4 -z-10 h-40 w-40 rounded-2xl bg-secondary-light/30" aria-hidden="true" />
          </Reveal>

          <ul className="lg:col-span-7">
            {ministries.map((m, i) => (
              <li key={m.name}>
                <Link
                  to={m.to}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  className={`group flex items-start gap-6 rounded-xl border-l-4 px-6 py-6 transition-all duration-300 ${
                    i === active ? 'border-secondary-light bg-cream' : 'border-transparent hover:bg-cream/60'
                  }`}
                >
                  <span className={`w-10 shrink-0 pt-1 font-display text-lg transition-colors ${i === active ? 'text-secondary' : 'text-gray-400'}`}>
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="flex-1">
                    <span className="block text-xl font-semibold text-primary">{m.name}</span>
                    <span className="mt-1.5 block text-gray-600">{m.text}</span>
                  </span>
                  <svg className={`mt-1.5 hidden h-5 w-5 shrink-0 text-secondary transition-all duration-300 sm:block ${i === active ? 'translate-x-0 opacity-100' : '-translate-x-2 opacity-0'}`}
                    fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default CorePillars;

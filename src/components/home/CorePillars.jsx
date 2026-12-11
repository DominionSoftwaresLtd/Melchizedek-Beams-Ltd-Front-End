import { Link } from 'react-router-dom';

const coreValues = [
  {
    id: 'sustainability',
    title: 'Sustainability',
    description: 'Being able to meet present and future needs in our society.',
    iconPath: 'M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15',
    iconBg: 'bg-[#E6F4F1]',
    iconColor: 'text-primary',
  },
  {
    id: 'collaboration',
    title: 'Collaboration',
    description: 'Being able to listen and support each other for the sake of a collective goal.',
    iconPath: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z',
    iconBg: 'bg-[#D97706]/10',
    iconColor: 'text-[#D97706]',
  },
  {
    id: 'equality',
    title: 'Equality',
    description: 'Striving to include compassion and fairness to treat fellow human beings with respect.',
    iconPath: 'M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3',
    iconBg: 'bg-primary/10',
    iconColor: 'text-primary',
  },
];

const pillars = [
  {
    id: 1, title: 'Marketplace · Restoration & Reformation',
    to: '/marketplace',
    description: 'Order of Melchizedek priesthood (1 Peter 2:9) — addressing foundational value gaps and needs through responsible Word study.',
    iconPath: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z',
    iconBg: 'bg-[#D97706]/10', iconColor: 'text-[#D97706]',
  },
  {
    id: 2, title: 'Church-Planting · Ephesians 4:16',
    to: '/church-planting',
    description: 'Specialty groups that help individuals find meaningful and relevant needs to fill and address using their spiritual gifts.',
    iconPath: 'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4',
    iconBg: 'bg-[#E6F4F1]', iconColor: 'text-primary',
  },
  {
    id: 3, title: 'Discipleship · Grounded Leaders',
    to: '/discipleship',
    description: 'Multiplication of grounded leaders equipped to serve as Ambassadors for Christ through evangelism, nurture, and community building.',
    iconPath: 'M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253',
    iconBg: 'bg-primary/10', iconColor: 'text-primary',
  },
  {
    id: 4, title: 'Life Coaching & Development',
    to: '/programmes',
    description: 'Life coaching, skills development, and social, economic, and community development projects for better livelihood.',
    iconPath: 'M13 10V3L4 14h7v7l9-11h-7z',
    iconBg: 'bg-[#D97706]/10', iconColor: 'text-[#D97706]',
  },
];

const CorePillars = () => (
  <section className="py-12 bg-[#FAF9F5]">
    <div className="container-custom">
      {/* Core Values */}
      <div className="text-center max-w-2xl mx-auto mb-8">
        <span className="inline-block bg-[#E6F4F1] text-primary text-[10px] font-bold px-3 py-1 rounded-full mb-2 uppercase tracking-wider">Core Values</span>
        <h2 className="text-2xl md:text-3xl mb-2">Our Core Values</h2>
        <p className="text-gray-500 text-sm">
          Enhancing our values by working with vulnerable individuals to promote a healthy, productive society and impactful life skills.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-5 mb-12">
        {coreValues.map((v) => (
          <div key={v.id} className="card p-5 text-center group cursor-default hover:border-[#D97706]/30 transition-colors">
            <div className={`w-11 h-11 ${v.iconBg} rounded-xl flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform`}>
              <svg className={`w-5 h-5 ${v.iconColor}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={v.iconPath} />
              </svg>
            </div>
            <h5 className="text-sm font-bold mb-1.5">{v.title}</h5>
            <p className="text-gray-500 text-xs leading-relaxed">{v.description}</p>
          </div>
        ))}
      </div>

      {/* Ministry & Development Pillars */}
      <div className="text-center max-w-2xl mx-auto mb-8">
        <span className="inline-block bg-[#D97706]/10 text-[#D97706] text-[10px] font-bold px-3 py-1 rounded-full mb-2 uppercase tracking-wider">Our Calling</span>
        <h2 className="text-2xl md:text-3xl mb-2">Ministry & Development Focus</h2>
        <p className="text-gray-500 text-sm">
          Guiding people to use their gifts while walking in their spiritual anointing and driving community transformation.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
        {pillars.map((p) => (
          <Link key={p.id} to={p.to} className="card p-5 text-center group hover:border-[#D97706]/40 transition-colors flex flex-col">
            <div className={`w-11 h-11 ${p.iconBg} rounded-xl flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform`}>
              <svg className={`w-5 h-5 ${p.iconColor}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={p.iconPath} />
              </svg>
            </div>
            <h5 className="text-sm font-bold mb-1.5">{p.title}</h5>
            <p className="text-gray-500 text-xs leading-relaxed flex-grow">{p.description}</p>
            <span className="mt-3 text-[11px] font-bold text-[#D97706] group-hover:underline">Learn more →</span>
          </Link>
        ))}
      </div>
    </div>
  </section>
);

export default CorePillars;

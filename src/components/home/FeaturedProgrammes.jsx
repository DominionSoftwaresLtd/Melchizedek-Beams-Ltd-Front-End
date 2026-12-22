import { Link } from 'react-router-dom';
import Reveal from '../common/Reveal';
import SectionHeader from '../common/SectionHeader';

const statusStyles = {
  'Open for Enrollment': 'bg-green-100 text-green-800',
  'Applications Open':   'bg-amber-100 text-amber-800',
  'Upcoming':            'bg-accent text-primary',
  'Active':              'bg-white text-primary',
};

const featured = [
  { id: 1, beamType: 'Foundation Beams', title: 'Foundations of Faith', duration: '8 Weeks', format: 'Online / Hybrid', status: 'Open for Enrollment',
    image: '/images/community/bible-study-workshop.webp',
    overview: 'Core spiritual discipline training covering prayer, Scripture study, salvation and basic Christian living.' },
  { id: 2, beamType: 'Pillar Beams', title: 'Melchizedeck Leadership Cohort', duration: '12 Weeks', format: 'Cohort-based', status: 'Applications Open',
    image: '/images/community/leadership-conference-delegates.webp',
    overview: 'Specialized training to equip mentors, cell group leaders and ministry heads for kingdom impact.' },
  { id: 3, beamType: 'Beam Groups', title: '1-on-1 & Micro-Group Mentorship', duration: 'Ongoing', format: 'Peer-to-Peer', status: 'Active',
    image: '/images/community/pastoral-mentorship-counsel.webp',
    overview: 'Micro accountability groups of 3–5 people for scripture memory, daily reflection and prayer watches.' },
];

const FeaturedProgrammes = () => (
  <section className="section bg-cream">
    <div className="container-custom">
      <SectionHeader
        eyebrow="Cohort Tracks"
        title="Programmes"
      />

      <div className="grid gap-7 md:grid-cols-3">
        {featured.map((p, i) => (
          <Reveal key={p.id} delay={i * 100}>
            <article className="card card-hover group flex h-full flex-col">
              <div className="relative aspect-[16/10] overflow-hidden">
                <img src={p.image} alt="" aria-hidden="true" loading="lazy" decoding="async"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/70 to-transparent" aria-hidden="true" />
                <span className={`absolute right-4 top-4 pill ${statusStyles[p.status]}`}>{p.status}</span>
                <span className="absolute bottom-4 left-5 text-xs font-bold uppercase tracking-[0.18em] text-secondary-light">{p.beamType}</span>
              </div>
              <div className="flex flex-grow flex-col p-6 md:p-7">
                <h3 className="font-sans text-xl font-bold text-primary">{p.title}</h3>
                <p className="mt-2 text-sm text-gray-500">{p.duration} · {p.format}</p>
                <p className="mt-4 flex-grow text-[15px] leading-relaxed text-gray-600">{p.overview}</p>
                <Link to="/programmes" className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-primary group-hover:text-secondary-dark">
                  View details
                </Link>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-14 text-center">
        <Link to="/programmes" className="btn btn-secondary btn-lg">All Programmes</Link>
      </Reveal>
    </div>
  </section>
);

export default FeaturedProgrammes;

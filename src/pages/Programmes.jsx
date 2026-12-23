import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import PageHero from '../components/common/PageHero';
import Reveal from '../components/common/Reveal';
import WhatsAppIcon from '../components/common/WhatsAppIcon';
import { POLICY_OF_ADMINISTRATION, SPECIALTY_GROUPS_VISION, MISSION, MAIN_OBJECTIVE } from '../data/ministryIdentity';
import { whatsappWith } from '../lib/contact';

const pillarImages = {
  discipleship: '/images/community/discipleship-study-tables.webp',
  'church-planting': '/images/community/church-planting-leadership.webp',
  marketplace: '/images/community/marketplace-conference-session.webp',
};

// Discipleship first: it is the ministry's core mandate.
const pillars = ['discipleship', 'church-planting', 'marketplace']
  .map((id) => POLICY_OF_ADMINISTRATION.find((p) => p.id === id));

const outreach = [
  {
    id: 'evangelism',
    title: 'Evangelism & Nurture',
    text: 'Equipping every believer as an Ambassador for Christ (2 Corinthians 5:20).',
    image: '/images/community/youth-nurture-outreach.webp',
  },
  {
    id: 'life-coaching',
    title: 'Life Coaching & Skills',
    text: MISSION.replace(/^To /, '').replace(/^./, (c) => c.toUpperCase()),
    image: '/images/community/pastoral-mentorship-counsel.webp',
  },
  {
    id: 'community-development',
    title: 'Community Development',
    text: MAIN_OBJECTIVE.replace(/^To create an organization that will /, '').replace(/^./, (c) => c.toUpperCase()),
    image: '/images/community/community-outreach-certificate.webp',
  },
];

const Arrow = () => (
  <svg className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
  </svg>
);

const Programmes = () => {
  const { hash, key } = useLocation();

  // "Programmes" opens the page at the top; a specific programme scrolls to its section.
  // Depending on `key` makes a repeat click on the same link scroll again.
  useEffect(() => {
    const t = setTimeout(() => {
      const el = hash && document.getElementById(hash.slice(1));
      if (el) el.scrollIntoView({ behavior: 'smooth' });
      else window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 80);
    return () => clearTimeout(t);
  }, [hash, key]);

  return (
  <div>
    <PageHero slim title="Programmes" image="/images/community/leadership-training-delegates.webp" />

    {/* ── The three pillars, as alternating editorial rows ── */}
    <section className="bg-cream py-10 md:py-14">
      <div className="container-custom space-y-10 md:space-y-14">
        {pillars.map((p, i) => (
          <Reveal key={p.id} id={p.id} className="scroll-mt-[128px] lg:scroll-mt-[140px] grid items-center gap-7 md:grid-cols-12 md:gap-12">
            <div className={`md:col-span-6 ${i % 2 ? 'md:order-2' : ''}`}>
              <div className="aspect-[4/3] overflow-hidden rounded-2xl">
                <img src={pillarImages[p.id]} alt="" aria-hidden="true" loading={i ? 'lazy' : 'eager'} decoding="async"
                  className="h-full w-full object-cover" />
              </div>
            </div>

            <div className="md:col-span-6">
              <h2 className="font-display text-3xl text-primary-dark md:text-[2.5rem] md:leading-tight">{p.pillar.replace('-', ' ')}</h2>
              <p className="mt-4 leading-relaxed text-gray-600">{p.summary}</p>
              <ul className="mt-6 space-y-3">
                {p.points.map((pt) => (
                  <li key={pt} className="flex gap-3 text-[15px] leading-relaxed text-gray-700">
                    <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-secondary" aria-hidden="true" />
                    {pt}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </section>

    {/* ── Specialty groups ── */}
    <section id="specialty-groups" className="relative isolate scroll-mt-[108px] lg:scroll-mt-[120px] overflow-hidden bg-primary-dark py-12 text-white md:py-16">
      <img src="/images/community/word-study-fellowship-teaching.webp" alt="" aria-hidden="true" loading="lazy"
        className="absolute inset-0 -z-20 h-full w-full object-cover opacity-20" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-primary-dark via-primary-dark/95 to-primary-dark/70" aria-hidden="true" />
      <div className="container-custom grid items-end gap-8 lg:grid-cols-12">
        <Reveal className="lg:col-span-8">
          <h2 className="font-display text-3xl text-white md:text-5xl md:leading-tight">{SPECIALTY_GROUPS_VISION.title}</h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/80 md:text-xl">{SPECIALTY_GROUPS_VISION.statement}</p>
          <p className="mt-5 font-display italic text-secondary-light">{SPECIALTY_GROUPS_VISION.scripture}</p>
        </Reveal>
        <Reveal delay={120} className="lg:col-span-4 lg:text-right">
          <a href={whatsappWith('Hello Melchizedeck Beams, I would like to join a specialty group.')} target="_blank" rel="noopener noreferrer"
            className="btn btn-primary btn-lg !rounded-lg inline-flex items-center gap-2">
            <WhatsAppIcon className="h-5 w-5" /> Join a group
          </a>
        </Reveal>
      </div>
    </section>

    {/* ── Outreach & development ── */}
    <section className="bg-white pt-10 pb-4 md:pt-14 md:pb-6">
      <div className="container-custom">
        <Reveal className="mb-8 md:mb-10">
          <h2 className="section-title">Outreach &amp; <em className="font-medium italic text-secondary">development</em></h2>
        </Reveal>
        <div className="grid gap-6 md:grid-cols-3">
          {outreach.map((o, i) => (
            <Reveal key={o.title} id={o.id} delay={i * 100} className="scroll-mt-[128px] lg:scroll-mt-[140px]">
              <a href={whatsappWith(`Hello Melchizedeck Beams, I would like to know more about ${o.title}.`)} target="_blank" rel="noopener noreferrer"
                className="group block h-full">
                <div className="aspect-[4/3] overflow-hidden rounded-2xl">
                  <img src={o.image} alt="" aria-hidden="true" loading="lazy" decoding="async"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
                <h3 className="mt-5 font-display text-2xl text-primary-dark">{o.title}</h3>
                <p className="mt-2 leading-relaxed text-gray-600">{o.text}</p>
                <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary group-hover:text-secondary-dark">
                  Enquire <Arrow />
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  </div>
  );
};

export default Programmes;

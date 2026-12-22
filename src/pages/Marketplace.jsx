import { Link } from 'react-router-dom';
import { CORE_VALUES, FOUNDATIONAL_LOVE, MAIN_OBJECTIVE } from '../data/ministryIdentity';
import PageHero from '../components/common/PageHero';

const pillars = [
  {
    title: 'Order of Melchizedek Priesthood',
    scripture: '1 Peter 2:9 · Genesis 14:18',
    description:
      'A royal and professional priesthood to restore believers in the marketplace — bringing righteousness, integrity, and godly service into daily work.',
    accent: 'border-t-4 border-t-secondary',
  },
  {
    title: 'Bold & Imaginative Reformation',
    scripture: 'Foundational Values · Gaps & Needs',
    description:
      'Melchizedek lays grievances for reformation that are bold and imaginative because all believers are priests — addressing gaps in foundational values.',
    accent: 'border-t-4 border-t-primary',
  },
  {
    title: 'Responsible Word Study for Laymen',
    scripture: '2 Timothy 2:15',
    description:
      'Guiding laymen into responsible study of God\'s Word so they can be actively involved in ministry — using their gifts while walking in their spiritual anointing.',
    accent: 'border-t-4 border-t-secondary',
  },
];

const spheres = [
  {
    title: 'Business, Trade & Entrepreneurship',
    description:
      'Cultivating ethical enterprise, servant leadership, and Kingdom values in commerce, finance, and workplace culture.',
    badge: 'Economic Stewardship',
  },
  {
    title: 'Life Coaching & Skills Development',
    description:
      'Working alongside vulnerable individuals to nurture resilience, practical livelihood skills, and sustainable personal growth.',
    badge: 'Livelihood & Resilience',
  },
  {
    title: 'Social & Community Development',
    description:
      'Identifying, developing, implementing, and monitoring social, economic, and community projects grounded in sustainability, collaboration, and equality.',
    badge: 'Community Impact',
  },
  {
    title: 'Civic & Institutional Integrity',
    description:
      'Raising ambassadors in education, healthcare, law, technology, and public service who walk in their gifts and spiritual anointing.',
    badge: 'Reformation',
  },
];

const galleryMoments = [
  {
    title: 'Marketplace & Leadership Conference',
    caption: 'Equipping professionals to integrate biblical conviction with daily excellence.',
    imageUrl: '/images/community/marketplace-conference-session.webp',
  },
  {
    title: 'Word Study & Stewardship Teaching',
    caption: 'Applying Scripture responsibly to workplace ethics, calling, and leadership.',
    imageUrl: '/images/community/pulpit-teaching-session.webp',
  },
  {
    title: 'Community Skills & Livelihood Outreach',
    caption: 'Empowering individuals with practical life skills for sustainable transformation.',
    imageUrl: '/images/community/community-outreach-certificate.webp',
  },
];

const Marketplace = () => {
  return (
    <div className="min-h-screen bg-cream">
      {/* ── Hero ── */}
            <PageHero
        eyebrow="1 Peter 2:9"
        title="Marketplace Ministry"
        crumb="Marketplace"
        image="/images/community/marketplace-conference-session.webp"
        lead="Restoring believers as a royal priesthood in their places of work."
      >
        <Link to="/programmes" className="btn btn-primary btn-lg">Join Leadership Cohort</Link>
        <Link to="/about" className="btn btn-glass btn-lg">Our Policy of Administration</Link>
      </PageHero>

      {/* ── Three Foundations ── */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container-custom">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="inline-block bg-accent text-primary text-xs font-bold px-3 py-1 rounded-full mb-2 uppercase tracking-wider">
              Restoration &amp; Reformation
            </span>
            <h2 className="text-3xl md:text-4xl mb-4">Every Believer Is a Priest in the Marketplace</h2>
            <p className="text-gray-600 text-[15px]">
              Ministry is not confined to the pulpit. God calls His people to bring righteousness, resilience, and transformation into every sphere of society.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-5 max-w-5xl mx-auto">
            {pillars.map((item) => (
              <div key={item.title} className={`card p-6 ${item.accent}`}>
                <span className="inline-block text-xs font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider mb-2 bg-accent text-primary">
                  {item.scripture}
                </span>
                <h4 className="text-base font-bold text-primary mb-2">{item.title}</h4>
                <p className="text-gray-600 text-xs leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Marketplace Spheres & Core Values ── */}
      <section className="py-16 md:py-24 bg-cream border-t border-gray-100">
        <div className="container-custom max-w-5xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="inline-block bg-secondary/10 text-secondary text-xs font-bold px-3 py-1 rounded-full mb-2 uppercase tracking-wider">
              Impact &amp; Development
            </span>
            <h2 className="text-3xl md:text-4xl mb-4">Where Faith Meets Daily Work</h2>
            <p className="text-gray-600 text-[15px]">
              Driven by Sustainability, Collaboration, and Equality to realise transformation to better livelihood.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-5 mb-6">
            {spheres.map((sphere) => (
              <div key={sphere.title} className="card p-6">
                <span className="inline-block bg-secondary/10 text-secondary text-xs font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider mb-2">
                  {sphere.badge}
                </span>
                <h4 className="text-sm font-bold text-primary mb-2">{sphere.title}</h4>
                <p className="text-gray-600 text-xs leading-relaxed">{sphere.description}</p>
              </div>
            ))}
          </div>

          <div className="card p-5 border-l-4 border-l-secondary bg-white">
            <p className="text-xs font-bold uppercase tracking-wider text-secondary mb-1">
              Main Organization Objective · {CORE_VALUES.map((v) => v.title).join(' · ')}
            </p>
            <p className="text-primary text-xs sm:text-sm font-medium leading-relaxed mb-2">{MAIN_OBJECTIVE}</p>
            <p className="text-gray-500 text-xs">
              Anchored in {FOUNDATIONAL_LOVE.title} ({FOUNDATIONAL_LOVE.scriptures.join(' · ')}).
            </p>
          </div>
        </div>
      </section>

      {/* ── Marketplace in Action ── */}
      <section className="py-16 md:py-24 bg-white border-t border-gray-100">
        <div className="container-custom">
          <div className="text-center max-w-xl mx-auto mb-8">
            <h2 className="text-3xl md:text-4xl mb-4">Marketplace Ministry in Action</h2>
            <p className="text-gray-600 text-[15px]">Conferences, stewardship workshops, and community development initiatives.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-5 max-w-5xl mx-auto">
            {galleryMoments.map((m) => (
              <div key={m.title} className="card overflow-hidden flex flex-col group">
                <div className="aspect-[4/3] overflow-hidden bg-gray-100">
                  <img loading="lazy" decoding="async"
                    src={m.imageUrl}
                    alt={m.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-4">
                  <h5 className="text-sm font-bold text-primary mb-1">{m.title}</h5>
                  <p className="text-gray-600 text-sm leading-relaxed">{m.caption}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Bottom CTA ── */}
      <section className="py-16 md:py-24 bg-primary">
        <div className="container-custom text-center max-w-xl mx-auto">
          <h2 className="text-white text-2xl mb-3">Partner or Train With Us</h2>
          <p className="text-white/75 text-sm mb-6">
            Whether you are a marketplace leader, entrepreneur, or seeking life coaching and skills development, there is a place for you.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-3">
            <Link to="/programmes" className="btn btn-primary text-sm py-2.5 px-6 justify-center">Explore Programmes</Link>
            <Link to="/about#contact" className="btn btn-glass text-sm py-2.5 px-6 justify-center">Partner With Us</Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Marketplace;

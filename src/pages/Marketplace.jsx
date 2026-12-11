import { Link } from 'react-router-dom';

const pillars = [
  {
    title: 'Order of Melchizedek Priesthood',
    scripture: '1 Peter 2:9 · Genesis 14:18',
    description:
      'Melchizedek — "king of righteousness," both king and priest — models a royal and professional priesthood where every believer ministers faithfully right in the marketplace.',
    accent: 'border-t-4 border-t-[#D97706]',
  },
  {
    title: 'Bridging Foundational Value Gaps',
    scripture: 'Psalm 11:3',
    description:
      'Addressing foundational gaps in integrity, stewardship, and purpose by laying bold, imaginative grievances for reformation rooted in biblical truth.',
    accent: 'border-t-4 border-t-primary',
  },
  {
    title: 'Responsible Word Study for Laymen',
    scripture: '2 Timothy 2:15',
    description:
      'Equipping professionals, entrepreneurs, artisans, and students to study God\'s Word responsibly and apply Scripture directly to everyday work and decisions.',
    accent: 'border-t-4 border-t-[#D97706]',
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
    imageUrl: '/images/community/marketplace-conference-session.jpg',
  },
  {
    title: 'Word Study & Stewardship Teaching',
    caption: 'Applying Scripture responsibly to workplace ethics, calling, and leadership.',
    imageUrl: '/images/community/pulpit-teaching-session.jpg',
  },
  {
    title: 'Community Skills & Livelihood Outreach',
    caption: 'Empowering individuals with practical life skills for sustainable transformation.',
    imageUrl: '/images/community/community-outreach-certificate.jpg',
  },
];

const Marketplace = () => {
  return (
    <div className="min-h-screen bg-[#FAF9F5]">
      {/* ── Hero ── */}
      <section className="bg-primary text-white py-14">
        <div className="container-custom text-center max-w-3xl mx-auto">
          <span className="inline-block bg-[#D97706]/20 text-[#D97706] text-xs font-bold px-3 py-1 rounded-full mb-3 uppercase tracking-wider">
            Ministry Pillar · 1 Peter 2:9
          </span>
          <h1 className="text-white text-3xl md:text-4xl mb-3">Marketplace · Restoration &amp; Reformation</h1>
          <p className="text-white/75 text-sm md:text-base leading-relaxed mb-6">
            Embracing a royal and professional priesthood in the order of Melchizedek — restoring believers in the
            marketplace, addressing foundational value gaps, and guiding laymen into responsible study of God&apos;s Word.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-3">
            <Link to="/programmes" className="btn btn-primary text-sm py-2.5 px-6 justify-center">
              Join Leadership Cohort
            </Link>
            <Link to="/about" className="btn bg-white/10 border border-white/25 text-white hover:bg-white/20 text-sm py-2.5 px-6 justify-center">
              Our Policy of Administration
            </Link>
          </div>
        </div>
      </section>

      {/* ── Three Foundations ── */}
      <section className="py-12 bg-white">
        <div className="container-custom">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="inline-block bg-[#E6F4F1] text-primary text-[10px] font-bold px-3 py-1 rounded-full mb-2 uppercase tracking-wider">
              Restoration &amp; Reformation
            </span>
            <h2 className="text-2xl md:text-3xl mb-2">Every Believer Is a Priest in the Marketplace</h2>
            <p className="text-gray-500 text-sm">
              Ministry is not confined to the pulpit. God calls His people to bring righteousness, resilience, and transformation into every sphere of society.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-5 max-w-5xl mx-auto">
            {pillars.map((item) => (
              <div key={item.title} className={`card p-6 ${item.accent}`}>
                <span className="inline-block text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider mb-2 bg-[#E6F4F1] text-primary">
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
      <section className="py-12 bg-[#FAF9F5] border-t border-gray-100">
        <div className="container-custom max-w-5xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="inline-block bg-[#D97706]/10 text-[#D97706] text-[10px] font-bold px-3 py-1 rounded-full mb-2 uppercase tracking-wider">
              Impact &amp; Development
            </span>
            <h2 className="text-2xl md:text-3xl mb-2">Where Faith Meets Daily Work</h2>
            <p className="text-gray-500 text-sm">
              Driven by Sustainability, Collaboration, and Equality to realise transformation to better livelihood.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-5">
            {spheres.map((sphere) => (
              <div key={sphere.title} className="card p-6">
                <span className="inline-block bg-[#D97706]/10 text-[#D97706] text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider mb-2">
                  {sphere.badge}
                </span>
                <h4 className="text-sm font-bold text-primary mb-2">{sphere.title}</h4>
                <p className="text-gray-600 text-xs leading-relaxed">{sphere.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Marketplace in Action ── */}
      <section className="py-12 bg-white border-t border-gray-100">
        <div className="container-custom">
          <div className="text-center max-w-xl mx-auto mb-8">
            <h2 className="text-2xl md:text-3xl mb-2">Marketplace Ministry in Action</h2>
            <p className="text-gray-500 text-sm">Conferences, stewardship workshops, and community development initiatives.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-5 max-w-5xl mx-auto">
            {galleryMoments.map((m) => (
              <div key={m.title} className="card overflow-hidden flex flex-col group">
                <div className="aspect-[4/3] overflow-hidden bg-gray-100">
                  <img
                    src={m.imageUrl}
                    alt={m.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-4">
                  <h5 className="text-sm font-bold text-primary mb-1">{m.title}</h5>
                  <p className="text-gray-500 text-xs leading-relaxed">{m.caption}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Bottom CTA ── */}
      <section className="py-12 bg-primary">
        <div className="container-custom text-center max-w-xl mx-auto">
          <h2 className="text-white text-2xl mb-3">Partner or Train With Us</h2>
          <p className="text-white/75 text-sm mb-6">
            Whether you are a marketplace leader, entrepreneur, or seeking life coaching and skills development, there is a place for you.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-3">
            <Link to="/programmes" className="btn btn-primary text-sm py-2.5 px-6 justify-center">Explore Programmes</Link>
            <Link to="/donate" className="btn bg-white/10 border border-white/25 text-white hover:bg-white/20 text-sm py-2.5 px-6 justify-center">Support the Mission</Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Marketplace;

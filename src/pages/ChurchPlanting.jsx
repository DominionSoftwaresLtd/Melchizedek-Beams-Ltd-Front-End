import { Link } from 'react-router-dom';
import { SPECIALTY_GROUPS_VISION, FOUNDATIONAL_LOVE } from '../data/ministryIdentity';
import PageHero from '../components/common/PageHero';

const phases = [
  {
    step: '01',
    title: 'Discern Meaningful Needs',
    description:
      'Listening to neighborhoods, campuses, and workplaces to identify real spiritual, social, and community needs waiting to be addressed.',
  },
  {
    step: '02',
    title: 'Form Specialty & Beam Groups',
    description:
      'Organizing Ephesians 4:16 specialty groups where believers discover and deploy their unique spiritual gifts in supportive fellowship.',
  },
  {
    step: '03',
    title: 'Equip Grounded Lay Leaders',
    description:
      'Training laymen in responsible Word study, prayer, pastoral care, and leadership so every member walks in their spiritual anointing.',
  },
  {
    step: '04',
    title: 'Multiply Healthy Communities',
    description:
      'Sending out self-sustaining fellowship cells and church plants marked by evangelism, nurture, collaboration, and community transformation.',
  },
];

const expressions = [
  {
    title: 'Specialty Ministry Groups',
    tag: 'Ephesians 4:16',
    description:
      'Purpose-built fellowships within the Church that help individuals find meaningful and relevant needs to fill and address using their God-given gifts.',
  },
  {
    title: 'Neighborhood & Home Fellowships',
    tag: 'Community Building',
    description:
      'Warm, accessible gatherings rooted in Scripture, mutual encouragement, prayer watches, and practical care for families and neighbors.',
  },
  {
    title: 'Youth & Campus Planting',
    tag: 'Next Generation',
    description:
      'Raising resilient young leaders through mentorship, apologetics, outreach, and vibrant discipleship communities.',
  },
  {
    title: 'Marketplace & Workplace Cells',
    tag: '1 Peter 2:9',
    description:
      'Connecting professionals and entrepreneurs in weekly prayer, accountability, and Word study right where they work.',
  },
];

const galleryMoments = [
  {
    title: 'Church Planting & Leadership Forum',
    caption: 'Equipping planters and specialty group leaders to shepherd growing fellowships.',
    imageUrl: '/images/community/church-planting-leadership.webp',
  },
  {
    title: 'Fellowship & Church Community',
    caption: 'Building Christ-centered communities marked by collaboration, care, and equality.',
    imageUrl: '/images/community/fellowship-church-community.webp',
  },
  {
    title: 'Ministry Leadership Cohort',
    caption: 'Walking alongside emerging leaders as they step into their spiritual anointing.',
    imageUrl: '/images/community/ministry-leadership-group.webp',
  },
];

const ChurchPlanting = () => {
  return (
    <div className="min-h-screen bg-cream">
      {/* ── Hero ── */}
            <PageHero
        eyebrow="Ephesians 4:16"
        title="Church Planting"
        crumb="Church Planting"
        image="/images/community/church-planting-leadership.webp"
        lead="Specialty groups that help every member find their place and grow."
      >
        <Link to="/programmes" className="btn btn-primary btn-lg">Start or Join a Beam Group</Link>
        <Link to="/about#leadership" className="btn btn-glass btn-lg">Meet Our Leadership</Link>
      </PageHero>

      {/* ── Scripture & Specialty Groups Vision Anchor ── */}
      <section className="py-14 md:py-20 bg-accent border-b border-gray-200">
        <div className="container-custom max-w-4xl mx-auto text-center space-y-4">
          <div>
            <p className="text-primary font-serif italic text-base md:text-lg leading-relaxed mb-2">
              &ldquo;From whom the whole body, joined and held together by every joint with which it is equipped,
              when each part is working properly, makes the body grow so that it builds itself up in love.&rdquo;
            </p>
            <p className="text-secondary text-xs font-bold uppercase tracking-wider">Ephesians 4:16</p>
          </div>
          <div className="bg-white rounded-xl border border-primary/15 px-5 py-4 max-w-3xl mx-auto shadow-sm">
            <p className="text-xs font-bold uppercase tracking-wider text-secondary mb-1">
              {SPECIALTY_GROUPS_VISION.title}
            </p>
            <p className="text-primary text-xs sm:text-sm font-semibold leading-relaxed">
              &ldquo;{SPECIALTY_GROUPS_VISION.statement}&rdquo;
            </p>
            <p className="text-gray-500 text-xs mt-1.5">
              Grounded in Love ({FOUNDATIONAL_LOVE.scriptures.join(' · ')})
            </p>
          </div>
        </div>
      </section>

      {/* ── How We Plant & Multiply ── */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container-custom">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="inline-block bg-accent text-primary text-xs font-bold px-3 py-1 rounded-full mb-2 uppercase tracking-wider">
              Our Approach
            </span>
            <h2 className="text-3xl md:text-4xl mb-4">From Specialty Groups to Planted Fellowships</h2>
            <p className="text-gray-600 text-[15px]">
              Healthy churches grow when ordinary believers are released to use their spiritual gifts around real needs.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-5 max-w-5xl mx-auto">
            {phases.map((item) => (
              <div key={item.step} className="card p-5 text-center">
                <div className="w-11 h-11 rounded-full bg-accent border-2 border-secondary/30 flex items-center justify-center mx-auto mb-3">
                  <span className="text-secondary font-bold text-sm">{item.step}</span>
                </div>
                <h5 className="text-sm font-bold text-primary mb-1.5">{item.title}</h5>
                <p className="text-gray-600 text-sm leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Expressions of Community ── */}
      <section className="py-16 md:py-24 bg-cream border-t border-gray-100">
        <div className="container-custom max-w-5xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="inline-block bg-secondary/10 text-secondary text-xs font-bold px-3 py-1 rounded-full mb-2 uppercase tracking-wider">
              Fellowship Expressions
            </span>
            <h2 className="text-3xl md:text-4xl mb-4">Where We Gather &amp; Plant</h2>
            <p className="text-gray-600 text-[15px]">
              Advancing evangelism, nurture, and community building across diverse settings.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-5">
            {expressions.map((exp) => (
              <div key={exp.title} className="card p-6 border-l-4 border-l-primary">
                <span className="inline-block bg-accent text-primary text-xs font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider mb-2">
                  {exp.tag}
                </span>
                <h4 className="text-sm font-bold text-primary mb-2">{exp.title}</h4>
                <p className="text-gray-600 text-xs leading-relaxed">{exp.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Church Planting in Action ── */}
      <section className="py-16 md:py-24 bg-white border-t border-gray-100">
        <div className="container-custom">
          <div className="text-center max-w-xl mx-auto mb-8">
            <h2 className="text-3xl md:text-4xl mb-4">Fellowships in Action</h2>
            <p className="text-gray-600 text-[15px]">Raising leaders and building thriving communities across Kenya and beyond.</p>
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
          <h2 className="text-white text-2xl mb-3">Called to Plant or Serve in a Specialty Group?</h2>
          <p className="text-white/75 text-sm mb-6">
            Join our Pillar Beams leadership cohort or connect with our team to explore church planting and community fellowships.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-3">
            <Link to="/programmes" className="btn btn-primary text-sm py-2.5 px-6 justify-center">Apply for Leadership Cohort</Link>
            <Link to="/gallery" className="btn bg-white/10 border border-white/25 text-white hover:bg-white/20 text-sm py-2.5 px-6 justify-center">View Community Gallery</Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ChurchPlanting;

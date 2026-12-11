import { Link } from 'react-router-dom';

const pillars = [
  {
    title: 'Evangelism & Gospel Witness',
    scripture: 'Matthew 28:18-20',
    description:
      'Equipping believers to share the Gospel with clarity and compassion, welcoming seekers into authentic fellowship and spiritual life.',
    iconPath:
      'M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z',
    iconBg: 'bg-[#E6F4F1]',
    iconColor: 'text-primary',
  },
  {
    title: 'Nurture & Responsible Word Study',
    scripture: '2 Timothy 2:15',
    description:
      'Guiding laymen into disciplined, responsible study of God\'s Word — bridging foundational value gaps through prayer, devotion, and sound doctrine.',
    iconPath:
      'M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253',
    iconBg: 'bg-[#D97706]/10',
    iconColor: 'text-[#D97706]',
  },
  {
    title: 'Life Coaching & Micro-Groups',
    scripture: 'Proverbs 27:17',
    description:
      'Intimate Beam Groups of 3–5 believers focused on scripture memory, daily reflection, prayer watches, practical life skills, and mutual accountability.',
    iconPath:
      'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z',
    iconBg: 'bg-primary/10',
    iconColor: 'text-primary',
  },
  {
    title: 'Multiplication of Grounded Leaders',
    scripture: '2 Timothy 2:2',
    description:
      'Raising faithful men and women equipped to serve as Ambassadors for Christ (2 Corinthians 5:20) and disciple others in their families, churches, and workplaces.',
    iconPath:
      'M13 10V3L4 14h7v7l9-11h-7z',
    iconBg: 'bg-[#D97706]/10',
    iconColor: 'text-[#D97706]',
  },
];

const stages = [
  { step: '01', stage: 'Spiritually Dead', focus: 'Evangelism & Awakening', desc: 'Encountering the Gospel of grace and responding in faith to Jesus Christ.' },
  { step: '02', stage: 'Spiritual Infant', focus: 'Foundations of Faith', desc: 'Learning core spiritual disciplines: prayer, Scripture reading, salvation assurance, and fellowship.' },
  { step: '03', stage: 'Spiritual Child', focus: 'Guided Nurture', desc: 'Growing in character, overcoming foundational gaps, and building healthy Christian habits.' },
  { step: '04', stage: 'Kingdom Focused', focus: 'Walking in Gifts', desc: 'Discovering spiritual gifts and serving meaningfully in specialty groups and the marketplace.' },
  { step: '05', stage: 'Disciple Maker', focus: 'Mentoring Others', desc: 'Leading micro-groups, offering life coaching, and walking beside younger believers.' },
  { step: '06', stage: 'Making Disciple Makers', focus: 'Multiplication', desc: 'Reproducing grounded leaders who equip and send out the next generation of Ambassadors for Christ.' },
];

const galleryMoments = [
  {
    title: 'Discipleship Study Tables',
    caption: 'Collaborative Word study and small-group mentoring across our cohorts.',
    imageUrl: '/images/community/discipleship-study-tables.jpg',
  },
  {
    title: 'Interactive Bible Study Workshop',
    caption: 'Equipping laymen with inductive tools to handle Scripture responsibly.',
    imageUrl: '/images/community/bible-study-workshop.jpg',
  },
  {
    title: 'Cohort Graduation & Commissioning',
    caption: 'Celebrating believers completing structured tracks and stepping into leadership.',
    imageUrl: '/images/community/discipleship-graduation-certificate.jpg',
  },
];

const Discipleship = () => {
  return (
    <div className="min-h-screen bg-[#FAF9F5]">
      {/* ── Hero ── */}
      <section className="bg-primary text-white py-14">
        <div className="container-custom text-center max-w-3xl mx-auto">
          <span className="inline-block bg-[#D97706]/20 text-[#D97706] text-xs font-bold px-3 py-1 rounded-full mb-3 uppercase tracking-wider">
            Ministry Pillar · 2 Corinthians 5:20
          </span>
          <h1 className="text-white text-3xl md:text-4xl mb-3">Discipleship &amp; Leadership Multiplication</h1>
          <p className="text-white/75 text-sm md:text-base leading-relaxed mb-6">
            Multiplying grounded leaders equipped to serve as Ambassadors for Christ — advancing evangelism,
            nurture, responsible Word study, life coaching, and community building beam by beam.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-3">
            <Link to="/programmes" className="btn btn-primary text-sm py-2.5 px-6 justify-center">
              Join a Discipleship Cohort
            </Link>
            <Link to="/resources" className="btn bg-white/10 border border-white/25 text-white hover:bg-white/20 text-sm py-2.5 px-6 justify-center">
              Explore Study Resources
            </Link>
          </div>
        </div>
      </section>

      {/* ── 4 Core Focus Areas ── */}
      <section className="py-12 bg-white">
        <div className="container-custom">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="inline-block bg-[#E6F4F1] text-primary text-[10px] font-bold px-3 py-1 rounded-full mb-2 uppercase tracking-wider">
              How We Disciple
            </span>
            <h2 className="text-2xl md:text-3xl mb-2">From First Steps to Multiplication</h2>
            <p className="text-gray-500 text-sm">
              Discipleship at Melchizedek Beams is intentional, relational, and deeply rooted in Scripture.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {pillars.map((item) => (
              <div key={item.title} className="card p-5 flex flex-col">
                <div className={`w-11 h-11 ${item.iconBg} rounded-xl flex items-center justify-center mb-3`}>
                  <svg className={`w-5 h-5 ${item.iconColor}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={item.iconPath} />
                  </svg>
                </div>
                <span className="text-[10px] font-bold text-[#D97706] uppercase tracking-wider mb-1">{item.scripture}</span>
                <h4 className="text-sm font-bold text-primary mb-2">{item.title}</h4>
                <p className="text-gray-600 text-xs leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── The Discipleship Process ── */}
      <section className="py-12 bg-[#FAF9F5] border-t border-gray-100">
        <div className="container-custom">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="inline-block bg-[#D97706]/10 text-[#D97706] text-[10px] font-bold px-3 py-1 rounded-full mb-2 uppercase tracking-wider">
              Our Growth Pathway
            </span>
            <h2 className="text-2xl md:text-3xl mb-2">The Discipleship Process</h2>
            <p className="text-gray-500 text-sm">
              Every believer walks a clear spiritual growth journey — from encountering Christ to raising other disciple makers.
            </p>
          </div>

          <div className="max-w-4xl mx-auto rounded-2xl overflow-hidden border border-gray-200 shadow-sm bg-white mb-8">
            <img
              src="/images/discipleship-process.jpg"
              alt="The Discipleship Process — stages of spiritual maturity and multiplication"
              className="w-full h-auto object-contain"
              onError={(e) => { e.target.style.display = 'none'; }}
            />
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto">
            {stages.map((item) => (
              <div key={item.step} className="card p-5 border-t-4 border-t-primary">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-extrabold text-[#D97706]">STAGE {item.step}</span>
                  <span className="text-[10px] font-semibold bg-[#E6F4F1] text-primary px-2.5 py-0.5 rounded-full">
                    {item.focus}
                  </span>
                </div>
                <h5 className="text-sm font-bold text-primary mb-1.5">{item.stage}</h5>
                <p className="text-gray-600 text-xs leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Discipleship in Action ── */}
      <section className="py-12 bg-white border-t border-gray-100">
        <div className="container-custom">
          <div className="text-center max-w-xl mx-auto mb-8">
            <h2 className="text-2xl md:text-3xl mb-2">Discipleship in Action</h2>
            <p className="text-gray-500 text-sm">Moments from our study tables, workshops, and cohort graduations.</p>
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
          <h2 className="text-white text-2xl mb-3">Ready to Grow &amp; Multiply?</h2>
          <p className="text-white/75 text-sm mb-6">
            Enroll in one of our six structured Beam Tracks or connect with a micro-group near you.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-3">
            <Link to="/programmes" className="btn btn-primary text-sm py-2.5 px-6 justify-center">Browse All Tracks</Link>
            <Link to="/about" className="btn bg-white/10 border border-white/25 text-white hover:bg-white/20 text-sm py-2.5 px-6 justify-center">Contact a Coordinator</Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Discipleship;

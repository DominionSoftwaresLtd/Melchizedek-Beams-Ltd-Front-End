import { Link } from 'react-router-dom';

const moments = [
  {
    id: 'discipleship-graduation',
    title: 'Discipleship Training Graduation',
    category: 'Graduation Days',
    caption: 'Presenting certificates of completion to believers equipped for active ministry and service.',
    imageUrl: '/images/community/discipleship-graduation-certificate.jpg',
  },
  {
    id: 'conference-session',
    title: 'Marketplace & Leadership Conference',
    category: 'Conferences',
    caption: 'Restoring believers as a professional priesthood in the marketplace (1 Peter 2:9) through interactive teaching.',
    imageUrl: '/images/community/marketplace-conference-session.jpg',
  },
  {
    id: 'prayer-commissioning',
    title: 'Prayer & Spiritual Anointing',
    category: 'Fellowship Meetings',
    caption: 'Guiding people to use their gifts while walking in their spiritual anointing.',
    imageUrl: '/images/community/prayer-anointing-commissioning.jpg',
  },
  {
    id: 'youth-nurture',
    title: 'Youth Nurture & Community Outreach',
    category: 'Community Outreach',
    caption: 'Advancing evangelism, nurture, life skills, and community building across generations.',
    imageUrl: '/images/community/youth-nurture-outreach.jpg',
  },
  {
    id: 'fellowship-community',
    title: 'Fellowship & Church Community',
    category: 'Fellowship Meetings',
    caption: 'Church planting, discipleship, and fellowship rooted in collaboration and equality.',
    imageUrl: '/images/community/fellowship-church-community.jpg',
  },
  {
    id: 'community-outreach',
    title: 'Community Outreach & Life Skills',
    category: 'Community Outreach',
    caption: 'Working with vulnerable individuals to promote impactful life skills, resilience, and better livelihood.',
    imageUrl: '/images/community/community-outreach-certificate.jpg',
  },
  {
    id: 'word-study-teaching',
    title: 'Interactive Bible Study Workshop',
    category: 'Fellowship Meetings',
    caption: 'Guiding laymen into responsible study of God\'s Word to address foundational value gaps and serve in ministry.',
    imageUrl: '/images/community/bible-study-workshop.jpg',
  },
  {
    id: 'discipleship-study-tables',
    title: 'Discipleship & Multiplication',
    category: 'Fellowship Meetings',
    caption: 'Equipping specialty groups (Ephesians 4:16) and grounded leaders to serve as Ambassadors for Christ.',
    imageUrl: '/images/community/discipleship-study-tables.jpg',
  },
  {
    id: 'pulpit-teaching-session',
    title: 'Marketplace & Stewardship Teaching',
    category: 'Conferences',
    caption: 'Restoring believers in the marketplace and helping individuals find meaningful needs to address.',
    imageUrl: '/images/community/pulpit-teaching-session.jpg',
  },
];

/**
 * Shared showcase of curated ministry and community photos for Home and About pages.
 */
const CommunityShowcase = ({ limit = 4, bgClass = 'bg-white', columnsClass = 'sm:grid-cols-2 lg:grid-cols-4' }) => {
  const items = moments.slice(0, limit);

  return (
    <section className={`py-12 ${bgClass}`}>
      <div className="container-custom">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <span className="inline-block bg-[#D97706]/10 text-[#D97706] text-[10px] font-bold px-3 py-1 rounded-full mb-2 uppercase tracking-wider">
            Our Community in Action
          </span>
          <h2 className="text-2xl md:text-3xl mb-2">Service, Fellowship & Transformation</h2>
          <p className="text-gray-500 text-sm">
            Glimpses from our conferences, fellowship gatherings, graduations, life coaching, and community outreach.
          </p>
        </div>

        <div className={`grid ${columnsClass} gap-5`}>
          {items.map((item) => (
            <div key={item.id} className="card overflow-hidden flex flex-col group">
              <div className="aspect-[4/3] overflow-hidden bg-gray-100 relative">
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-2.5 left-2.5 bg-primary/90 text-white text-[10px] font-semibold px-2.5 py-0.5 rounded-full">
                  {item.category}
                </span>
              </div>
              <div className="p-4 flex-grow flex flex-col">
                <h5 className="text-sm font-bold text-primary mb-1">{item.title}</h5>
                <p className="text-gray-500 text-xs leading-relaxed">{item.caption}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-8">
          <Link to="/gallery" className="btn btn-outline text-sm py-2 px-6">
            Explore Full Gallery
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CommunityShowcase;

import { Link } from 'react-router-dom';
import Reveal from './Reveal';
import SectionHeader from './SectionHeader';

const moments = [
  {
    id: 'discipleship-graduation',
    title: 'Discipleship Training Graduation',
    category: 'Graduation Days',
    caption: 'Presenting certificates of completion to believers equipped for active ministry and service.',
    imageUrl: '/images/community/discipleship-graduation-certificate.webp',
  },
  {
    id: 'conference-session',
    title: 'Marketplace & Leadership Conference',
    category: 'Conferences',
    caption: 'Restoring believers as a professional priesthood in the marketplace (1 Peter 2:9) through interactive teaching.',
    imageUrl: '/images/community/marketplace-conference-session.webp',
  },
  {
    id: 'prayer-commissioning',
    title: 'Prayer & Spiritual Anointing',
    category: 'Fellowship Meetings',
    caption: 'Guiding people to use their gifts while walking in their spiritual anointing.',
    imageUrl: '/images/community/prayer-anointing-commissioning.webp',
  },
  {
    id: 'youth-nurture',
    title: 'Youth Nurture & Community Outreach',
    category: 'Community Outreach',
    caption: 'Advancing evangelism, nurture, life skills, and community building across generations.',
    imageUrl: '/images/community/youth-nurture-outreach.webp',
  },
  {
    id: 'fellowship-community',
    title: 'Fellowship & Church Community',
    category: 'Fellowship Meetings',
    caption: 'Church planting, discipleship, and fellowship rooted in collaboration and equality.',
    imageUrl: '/images/community/fellowship-church-community.webp',
  },
  {
    id: 'community-outreach',
    title: 'Community Outreach & Life Skills',
    category: 'Community Outreach',
    caption: 'Working with vulnerable individuals to promote impactful life skills, resilience, and better livelihood.',
    imageUrl: '/images/community/community-outreach-certificate.webp',
  },
  {
    id: 'word-study-teaching',
    title: 'Interactive Bible Study Workshop',
    category: 'Fellowship Meetings',
    caption: 'Guiding laymen into responsible study of God\'s Word to address foundational value gaps and serve in ministry.',
    imageUrl: '/images/community/bible-study-workshop.webp',
  },
  {
    id: 'discipleship-study-tables',
    title: 'Discipleship & Multiplication',
    category: 'Fellowship Meetings',
    caption: 'Equipping specialty groups (Ephesians 4:16) and grounded leaders to serve as Ambassadors for Christ.',
    imageUrl: '/images/community/discipleship-study-tables.webp',
  },
  {
    id: 'pulpit-teaching-session',
    title: 'Marketplace & Stewardship Teaching',
    category: 'Conferences',
    caption: 'Restoring believers in the marketplace and helping individuals find meaningful needs to address.',
    imageUrl: '/images/community/pulpit-teaching-session.webp',
  },
];

const Tile = ({ item, large = false }) => (
  <figure className="relative h-full overflow-hidden rounded-2xl bg-primary/10 shadow-soft">
    <img src={item.imageUrl} alt={item.title} loading="lazy" decoding="async"
      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
    <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/85 via-transparent to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-100" aria-hidden="true" />
    <figcaption className={`absolute inset-x-0 bottom-0 text-white ${large ? 'p-7' : 'p-5'}`}>
      <span className="mb-3 block h-0.5 w-8 bg-secondary-light transition-all duration-500 group-hover:w-14" aria-hidden="true" />
      <p className={`font-semibold leading-snug ${large ? 'font-display text-2xl md:text-3xl' : 'text-base'}`}>{item.title}</p>
    </figcaption>
  </figure>
);

/**
 * Shared showcase of curated ministry and community photos for Home and About pages.
 */
const CommunityShowcase = ({ limit = 4, bgClass = 'bg-white', columnsClass = 'sm:grid-cols-2 lg:grid-cols-4', bento = false }) => {
  const items = moments.slice(0, limit);

  return (
    <section className={`section ${bgClass}`}>
      <div className="container-custom">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end mb-12 md:mb-16">
          <SectionHeader
            align="left"
            className="!mb-0"
            title={<>Moments from our <em className="font-medium italic text-secondary">community</em></>}
          />
          <Link to="/gallery" className="btn btn-outline !rounded-lg shrink-0">View Gallery</Link>
        </div>

        {bento ? (
          <div className="grid auto-rows-[220px] grid-cols-2 gap-4 md:auto-rows-[240px] md:grid-cols-4 md:gap-5">
            {items.map((item, i) => (
              <Reveal key={item.id} delay={(i % 5) * 80}
                className={`group ${i === 0 ? 'col-span-2 row-span-2' : ''}`}>
                <Tile item={item} large={i === 0} />
              </Reveal>
            ))}
          </div>
        ) : (
          <div className={`grid ${columnsClass} gap-6`}>
            {items.map((item, i) => (
              <Reveal key={item.id} delay={(i % 4) * 90} className="group aspect-[4/5]">
                <Tile item={item} />
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default CommunityShowcase;

import Reveal from './Reveal';

/** Consistent eyebrow + serif title + lead used by every section. */
const SectionHeader = ({ eyebrow, title, lead, align = 'center', dark = false, className = '' }) => {
  const centered = align === 'center';
  return (
    <Reveal className={`${centered ? 'text-center mx-auto' : ''} max-w-2xl mb-12 md:mb-16 ${className}`}>
      {eyebrow && (
        <p className={`eyebrow ${dark ? 'eyebrow-light' : ''} ${centered ? 'justify-center' : ''} mb-4`}>{eyebrow}</p>
      )}
      <h2 className={`section-title text-balance ${dark ? '!text-white' : ''}`}>{title}</h2>
      {lead && (
        <p className={`section-lead mt-5 text-pretty ${dark ? '!text-white/70' : ''}`}>{lead}</p>
      )}
    </Reveal>
  );
};

export default SectionHeader;

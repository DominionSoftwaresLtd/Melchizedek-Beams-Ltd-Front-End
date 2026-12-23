import { Link } from 'react-router-dom';

/**
 * Shared hero for inner pages: photo under a navy gradient, breadcrumb, eyebrow,
 * serif title, lead and optional actions (children).
 */
const PageHero = ({
  // eslint-disable-next-line no-unused-vars
  eyebrow,
  title,
  lead,
  image = '/images/community/fellowship-church-community.webp',
  crumb,
  children,
  compact = false,
  slim = false,
  rule = true,   // thin gold line along the bottom edge
}) => (slim ? (
  <section className="relative isolate overflow-hidden bg-primary-dark text-white">
    <img
      src={image}
      alt=""
      aria-hidden="true"
      className="absolute inset-0 -z-20 h-full w-full object-cover opacity-30"
      fetchpriority="high"
    />
    <div className="absolute inset-0 -z-10 bg-gradient-to-r from-primary-dark/95 via-primary/90 to-primary-dark/95" aria-hidden="true" />
    <div className="container-custom flex flex-col items-center py-7 text-center md:py-9">
      <h1 className="text-white text-3xl md:text-[2.5rem] leading-tight">{title}</h1>
    </div>
    {rule && <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-secondary/60 to-transparent" aria-hidden="true" />}
  </section>
) : (
  <section className="relative isolate overflow-hidden bg-primary-dark text-white">
    <img
      src={image}
      alt=""
      aria-hidden="true"
      className="absolute inset-0 -z-20 h-full w-full object-cover opacity-50"
      fetchpriority="high"
    />
    <div className="absolute inset-0 -z-10 bg-gradient-to-br from-primary-dark/95 via-primary/85 to-primary/60" aria-hidden="true" />

    <div className={`container-custom ${compact ? 'py-16 md:py-20' : 'py-20 md:py-28'}`}>
      <div className="max-w-3xl animate-fade-up">
        <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-sm text-white/60">
          <Link to="/" className="hover:text-white transition-colors">Home</Link>
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
          </svg>
          <span className="text-white/90" aria-current="page">{crumb || title}</span>
        </nav>
        <span className="mb-6 block h-[3px] w-14 bg-secondary-light" aria-hidden="true" />
        <h1 className="text-white text-balance text-4xl sm:text-5xl lg:text-[4rem] leading-[1.08]">{title}</h1>
        {lead && <p className="mt-6 max-w-2xl text-lg md:text-xl leading-relaxed text-white/75 text-pretty">{lead}</p>}
        {children && <div className="mt-9 flex flex-col sm:flex-row flex-wrap gap-3">{children}</div>}
      </div>
    </div>
    <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-secondary/60 to-transparent" aria-hidden="true" />
  </section>
));

export default PageHero;

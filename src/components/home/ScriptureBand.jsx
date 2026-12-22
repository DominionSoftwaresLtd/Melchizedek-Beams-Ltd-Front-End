/** Full-bleed photo band with a single verse — a visual pause between sections. */
const ScriptureBand = () => (
  <section className="relative isolate overflow-hidden bg-primary-dark">
    <img src="/images/community/fellowship-church-community.webp" alt="" aria-hidden="true" loading="lazy" decoding="async"
      className="absolute inset-0 -z-10 h-full w-full object-cover" />
    <div className="absolute inset-0 -z-10 bg-primary-dark/80" aria-hidden="true" />
    <div className="container-custom py-24 md:py-32 text-center">
      <span className="mx-auto mb-8 block h-px w-16 bg-secondary-light" aria-hidden="true" />
      <blockquote className="mx-auto max-w-3xl font-display text-3xl italic leading-snug text-white md:text-5xl text-balance">
        &ldquo;We are therefore Christ&rsquo;s ambassadors.&rdquo;
      </blockquote>
      <p className="mt-6 text-sm font-semibold uppercase tracking-[0.25em] text-secondary-light">2 Corinthians 5:20</p>
    </div>
  </section>
);

export default ScriptureBand;

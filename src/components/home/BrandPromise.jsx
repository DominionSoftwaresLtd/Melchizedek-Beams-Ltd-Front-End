import Reveal from '../common/Reveal';
import { LogoMark } from '../common/Logo';
import { VISION, MISSION, CORE_VALUES } from '../../data/ministryIdentity';

/** Purpose & calling: vision, mission and values as three panels on deep navy. */
const BrandPromise = () => (
  <section className="relative isolate overflow-hidden bg-primary-dark py-16 text-white md:py-32">
    {/* Atmosphere: soft gold glow and a faint seal watermark */}
    <div className="absolute -left-40 -top-40 -z-10 h-[520px] w-[520px] rounded-full bg-secondary-light/10 blur-3xl" aria-hidden="true" />
    <div className="absolute -bottom-48 -right-24 -z-10 h-[480px] w-[480px] rounded-full bg-primary-light/40 blur-3xl" aria-hidden="true" />
    <LogoMark tone="light" sizes="40rem" alt=""
      className="pointer-events-none absolute -right-48 top-1/2 -z-10 hidden h-[640px] w-[640px] -translate-y-1/2 opacity-[0.05] lg:block" />

    <div className="container-custom">
      <Reveal className="mx-auto max-w-3xl text-center">
        <h2 className="section-title !text-white">
          Our <em className="font-medium italic text-secondary-light">Purpose</em> &amp; Calling
        </h2>
        <p className="mx-auto mt-4 max-w-xs font-display text-base italic leading-snug text-white/60 sm:max-w-none md:mt-5 md:text-xl">
          &ldquo;Act justly, love mercy and walk humbly with your God.&rdquo; — Micah 6:8
        </p>
      </Reveal>

      <div className="mt-10 grid gap-4 md:mt-16 md:grid-cols-3 md:gap-6">
        {[
          { n: '01', label: 'Our Vision',  body: <p>{VISION}</p> },
          { n: '02', label: 'Our Mission', body: <p>{MISSION}</p> },
          {
            n: '03',
            label: 'Our Values',
            body: (
              <ul className="space-y-2.5 md:space-y-3">
                {CORE_VALUES.map((v) => (
                  <li key={v.id}>
                    <span className="block font-semibold text-white">{v.title}</span>
                    <span className="text-sm text-white/60">{v.description}</span>
                  </li>
                ))}
              </ul>
            ),
          },
        ].map((c, i) => (
          <Reveal key={c.label} delay={i * 120}>
            <article className="group relative h-full overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-sm transition-all duration-500 hover:-translate-y-1 hover:border-secondary-light/40 hover:bg-white/[0.07] md:p-10">
              <span className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-secondary-light transition-transform duration-500 group-hover:scale-x-100" aria-hidden="true" />
              <div className="flex items-baseline gap-4 md:block">
                <p className="font-display text-3xl text-secondary-light/90 md:text-5xl">{c.n}</p>
                <h3 className="font-display text-xl text-white md:mt-6 md:text-2xl">{c.label}</h3>
              </div>
              <span className="mt-4 hidden h-px w-12 bg-secondary-light/60 md:block" aria-hidden="true" />
              <div className="mt-3 text-[15px] leading-relaxed text-white/75 md:mt-5 md:text-base">{c.body}</div>
            </article>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default BrandPromise;

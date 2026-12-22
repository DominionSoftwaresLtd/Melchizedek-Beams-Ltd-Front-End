import { Link } from 'react-router-dom';
import { LogoMark } from '../common/Logo';

const Hero = () => {
  return (
    <section className="relative isolate overflow-hidden bg-primary-dark text-white">
      <img
        src="/images/hero-growth.webp"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 -z-20 h-full w-full object-cover object-[70%_center]"
        fetchpriority="high"
        decoding="async"
      />
      {/* Navy grade: deep on the left for the headline, enough on the right to carry the seal */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-primary-dark via-primary-dark/80 to-primary-dark/55" aria-hidden="true" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-1/3 bg-gradient-to-t from-primary-dark/80 to-transparent" aria-hidden="true" />

      <div className="container-custom flex h-[calc(100svh-108px)] min-h-[500px] max-h-[760px] flex-col items-center justify-center gap-[4svh] py-[3svh] sm:max-h-none lg:grid lg:min-h-[600px] lg:h-[calc(100svh-7.5rem)] lg:max-h-[820px] lg:grid-cols-12 lg:gap-12 lg:py-16">
        <div className="order-2 w-full text-center lg:order-1 lg:col-span-7 lg:text-left animate-fade-up">
          <span className="mx-auto mb-[3svh] block h-[3px] w-14 bg-secondary-light lg:mx-0 lg:mb-8 lg:w-16" aria-hidden="true" />
          <h1 className="font-display text-[min(12vw,6.5svh)] font-semibold leading-[1.04] text-white sm:text-7xl lg:text-[5.75rem]">
            Called.<br />
            Equipped.<br />
            <em className="font-medium italic text-secondary-light">Sent.</em>
          </h1>
          <div className="mt-[4svh] grid grid-cols-2 gap-3 sm:flex sm:justify-center lg:mt-12 lg:justify-start">
            <Link to="/programmes" className="btn btn-primary !rounded-lg flex-1 whitespace-nowrap !px-2 !py-3.5 text-[13px] min-[400px]:text-sm sm:flex-none sm:btn-lg sm:!px-8 lg:!py-4">Explore Programmes</Link>
            <Link to="/about" className="btn !rounded-lg flex-1 !px-3 !py-3.5 border border-white/40 text-white hover:bg-white hover:text-primary-dark sm:flex-none sm:!px-8 lg:!py-4">About Us</Link>
          </div>
        </div>

        <div className="order-1 flex justify-center lg:order-2 lg:col-span-5">
          <div className="relative animate-fade-up [animation-delay:200ms]">
            <span className="absolute inset-[-35%] rounded-full bg-[radial-gradient(closest-side,rgba(1,26,66,0.92),rgba(1,26,66,0.6)_60%,transparent)]" aria-hidden="true" />
            {/* Orbit rings — turn anticlockwise at the seal's speed */}
            <svg className="absolute inset-[-14%] h-[128%] w-[128%] animate-spin-reverse motion-reduce:animate-none" viewBox="0 0 100 100" aria-hidden="true">
              <circle cx="50" cy="50" r="49.6" fill="none" stroke="rgba(240,181,35,0.28)" strokeWidth="0.35" />
              <circle cx="50" cy="50" r="49.6" fill="none" stroke="#F0B523" strokeWidth="0.7" strokeLinecap="round" strokeDasharray="38 274" />
            </svg>
            <svg className="absolute inset-[-28%] h-[156%] w-[156%] animate-spin-reverse motion-reduce:animate-none" viewBox="0 0 100 100" aria-hidden="true">
              <circle cx="50" cy="50" r="49.7" fill="none" stroke="rgba(255,255,255,0.14)" strokeWidth="0.25" />
              {[0, 120, 240].map((deg) => (
                <circle key={deg} cx={50 + 49.7 * Math.cos((deg * Math.PI) / 180)} cy={50 + 49.7 * Math.sin((deg * Math.PI) / 180)} r="0.9" fill="#F0B523" />
              ))}
            </svg>
            <LogoMark tone="light" eager sizes="20rem" className="relative h-[min(56vw,30svh)] w-[min(56vw,30svh)] sm:h-64 sm:w-64 lg:h-72 lg:w-72 xl:h-80 xl:w-80 animate-spin-slow motion-reduce:animate-none will-change-transform [backface-visibility:hidden] drop-shadow-[0_20px_40px_rgba(0,0,0,0.45)]" alt="The Melchizedeck Beams seal" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

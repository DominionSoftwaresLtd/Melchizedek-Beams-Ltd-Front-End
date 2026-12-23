/** Full-screen photo backdrop with a centred card, for sign-in and password reset. */
import { Link } from 'react-router-dom';
import { LogoMark } from './Logo';

const AuthLayout = ({ title, subtitle, image = '/images/community/word-study-fellowship-teaching.webp', quote, children, footer }) => (
  <div className="relative isolate flex min-h-screen flex-col overflow-hidden bg-primary-dark">
    {/* Backdrop */}
    <img src={image} alt="" aria-hidden="true" fetchpriority="high"
      className="absolute inset-0 -z-20 h-full w-full scale-105 object-cover opacity-35 blur-[2px]" />
    <div className="absolute inset-0 -z-10 bg-gradient-to-br from-primary-dark/95 via-primary-dark/80 to-primary/70" aria-hidden="true" />
    <div className="absolute -left-32 -top-32 -z-10 h-96 w-96 rounded-full bg-secondary-light/10 blur-3xl" aria-hidden="true" />
    <div className="absolute -bottom-40 -right-24 -z-10 h-[28rem] w-[28rem] rounded-full bg-primary-light/40 blur-3xl" aria-hidden="true" />

    {/* Card */}
    <div className="flex flex-1 items-center justify-center px-4 py-6 sm:py-10">
      <div className="w-full max-w-[22.5rem] animate-fade-up">
        <div className="relative rounded-3xl bg-white px-5 pb-6 pt-6 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.55)] ring-1 ring-white/20 sm:px-7 sm:pb-7">
          {/* Home */}
          <Link to="/" aria-label="Back to website" title="Back to website"
            className="group absolute left-3.5 top-3.5 flex h-8 w-8 items-center justify-center rounded-full text-primary/45 transition-colors hover:bg-cream hover:text-primary focus-visible:ring-2 focus-visible:ring-secondary">
            <svg className="h-[17px] w-[17px] transition-transform group-hover:-translate-y-px" fill="none" stroke="currentColor" strokeWidth="1.9" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 10.5L12 3l9 7.5M5 9v11a1 1 0 001 1h4v-6h4v6h4a1 1 0 001-1V9" />
            </svg>
          </Link>
          <div className="text-center">
            <LogoMark tone="dark" className="mx-auto h-14 w-14" eager alt="Melchizedeck Beams" />
            <h1 className="mt-3 text-2xl leading-tight">{title}</h1>
            {subtitle && <p className="mx-auto mt-1 max-w-xs text-[13.5px] leading-relaxed text-gray-500">{subtitle}</p>}
          </div>
          <div className="mt-5">{children}</div>
          {footer && <div className="mt-5 text-center text-[13px] text-gray-600">{footer}</div>}
        </div>

        <p className="mt-5 text-center font-display text-sm italic text-white/65">
          {quote?.text || '“Your word is a lamp to my feet and a light to my path.”'}
          <span className="mt-1 block font-sans text-[11px] font-semibold not-italic uppercase tracking-[0.2em] text-secondary-light/90">{quote?.ref || 'Psalm 119:105'}</span>
        </p>
      </div>
    </div>
  </div>
);

export const FormError = ({ children }) =>
  children ? (
    <div role="alert" className="mb-5 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
      <svg className="mt-0.5 h-4 w-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
      </svg>
      <span>{children}</span>
    </div>
  ) : null;

export default AuthLayout;

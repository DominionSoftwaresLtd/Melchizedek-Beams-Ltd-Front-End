
/** Split-screen layout for sign-in, password reset and admin login. */
import { LogoMark } from './Logo';

const AuthLayout = ({ title, subtitle, image = '/images/community/word-study-fellowship-teaching.webp', quote, children, footer }) => (
  <div className="grid min-h-[calc(100vh-120px)] lg:grid-cols-2">
    {/* Brand panel */}
    <aside className="relative hidden overflow-hidden bg-primary-dark lg:block">
      <img src={image} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover opacity-40" />
      <div className="absolute inset-0 bg-gradient-to-br from-primary-dark via-primary-dark/85 to-primary/50" aria-hidden="true" />
            <div className="relative flex h-full flex-col justify-between p-12 xl:p-16 text-white">
        <span />
        <div className="max-w-md">
          <LogoMark tone="light" className="mb-10 h-40 w-40" alt="The Melchizedeck Beams seal" />
          <p className="font-display text-3xl xl:text-4xl leading-snug text-white/95">
            {quote?.text || '“Your word is a lamp to my feet and a light to my path.”'}
          </p>
          <p className="mt-4 text-sm font-semibold uppercase tracking-[0.2em] text-secondary-light">{quote?.ref || 'Psalm 119:105'}</p>
        </div>
        <p className="text-sm text-white/50">Melchizedeck Beams Ltd</p>
      </div>
    </aside>

    {/* Form panel */}
    <div className="flex items-center justify-center bg-cream px-5 py-16 sm:px-8">
      <div className="w-full max-w-md animate-fade-up">
        <h1 className="text-3xl md:text-4xl">{title}</h1>
        {subtitle && <p className="mt-3 text-gray-600">{subtitle}</p>}
        <div className="mt-9">{children}</div>
        {footer && <div className="mt-8 text-sm text-gray-600">{footer}</div>}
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

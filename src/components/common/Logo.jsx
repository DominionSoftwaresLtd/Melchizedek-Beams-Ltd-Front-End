/**
 * The Melchizedeck Beams seal, background removed.
 *   tone="light" → white & gold linework, for navy/photo backgrounds
 *   tone="dark"  → navy & gold linework, for white/cream backgrounds
 * Regenerate from public/images/logo-source.png with `npm run build:brand`.
 */
export const LogoMark = ({ tone = 'dark', className = 'w-12 h-12', alt = 'The Melchizedeck Beams seal', eager = false, small = false, sizes }) => (
  <picture>
    <source
      type="image/webp"
      srcSet={small
        ? `/brand/logo-${tone}-bold-96.webp 96w, /brand/logo-${tone}-bold-192.webp 192w`
        : `/brand/logo-${tone}-96.webp 96w, /brand/logo-${tone}-192.webp 192w, /brand/logo-${tone}-512.webp 512w`}
      sizes={sizes || (small ? '4rem' : '(min-width: 768px) 12rem, 6rem')}
    />
    <img
      src={small ? `/brand/logo-${tone}-bold-192.png` : `/brand/logo-${tone}-192.png`}
      alt={alt}
      className={`${className} object-contain select-none`}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      draggable="false"
    />
  </picture>
);

/** Seal + wordmark used in the header and footer. */
const Logo = ({ inverted = false, className = '' }) => (
  <span className={`flex items-center gap-2.5 sm:gap-3 ${className}`}>
    <LogoMark tone={inverted ? 'light' : 'dark'} small className="h-12 w-12 sm:h-14 sm:w-14 md:h-16 md:w-16 shrink-0" eager alt="" />
    <span className={`font-display text-[1.15rem] sm:text-[1.3rem] md:text-[1.45rem] whitespace-nowrap font-semibold leading-none tracking-tight ${inverted ? 'text-white' : 'text-primary-dark'}`}>
      Melchizedeck Beams
    </span>
  </span>
);

export default Logo;

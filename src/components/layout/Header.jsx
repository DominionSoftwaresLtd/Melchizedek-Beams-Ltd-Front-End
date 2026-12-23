import { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Logo from '../common/Logo';
import WhatsAppIcon from '../common/WhatsAppIcon';
import { EMAIL, PHONE_DISPLAY, PHONE_TEL, WHATSAPP_URL } from '../../lib/contact';

const programmeLinks = [
  { name: 'Discipleship',           path: '/programmes#discipleship' },
  { name: 'Church Planting',        path: '/programmes#church-planting' },
  { name: 'Marketplace',            path: '/programmes#marketplace' },
  { name: 'Specialty Groups',       path: '/programmes#specialty-groups' },
  { name: 'Evangelism & Nurture',   path: '/programmes#evangelism' },
  { name: 'Life Coaching & Skills', path: '/programmes#life-coaching' },
  { name: 'Community Development',  path: '/programmes#community-development' },
];

const navigation = [
  { name: 'Home',       path: '/' },
  { name: 'About',      path: '/about' },
  { name: 'Programmes', path: '/programmes', children: programmeLinks },
  { name: 'News',       path: '/news' },
  { name: 'Gallery',    path: '/gallery' },
  { name: 'Resources',  path: '/resources' },
  { name: 'Contact Us', path: '/contact' },
];

const Chevron = ({ open }) => (
  <svg className={`w-3.5 h-3.5 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
  </svg>
);

const Header = () => {
  const [menuOpen, setMenuOpen]             = useState(false);
  const [ministriesOpen, setMinistriesOpen] = useState(false);
  const [mobileMinistriesOpen, setMobileMinistriesOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen]     = useState(false);
  const [scrolled, setScrolled]             = useState(false);
  const ministriesRef = useRef(null);
  const userRef       = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const solid = true; // the header is always a solid white bar

  // Close everything on navigation
  useEffect(() => {
    setMenuOpen(false);
    setMobileMinistriesOpen(false);
    setMinistriesOpen(false);
    setUserMenuOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onClick = (e) => {
      if (ministriesRef.current && !ministriesRef.current.contains(e.target)) setMinistriesOpen(false);
      if (userRef.current && !userRef.current.contains(e.target)) setUserMenuOpen(false);
    };
    const onKey = (e) => {
      if (e.key === 'Escape') { setMinistriesOpen(false); setUserMenuOpen(false); setMenuOpen(false); }
    };
    document.addEventListener('mousedown', onClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onClick);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  // Lock page scroll behind the mobile drawer
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const isActive = (path) => (path === '/' ? location.pathname === '/' : location.pathname.startsWith(path));
  const ministryActive = isActive('/programmes') || programmeLinks.some((m) => isActive(m.path));
  const isCurrent = (path) => (path.includes('#') ? location.pathname + location.hash === path : isActive(path));

  const linkTone = solid
    ? 'text-primary/80 hover:text-primary'
    : 'text-white/85 hover:text-white';

  const linkClass = (active) =>
    `relative px-2.5 py-2 text-[14px] xl:px-3 xl:text-[14.5px] font-semibold whitespace-nowrap transition-colors rounded-full
     ${active ? (solid ? 'text-primary' : 'text-white') : linkTone}
     after:absolute after:left-3 after:right-3 after:-bottom-0.5 after:h-[2px] after:rounded-full after:bg-secondary
     after:origin-left after:transition-transform after:duration-300 ${active ? 'after:scale-x-100' : 'after:scale-x-0 hover:after:scale-x-100'}`;

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const dashboardPath = user?.role === 'admin' ? '/admin/dashboard' : '/dashboard';

  return (
    <header
      className={`sticky top-0 z-50 bg-white transition-shadow duration-300 border-b border-gray-100 ${
        scrolled ? 'shadow-[0_8px_30px_-12px_rgba(1,26,66,0.2)]' : ''
      }`}
    >
      {/* Contact strip — stays pinned with the menu */}
      <div className="bg-primary-dark text-[11px] text-white/80 min-[380px]:text-[12px] sm:text-[13px]">
        <div className="container-custom flex h-9 items-center justify-center gap-3 min-[380px]:gap-4 sm:justify-start sm:gap-6 lg:h-10">
          <a href={`mailto:${EMAIL}`} className="truncate transition-colors hover:text-white">{EMAIL}</a>
          <span className="h-3 w-px shrink-0 bg-white/20" aria-hidden="true" />
          <a href={PHONE_TEL} className="shrink-0 transition-colors hover:text-white">{PHONE_DISPLAY}</a>
          <span className="hidden h-3 w-px bg-white/20 sm:block" aria-hidden="true" />
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="hidden items-center gap-1.5 transition-colors hover:text-white sm:inline-flex">
            <WhatsAppIcon className="h-3.5 w-3.5 text-[#25D366]" /> WhatsApp
          </a>
          <span className="hidden h-3 w-px bg-white/20 md:block" aria-hidden="true" />
          <span className="hidden md:inline">Kisii, Kenya</span>
        </div>
      </div>

      <nav className="container-custom" aria-label="Main">
        <div className="flex h-[72px] lg:h-20 items-center justify-between gap-4">
          <Link to="/" aria-label="Melchizedeck Beams — home" className="shrink-0">
            <Logo inverted={!solid} />
          </Link>

          {/* Desktop navigation */}
          <ul className="hidden lg:flex items-center gap-0.5">
            {navigation.map((item) =>
              item.children ? (
                <li key={item.name} className="relative" ref={ministriesRef}
                  onMouseEnter={() => setMinistriesOpen(true)} onMouseLeave={() => setMinistriesOpen(false)}>
                  <div className="inline-flex items-center">
                    <Link to={item.path} className={`${linkClass(ministryActive)} !pr-1 after:!right-1`}>{item.name}</Link>
                    <button
                      type="button"
                      aria-label={`Show ${item.name.toLowerCase()}`}
                      aria-expanded={ministriesOpen}
                      aria-haspopup="true"
                      onClick={() => setMinistriesOpen((o) => !o)}
                      className="rounded-md p-1.5 text-primary/70 hover:text-primary"
                    >
                      <Chevron open={ministriesOpen} />
                    </button>
                  </div>
                  <div
                    className={`absolute left-1/2 top-full pt-3 w-64 -translate-x-1/2 transition-all duration-200 ${
                      ministriesOpen ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-1'
                    }`}
                  >
                    <div className="rounded-2xl bg-white p-2 shadow-lift ring-1 ring-primary/10">
                      {item.children.map((m) => (
                        <Link
                          key={m.path}
                          to={m.path}
                          className={`block rounded-lg px-4 py-2.5 text-sm font-medium transition-colors ${isCurrent(m.path) ? 'bg-accent text-primary' : 'text-primary/85 hover:bg-cream hover:text-primary'}`}
                        >
                          {m.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                </li>
              ) : (
                <li key={item.name}>
                  <NavLink to={item.path} end={item.path === '/'} className={() => linkClass(isActive(item.path))}>
                    {item.name}
                  </NavLink>
                </li>
              )
            )}
          </ul>

          {/* Desktop actions */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            {user ? (
              <div className="relative" ref={userRef}>
                <button
                  type="button"
                  aria-expanded={userMenuOpen}
                  onClick={() => setUserMenuOpen((o) => !o)}
                  className={`flex items-center gap-2 rounded-full py-1.5 pl-1.5 pr-3 text-sm font-semibold transition-colors ${
                    solid ? 'bg-cream text-primary hover:bg-accent' : 'bg-white/10 text-white hover:bg-white/20'
                  }`}
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary text-xs font-bold text-white">
                    {user.name?.charAt(0).toUpperCase()}
                  </span>
                  <span className="max-w-[120px] truncate">{user.name}</span>
                  <Chevron open={userMenuOpen} />
                </button>
                {userMenuOpen && (
                  <div className="absolute right-0 mt-2 w-52 overflow-hidden rounded-2xl bg-white p-1.5 shadow-lift ring-1 ring-primary/10">
                    <Link to={dashboardPath} className="flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-medium text-primary hover:bg-cream">
                      {user.role === 'admin' ? 'Admin Dashboard' : 'My Dashboard'}
                    </Link>
                    <button type="button" onClick={handleLogout} className="flex w-full items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-medium text-red-600 hover:bg-red-50">
                      Sign Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link
                to="/signin"
                aria-label="Log in"
                title="Log in"
                className={`btn !px-3 !py-2.5 xl:!px-5 ${isActive('/signin') ? 'bg-primary text-white' : 'btn-secondary'}`}
              >
                <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M11 16l-4-4m0 0l4-4m-4 4h14M7 4H5a2 2 0 00-2 2v12a2 2 0 002 2h2" transform="matrix(-1 0 0 1 24 0)" /></svg>
                <span className="hidden xl:inline">Log in</span>
              </Link>
            )}
          </div>

          {/* Mobile: compact log-in + menu toggle */}
          <div className="flex items-center gap-1.5 lg:hidden">
          {!user && (
            <Link to="/signin" className="btn btn-secondary whitespace-nowrap max-[379px]:hidden !px-3.5 !py-2 text-[13px] sm:!px-4">Log in</Link>
          )}
          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            className={`relative h-11 w-11 rounded-full transition-colors ${solid ? 'text-primary hover:bg-cream' : 'text-white hover:bg-white/10'}`}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            <span className={`absolute left-3 right-3 h-0.5 rounded bg-current transition-all duration-300 ${menuOpen ? 'top-1/2 rotate-45' : 'top-[15px]'}`} />
            <span className={`absolute left-3 right-3 top-1/2 h-0.5 rounded bg-current transition-opacity duration-200 ${menuOpen ? 'opacity-0' : ''}`} />
            <span className={`absolute left-3 right-3 h-0.5 rounded bg-current transition-all duration-300 ${menuOpen ? 'top-1/2 -rotate-45' : 'bottom-[15px]'}`} />
          </button>
          </div>
        </div>
      </nav>

      {/* Mobile side drawer */}
      <div className={`lg:hidden fixed inset-x-0 top-[108px] bottom-0 z-40 ${menuOpen ? 'visible' : 'invisible'}`} aria-hidden={!menuOpen}>
        <button
          type="button"
          tabIndex={-1}
          aria-label="Close menu"
          onClick={() => setMenuOpen(false)}
          className={`absolute inset-0 bg-primary-dark/50 backdrop-blur-[2px] transition-opacity duration-300 ${menuOpen ? 'opacity-100' : 'opacity-0'}`}
        />
        <aside
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className={`absolute right-0 top-0 flex h-full w-[68%] min-w-[240px] max-w-[280px] flex-col border-t border-gray-100 bg-white shadow-2xl transition-transform duration-300 ease-out ${
            menuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <nav className="flex-1 overflow-y-auto px-3 py-4" aria-label="Mobile">
            {navigation.map((item) =>
              item.children ? (
                <div key={item.name} className="border-b border-gray-100">
                  <div className="flex items-center">
                    <Link to={item.path}
                      className={`flex-1 px-3 py-3.5 text-[15px] font-semibold ${ministryActive ? 'text-primary' : 'text-primary/80'}`}>
                      {item.name}
                    </Link>
                    <button
                      type="button"
                      onClick={() => setMobileMinistriesOpen((o) => !o)}
                      aria-expanded={mobileMinistriesOpen}
                      aria-label={`Show ${item.name.toLowerCase()}`}
                      className="px-3 py-3.5 text-primary/80"
                    >
                      <Chevron open={mobileMinistriesOpen} />
                    </button>
                  </div>
                  <div className={`grid transition-[grid-template-rows] duration-300 ${mobileMinistriesOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                    <div className="overflow-hidden">
                      <div className="mb-3 ml-3 border-l-2 border-secondary-light/60 pl-3">
                        {item.children.map((m) => (
                          <Link key={m.path} to={m.path} tabIndex={mobileMinistriesOpen ? 0 : -1}
                            className={`block rounded-md px-3 py-2.5 text-[14.5px] font-medium ${isCurrent(m.path) ? 'bg-accent text-primary' : 'text-gray-600 hover:text-primary'}`}>
                            {m.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <Link key={item.name} to={item.path}
                  className={`flex items-center justify-between border-b border-gray-100 px-3 py-3.5 text-[15px] font-semibold ${
                    isActive(item.path) ? 'text-primary' : 'text-primary/80 hover:text-primary'
                  }`}>
                  {item.name}
                  {isActive(item.path) && <span className="h-1.5 w-1.5 rounded-full bg-secondary-light" aria-hidden="true" />}
                </Link>
              )
            )}

            {!user && (
              <div className="mt-6 grid gap-3 px-3">
                <Link to="/signin" className="btn btn-secondary w-full"><svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M11 16l-4-4m0 0l4-4m-4 4h14M7 4H5a2 2 0 00-2 2v12a2 2 0 002 2h2" transform="matrix(-1 0 0 1 24 0)" /></svg> Log in</Link>
              </div>
            )}

            {user && (
              <div className="mt-6 grid gap-3 px-3">
                <Link to={dashboardPath} className="btn btn-secondary w-full">{user.role === 'admin' ? 'Admin Dashboard' : 'My Dashboard'}</Link>
                <button type="button" onClick={handleLogout} className="btn w-full border border-red-200 text-red-600 hover:bg-red-50">Sign Out</button>
              </div>
            )}
          </nav>

          <div className="border-t border-gray-100 px-5 py-4 text-[13px] text-gray-600">
            <a href={`mailto:${EMAIL}`} className="block hover:text-primary">{EMAIL}</a>
            <a href={PHONE_TEL} className="mt-1.5 block hover:text-primary">{PHONE_DISPLAY}</a>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer"
              className="mt-4 flex items-center justify-center gap-2 rounded-lg bg-[#25D366] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#1EBE5A]">
              <WhatsAppIcon className="h-4 w-4" /> Chat on WhatsApp
            </a>
          </div>
        </aside>
      </div>
    </header>
  );
};

export default Header;

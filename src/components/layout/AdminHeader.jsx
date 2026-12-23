import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { LogoMark } from '../common/Logo';

/** Minimal header shown instead of the public navigation while an admin is signed in. */
const AdminHeader = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const onDown = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('mousedown', onDown); document.removeEventListener('keydown', onKey); };
  }, []);

  const signOut = () => { logout(); navigate('/', { replace: true }); };
  const initial = user?.name?.charAt(0).toUpperCase() || 'A';

  return (
    <header className="sticky top-0 z-50 h-16 border-b border-gray-200 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/85">
      <div className="flex h-full items-center justify-between gap-4 px-4 sm:px-6">
        <Link to="/admin/dashboard" className="flex min-w-0 items-center gap-3" aria-label="Melchizedeck Beams Admin — dashboard">
          <LogoMark tone="dark" small eager alt="" className="h-10 w-10 shrink-0" />
          <span className="flex min-w-0 items-baseline gap-2">
            <span className="truncate font-display text-lg font-semibold leading-none text-primary-dark sm:text-xl">Melchizedeck Beams</span>
            <span className="rounded-md bg-primary px-2 py-0.5 text-[11px] font-bold uppercase tracking-[0.14em] text-secondary-light">Admin</span>
          </span>
        </Link>

        <div className="relative shrink-0" ref={ref}>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-haspopup="menu"
            className="flex items-center gap-2.5 rounded-full py-1 pl-1 pr-2 transition-colors hover:bg-cream sm:pr-3"
          >
            {user?.avatar
              ? <img src={user.avatar} alt="" className="h-9 w-9 rounded-full object-cover" referrerPolicy="no-referrer" />
              : <span className="flex h-9 w-9 items-center justify-center rounded-full bg-secondary-light text-sm font-bold text-primary-dark">{initial}</span>}
            <span className="hidden max-w-[11rem] truncate text-sm font-semibold text-primary sm:block">{user?.name}</span>
            <svg className={`hidden h-4 w-4 text-primary/60 transition-transform sm:block ${open ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </button>

          {open && (
            <div role="menu" className="absolute right-0 mt-2 w-64 overflow-hidden rounded-2xl bg-white shadow-lift ring-1 ring-primary/10">
              <div className="border-b border-gray-100 px-4 py-3.5">
                <p className="truncate text-sm font-semibold text-primary">{user?.name}</p>
                <p className="truncate text-xs text-gray-500">{user?.email}</p>
              </div>
              <div className="p-1.5">
                <button type="button" role="menuitem" onClick={signOut}
                  className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium text-red-600 hover:bg-red-50">
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                  </svg>
                  Sign out
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default AdminHeader;

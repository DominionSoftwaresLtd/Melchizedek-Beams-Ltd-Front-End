import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import AuthLayout, { FormError } from '../../components/common/AuthLayout';
import { getGoogleAccessToken, preloadGoogle } from '../../lib/google';

const GoogleG = () => (
  <svg className="h-[18px] w-[18px]" viewBox="0 0 48 48" aria-hidden="true">
    <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
    <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
    <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
    <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
  </svg>
);

const Spinner = ({ dark }) => (
  <span className={`h-4 w-4 animate-spin rounded-full border-2 ${dark ? 'border-primary/20 border-t-primary' : 'border-primary-dark/30 border-t-primary-dark'}`} aria-hidden="true" />
);

const SignIn = () => {
  const [form, setForm]       = useState({ email: '', password: '' });
  const [showPw, setShowPw]   = useState(false);
  const [busy, setBusy]       = useState(null); // null | 'email' | 'google'
  const [error, setError]     = useState('');
  const { user, login, loginWithGoogle } = useAuth();
  const navigate              = useNavigate();
  const location              = useLocation();

  const from = location.state?.from?.pathname || null;
  const home = (u) => (u.role === 'admin' ? '/admin/dashboard' : '/dashboard');

  useEffect(() => { preloadGoogle(); }, []);

  // Already signed in? Skip the gate.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => { if (user) navigate(from || home(user), { replace: true }); }, [user]);

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setBusy('email');
    setError('');
    try {
      await login(form.email.trim(), form.password); // the effect above redirects
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(null);
    }
  };

  const google = async () => {
    setBusy('google');
    setError('');
    try {
      const accessToken = await getGoogleAccessToken();
      await loginWithGoogle(accessToken);
    } catch (err) {
      if (!/cancelled/i.test(err.message)) setError(err.message);
    } finally {
      setBusy(null);
    }
  };

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Log in to your Melchizedeck Beams account."
    >
      <FormError>{error}</FormError>

      <button
        type="button"
        onClick={google}
        onMouseEnter={preloadGoogle}
        disabled={!!busy}
        className="flex w-full items-center justify-center gap-2.5 rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm font-semibold text-gray-800 shadow-sm transition-all hover:border-gray-400 hover:shadow-md focus:outline-none focus-visible:ring-4 focus-visible:ring-primary/10 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {busy === 'google' ? <Spinner dark /> : <GoogleG />}
        {busy === 'google' ? 'Connecting to Google…' : 'Continue with Google'}
      </button>

      <div className="my-5 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-gray-400">
        <span className="h-px flex-1 bg-gray-200" /> or log in with email <span className="h-px flex-1 bg-gray-200" />
      </div>

      <form onSubmit={submit} className="space-y-3.5">
        <div>
          <label htmlFor="email" className="label !mb-1 !text-[13px]">Email address</label>
          <input id="email" type="email" name="email" value={form.email} onChange={handle}
            placeholder="you@example.com" required autoComplete="username" className="input !rounded-lg !py-2.5 !text-sm" />
        </div>
        <div>
          <div className="flex items-center justify-between">
            <label htmlFor="password" className="label !mb-1 !text-[13px]">Password</label>
            <Link to="/forgot-password" className="mb-1 text-[13px] font-semibold text-secondary-dark hover:underline">Forgot password?</Link>
          </div>
          <div className="relative">
            <input id="password" type={showPw ? 'text' : 'password'} name="password" value={form.password} onChange={handle}
              placeholder="••••••••" required autoComplete="current-password" className="input !rounded-lg !py-2.5 !text-sm pr-16" />
            <button type="button" onClick={() => setShowPw((s) => !s)} aria-label={showPw ? 'Hide password' : 'Show password'}
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md px-2 py-1 text-xs font-semibold text-primary/70 hover:text-primary">
              {showPw ? 'Hide' : 'Show'}
            </button>
          </div>
        </div>
        <button type="submit" disabled={!!busy} className="btn btn-primary !mt-5 w-full !py-3">
          {busy === 'email' ? <><Spinner /> Logging in…</> : 'Log In'}
        </button>
      </form>

    </AuthLayout>
  );
};

export default SignIn;

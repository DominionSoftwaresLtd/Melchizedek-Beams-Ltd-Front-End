import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import AuthLayout, { FormError } from '../../components/common/AuthLayout';

const SignIn = () => {
  const [form, setForm]       = useState({ email: '', password: '' });
  const [showPw, setShowPw]   = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState('');
  const { login }             = useAuth();
  const navigate              = useNavigate();
  const location              = useLocation();

  const from = location.state?.from?.pathname || null;

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const user = await login(form.email, form.password);
      if (from) return navigate(from, { replace: true });
      navigate(user.role === 'admin' ? '/admin/dashboard' : '/dashboard', { replace: true });
    } catch (err) {
      setError(err.message || 'Invalid email or password.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Sign in to the student portal to follow your programme, progress and certificates."
      footer={
        <p>
          New here?{' '}
          <Link to="/programmes" className="font-semibold text-secondary-dark hover:underline">Apply for a programme</Link>
          {' '}— your portal account is created once your application is approved.
        </p>
      }
    >
      <FormError>{error}</FormError>
      <form onSubmit={submit} className="space-y-5">
        <div>
          <label htmlFor="email" className="label">Email address</label>
          <input id="email" type="email" name="email" value={form.email} onChange={handle}
            placeholder="you@example.com" required autoComplete="email" className="input" />
        </div>
        <div>
          <div className="flex items-center justify-between">
            <label htmlFor="password" className="label">Password</label>
            <Link to="/forgot-password" className="mb-1.5 text-sm font-semibold text-secondary-dark hover:underline">Forgot password?</Link>
          </div>
          <div className="relative">
            <input id="password" type={showPw ? 'text' : 'password'} name="password" value={form.password} onChange={handle}
              placeholder="••••••••" required autoComplete="current-password" className="input pr-16" />
            <button type="button" onClick={() => setShowPw((s) => !s)}
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md px-2 py-1 text-xs font-semibold text-primary/70 hover:text-primary">
              {showPw ? 'Hide' : 'Show'}
            </button>
          </div>
        </div>
        <button type="submit" disabled={loading} className="btn btn-primary btn-lg w-full">
          {loading ? 'Signing in…' : 'Sign In'}
        </button>
      </form>
    </AuthLayout>
  );
};

export default SignIn;

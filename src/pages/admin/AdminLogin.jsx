import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import AuthLayout, { FormError } from '../../components/common/AuthLayout';

const AdminLogin = () => {
  const [form, setForm]       = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState('');
  const { login, logout }     = useAuth();
  const navigate              = useNavigate();

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const user = await login(form.email, form.password);
      if (user.role !== 'admin') {
        logout();
        setError('This login is for administrators only.');
        return;
      }
      navigate('/admin/dashboard', { replace: true });
    } catch (err) {
      setError(err.message || 'Invalid credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Administration"
      subtitle="Sign in to manage programmes, applications, content and messages."
      image="/images/community/ministry-leaders-dialogue.webp"
      quote={{ text: '“Let all things be done decently and in order.”', ref: '1 Corinthians 14:40' }}
    >
      <FormError>{error}</FormError>
      <form onSubmit={submit} className="space-y-5">
        <div>
          <label htmlFor="admin-email" className="label">Admin email</label>
          <input id="admin-email" type="email" name="email" value={form.email} onChange={handle} required autoComplete="username" className="input" />
        </div>
        <div>
          <label htmlFor="admin-password" className="label">Password</label>
          <input id="admin-password" type="password" name="password" value={form.password} onChange={handle} required autoComplete="current-password" className="input" />
        </div>
        <button type="submit" disabled={loading} className="btn btn-secondary btn-lg w-full">
          {loading ? 'Signing in…' : 'Access Dashboard'}
        </button>
      </form>
    </AuthLayout>
  );
};

export default AdminLogin;

import { createContext, useContext, useState, useEffect } from 'react';
import { API } from '../lib/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser]   = useState(null);
  const [token, setToken] = useState(() => localStorage.getItem('mb_token'));
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (token) {
      fetch(`${API}/auth/me`, { headers: { Authorization: `Bearer ${token}` } })
        .then((r) => r.json())
        .then((d) => { if (d.success) setUser(d.user); else logout(); })
        .catch(() => logout())
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, [token]);

  const authenticate = async (path, body) => {
    let data;
    try {
      const res = await fetch(`${API}/auth/${path}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      data = await res.json();
    } catch {
      throw new Error('We couldn’t reach the server. Check your connection and try again.');
    }
    if (!data.success) throw new Error(data.message === 'Invalid credentials' ? 'Incorrect email or password.' : data.message || 'Sign in failed');
    localStorage.setItem('mb_token', data.token);
    setToken(data.token);
    setUser(data.user);
    return data.user;
  };

  const login = (email, password) => authenticate('login', { email, password });
  const loginWithGoogle = (accessToken) => authenticate('google', { accessToken });

  const logout = () => {
    localStorage.removeItem('mb_token');
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, login, loginWithGoogle, logout, API }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);

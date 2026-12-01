import { useEffect, useRef, useState } from 'react';
import AdminDashboard from './AdminDashboard.jsx';
import './AdminAuth.css';

const API_BASE = (import.meta.env.VITE_API_URL || import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000/api/v1').replace(/\/$/, '');

export default function AdminAuthGate() {
  const [status, setStatus] = useState('checking');
  const [error, setError] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [accessToken, setAccessToken] = useState('');
  const started = useRef(false);

  useEffect(() => {
    if (started.current) return;
    started.current = true;
    fetch(`${API_BASE}/admin/auth/refresh`, { method: 'POST', credentials: 'include' })
      .then(async (response) => {
        if (response.status === 401) { setStatus('login'); return; }
        if (!response.ok) throw new Error('Admin service could not verify your session.');
        const data = await response.json();
        setAccessToken(data.accessToken);
        setStatus('ready');
      })
      .catch(() => { setError('Backend connection failed. Please check the API URL and try again.'); setStatus('error'); });
  }, []);

  async function signOut() {
    await fetch(`${API_BASE}/admin/auth/logout`, { method: 'POST', credentials: 'include' }).catch(() => {});
    setAccessToken('');
    setPassword('');
    setStatus('login');
  }

  async function signIn(event) {
    event.preventDefault();
    setError('');
    setStatus('submitting');
    try {
      const response = await fetch(`${API_BASE}/admin/auth/login`, {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.error?.message || 'Sign in failed.');
      setAccessToken(data.accessToken);
      setStatus('ready');
    } catch (err) {
      setError(err.message || 'Could not sign in. Please try again.');
      setStatus('login');
    }
  }

  if (status === 'ready') return <AdminDashboard accessToken={accessToken} onLogout={signOut} />;
  if (status === 'checking' || status === 'submitting') {
    return <main className="admin-auth-screen"><div className="admin-auth-card"><span className="admin-auth-mark">B</span><p>{status === 'checking' ? 'Checking secure admin session…' : 'Signing you in…'}</p></div></main>;
  }
  return (
    <main className="admin-auth-screen">
      <form className="admin-auth-card" onSubmit={signIn}>
        <span className="admin-auth-mark">B</span>
        <p className="admin-auth-kicker">THE BEAUTY CORNER</p>
        <h1>Admin sign in</h1>
        <p className="admin-auth-intro">Sign in to manage your store workspace.</p>
        {error && <div className="admin-auth-error" role="alert">{error}</div>}
        <label htmlFor="admin-email">Email address</label>
        <input id="admin-email" type="email" autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <label htmlFor="admin-password">Password</label>
        <input id="admin-password" type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        <button type="submit">Sign in securely</button>
        <a href="https://ak1157023-tech.github.io/the-beauty-corner/">Return to storefront</a>
      </form>
    </main>
  );
}

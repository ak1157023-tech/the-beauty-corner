import { useEffect, useRef, useState } from 'react';
import AdminDashboard from './AdminDashboard.jsx';
import './AdminAuth.css';

const configuredApiUrl = (import.meta.env.VITE_API_URL || import.meta.env.VITE_API_BASE_URL || 'https://the-beauty-corner-api.onrender.com').trim().replace(/\/+$/, '');
const API_BASE = configuredApiUrl.endsWith('/api/v1') ? configuredApiUrl : `${configuredApiUrl}/api/v1`;

export default function AdminAuthGate() {
  const [status, setStatus] = useState('checking');
  const [error, setError] = useState('');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [setupCode, setSetupCode] = useState('');
  const [accessToken, setAccessToken] = useState('');
  const started = useRef(false);

  useEffect(() => {
    if (started.current) return;
    started.current = true;
    async function initialise() {
      try {
        const setupResponse = await fetch(`${API_BASE}/admin/auth/setup-status`);
        if (!setupResponse.ok) throw new Error('Could not check admin setup status.');
        const setup = await setupResponse.json();
        if (setup.setupAvailable) {
          setStatus('signup');
          return;
        }
        const response = await fetch(`${API_BASE}/admin/auth/refresh`, { method: 'POST', credentials: 'include' });
        if (response.status === 401) { setStatus('login'); return; }
        if (!response.ok) throw new Error('Admin service could not verify your session.');
        const data = await response.json();
        setAccessToken(data.accessToken);
        setStatus('ready');
      } catch (err) {
        setError(err.message || 'Backend connection failed. Please try again.');
        setStatus('error');
      }
    }
    initialise();
  }, []);

  async function signOut() {
    await fetch(`${API_BASE}/admin/auth/logout`, { method: 'POST', credentials: 'include' }).catch(() => {});
    setAccessToken('');
    setPassword('');
    setConfirmPassword('');
    setStatus('login');
  }

  async function signUp(event) {
    event.preventDefault();
    setError('');
    if (password.length < 12) { setError('Password must be at least 12 characters.'); return; }
    if (password !== confirmPassword) { setError('The passwords do not match.'); return; }
    setStatus('submitting');
    try {
      const response = await fetch(`${API_BASE}/admin/auth/setup`, {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json', 'x-admin-setup-token': setupCode },
        body: JSON.stringify({ fullName, email, password }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.error?.message || 'Admin account could not be created.');
      setAccessToken(data.accessToken);
      setPassword('');
      setConfirmPassword('');
      setSetupCode('');
      setStatus('ready');
    } catch (err) {
      setError(err.message || 'Could not create the admin account. Please try again.');
      setStatus('signup');
    }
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
      setPassword('');
      setStatus('ready');
    } catch (err) {
      setError(err.message || 'Could not sign in. Please try again.');
      setStatus('login');
    }
  }

  if (status === 'ready') return <AdminDashboard accessToken={accessToken} onLogout={signOut} />;
  if (status === 'checking' || status === 'submitting') {
    return <main className="admin-auth-screen"><div className="admin-auth-card"><span className="admin-auth-mark">B</span><p>{status === 'checking' ? 'Checking secure admin setup…' : 'Please wait…'}</p></div></main>;
  }

  const isSignup = status === 'signup';
  return (
    <main className="admin-auth-screen">
      <form className="admin-auth-card" onSubmit={isSignup ? signUp : signIn}>
        <span className="admin-auth-mark">B</span>
        <p className="admin-auth-kicker">THE BEAUTY CORNER</p>
        <h1>{isSignup ? 'Create owner account' : 'Admin sign in'}</h1>
        <p className="admin-auth-intro">{isSignup ? 'Set your own admin email and password. This one-time signup closes after the first account is created.' : 'Sign in to manage your store workspace.'}</p>
        {error && <div className="admin-auth-error" role="alert">{error}</div>}
        {isSignup && <>
          <label htmlFor="admin-setup-code">One-time signup code</label>
          <input id="admin-setup-code" type="password" autoComplete="off" value={setupCode} onChange={(e) => setSetupCode(e.target.value)} required />
          <label htmlFor="admin-full-name">Your name</label>
          <input id="admin-full-name" type="text" autoComplete="name" value={fullName} onChange={(e) => setFullName(e.target.value)} minLength={2} maxLength={100} required />
        </>}
        <label htmlFor="admin-email">Email address</label>
        <input id="admin-email" type="email" autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} maxLength={254} required />
        <label htmlFor="admin-password">Password</label>
        <input id="admin-password" type="password" autoComplete={isSignup ? 'new-password' : 'current-password'} value={password} onChange={(e) => setPassword(e.target.value)} minLength={isSignup ? 12 : 1} maxLength={128} required />
        {isSignup && <>
          <label htmlFor="admin-confirm-password">Confirm password</label>
          <input id="admin-confirm-password" type="password" autoComplete="new-password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} minLength={12} maxLength={128} required />
          <p className="admin-auth-password-hint">Use at least 12 characters. Your password is stored securely as an Argon2id hash.</p>
        </>}
        <button type="submit">{isSignup ? 'Create admin account' : 'Sign in securely'}</button>
        <a href="https://ak1157023-tech.github.io/the-beauty-corner/">Return to storefront</a>
      </form>
    </main>
  );
}

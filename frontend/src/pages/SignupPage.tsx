import React, { useState } from 'react';
import api from '../lib/apiClient';

export default function SignupPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [otp, setOtp] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await api.post('/auth/signup', { email, password });
      localStorage.setItem('token', res.data.token);
      window.location.href = '/notes';
    } catch (err: any) {
      setError(err?.response?.data?.error || 'Signup failed');
    }
    setLoading(false);
  }

  return (
    <form onSubmit={submit} style={{ maxWidth: 480 }} className="card">
      <h2>Sign Up</h2>
      {error && <div className="alert error">{error}</div>}
      <div>
        <label>Email</label>
        <input className="input" value={email} onChange={(e) => setEmail(e.target.value)} />
      </div>
      {/* OTP flow removed */}
      <div>
        <label>Password</label>
        <input className="input" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
      </div>
      <div style={{ marginTop: 8 }}>
        <button className="btn" type="submit" disabled={loading}>{loading ? 'Signing up...' : 'Sign Up'}</button>
      </div>
    </form>
  );
}

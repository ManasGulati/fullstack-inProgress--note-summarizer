import React, { useState } from 'react';
import api from '../lib/apiClient';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      // Password reset via OTP has been disabled in the backend.
      alert('Password reset via OTP has been disabled. Please contact support.');
      setEmail('');
    } catch (err: any) { alert(err?.response?.data?.error || 'Request failed'); }
    setLoading(false);
  }

  return (
    <form onSubmit={submit} style={{ maxWidth: 480 }} className="card">
      <h2>Forgot Password</h2>
      <div>
        <label>Email</label>
        <input className="input" value={email} onChange={(e) => setEmail(e.target.value)} />
      </div>
      <div style={{ marginTop: 8 }}>
        <button className="btn" disabled={loading}>{loading ? 'Sending...' : 'Send reset code'}</button>
      </div>
    </form>
  );
}

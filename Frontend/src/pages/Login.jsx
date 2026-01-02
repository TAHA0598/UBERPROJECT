import { useState } from 'react';
import api from '../api/axios';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);
    try {
      const res = await api.post('/api/auth/login', form);
      setMessage({ type: 'success', text: res.data.message || 'Connexion réussie' });
      // Optionally store user
      localStorage.setItem('user', JSON.stringify(res.data.data.user || {}));
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.message || err.message || 'Erreur' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-form">
      <h2>Login</h2>
      {message && <div className={message.type}>{message.text}</div>}
      <form onSubmit={submit}>
        <input name="email" type="email" placeholder="Email" value={form.email} onChange={onChange} required />
        <input name="password" type="password" placeholder="Password" value={form.password} onChange={onChange} required />
        <button type="submit" disabled={loading}>{loading ? 'Signing...' : 'Login'}</button>
      </form>
    </div>
  );
}

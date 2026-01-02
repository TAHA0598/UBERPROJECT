import { useState } from 'react';
import api from '../api/axios';

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '', phone: '', role: 'passenger' });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);
    try {
      const payload = { ...form };
      // For driver, include simple vehicle info placeholders if role is driver
      if (payload.role === 'driver') {
        payload.licenseNumber = payload.licenseNumber || 'DRV-000';
        payload.vehicleInfo = payload.vehicleInfo || { make: 'Toyota', model: 'Corolla', year: 2020, licensePlate: 'ABC-123' };
      }
      const res = await api.post('/api/auth/register', payload);
      setMessage({ type: 'success', text: res.data.message || 'Inscription réussie' });
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.message || err.message || 'Erreur' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-form">
      <h2>Register</h2>
      {message && <div className={message.type}>{message.text}</div>}
      <form onSubmit={submit}>
        <input name="name" placeholder="Name" value={form.name} onChange={onChange} required />
        <input name="email" type="email" placeholder="Email" value={form.email} onChange={onChange} required />
        <input name="password" type="password" placeholder="Password" value={form.password} onChange={onChange} required />
        <input name="phone" placeholder="Phone" value={form.phone} onChange={onChange} required />
        <select name="role" value={form.role} onChange={onChange}>
          <option value="passenger">Passenger</option>
          <option value="driver">Driver</option>
        </select>
        <button type="submit" disabled={loading}>{loading ? 'Submitting...' : 'Register'}</button>
      </form>
    </div>
  );
}

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import { BrickLogo } from '../components/Layout';

export default function LoginPage() {
  const [phoneOrEmail, setPhoneOrEmail] = useState('admin@bakimalbikri.com');
  const [password, setPassword] = useState('12345678');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const { data } = await api.post('/auth/login', { phoneOrEmail, password });
      if (data.user?.role !== 'admin') {
        setError('Admin access required.');
        return;
      }
      localStorage.setItem('admin_token', data.accessToken);
      localStorage.setItem('admin_user', JSON.stringify(data.user));
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.error || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#0B1E45] p-4">
      <div className="w-full max-w-md rounded-2xl border border-[#DDE1E7] bg-white p-8 shadow-xl">
        <div className="mb-6">
          <BrickLogo />
          <h1 className="mt-5 text-2xl font-semibold text-[#161B24]">Admin log in</h1>
          <p className="mt-1 text-sm text-[#4D5563]">
            Sign in to manage listings, users, verifications, and roles.
          </p>
        </div>

        {error && (
          <div className="mb-4 rounded-lg bg-[#FDEEEC] px-3 py-2 text-sm text-[#CE3526]">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1.5 block text-sm font-semibold text-[#161B24]">
              Email or phone
            </label>
            <input
              type="text"
              value={phoneOrEmail}
              onChange={(e) => setPhoneOrEmail(e.target.value)}
              className="h-12 w-full rounded-[10px] border border-[#DDE1E7] px-3.5 text-sm outline-none focus:border-[#1B479F]"
              required
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-semibold text-[#161B24]">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="h-12 w-full rounded-[10px] border border-[#DDE1E7] px-3.5 text-sm outline-none focus:border-[#1B479F]"
              required
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="h-12 w-full rounded-[10px] bg-[#1B479F] text-sm font-semibold text-white hover:bg-[#153982] disabled:opacity-60"
          >
            {loading ? 'Signing in...' : 'Log in'}
          </button>
        </form>
      </div>
    </div>
  );
}

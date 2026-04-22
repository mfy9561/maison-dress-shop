import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';
import { login as loginApi } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';

const LoginPage = () => {
  const [form, setForm] = useState({ email: '', password: '' });
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/';

  const handleChange = e => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await loginApi(form);
      login(data);
      toast.success(`Welcome back, ${data.name}!`);
      navigate(data.role === 'admin' ? '/admin' : from, { replace: true });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Invalid credentials');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex animate-fade-in">
      {/* Left image */}
      <div className="hidden lg:block lg:w-1/2 relative overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=900&q=80"
          alt="Fashion"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/20" />
        <div className="absolute bottom-12 left-12 text-white">
          <h2 className="text-5xl font-sans font-light leading-tight">Welcome<br />Back</h2>
          <p className="font-body text-white/70 mt-3">Sign in to access your orders and wishlist</p>
        </div>
      </div>

      {/* Right form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center px-8 py-12">
        <div className="w-full max-w-md">
          <Link to="/" className="text-2xl font-sans font-light tracking-[0.2em] block mb-12">MAISON</Link>
          <h1 className="text-3xl font-sans font-light mb-2">Sign In</h1>
          <p className="text-gray-400 font-body text-sm mb-10">
            Don't have an account?{' '}
            <Link to="/register" className="text-dark underline">Create one</Link>
          </p>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-xs tracking-widest uppercase font-body text-gray-500 mb-2">Email</label>
              <input
                type="email" name="email" value={form.email} onChange={handleChange} required
                className="w-full border border-gray-200 px-4 py-3.5 text-sm font-body focus:outline-none focus:border-dark transition-colors"
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label className="block text-xs tracking-widest uppercase font-body text-gray-500 mb-2">Password</label>
              <div className="relative">
                <input
                  type={showPass ? 'text' : 'password'} name="password" value={form.password} onChange={handleChange} required
                  className="w-full border border-gray-200 px-4 py-3.5 pr-12 text-sm font-body focus:outline-none focus:border-dark transition-colors"
                  placeholder="••••••••"
                />
                <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-dark">
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <button
              type="submit" disabled={loading}
              className="w-full bg-dark text-white py-4 text-xs tracking-widest uppercase font-body hover:bg-gray-800 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {loading ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : 'Sign In'}
            </button>
          </form>

          <div className="mt-8 p-4 bg-gray-50 border border-gray-100">
            <p className="text-xs font-body text-gray-500 font-medium mb-2 tracking-wider uppercase">Demo Accounts</p>
            <p className="text-xs font-body text-gray-500">Admin: admin@dressshop.com / admin123</p>
            <p className="text-xs font-body text-gray-500 mt-1">Register a new account to test user features</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;

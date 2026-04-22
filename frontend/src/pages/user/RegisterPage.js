import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';
import { register as registerApi } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';

const RegisterPage = () => {
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = e => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirm) { toast.error('Passwords do not match'); return; }
    if (form.password.length < 6) { toast.error('Password must be at least 6 characters'); return; }
    setLoading(true);
    try {
      const { data } = await registerApi({ name: form.name, email: form.email, password: form.password });
      login(data);
      toast.success(`Welcome to MAISON, ${data.name}!`);
      navigate('/');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex animate-fade-in">
      <div className="hidden lg:block lg:w-1/2 relative overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=900&q=80"
          alt="Fashion"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/20" />
        <div className="absolute bottom-12 left-12 text-white">
          <h2 className="text-5xl font-sans font-light leading-tight">Join<br />MAISON</h2>
          <p className="font-body text-white/70 mt-3">Curated fashion for the discerning wardrobe</p>
        </div>
      </div>

      <div className="w-full lg:w-1/2 flex items-center justify-center px-8 py-12">
        <div className="w-full max-w-md">
          <Link to="/" className="text-2xl font-sans font-light tracking-[0.2em] block mb-12">MAISON</Link>
          <h1 className="text-3xl font-sans font-light mb-2">Create Account</h1>
          <p className="text-gray-400 font-body text-sm mb-10">
            Already have an account?{' '}
            <Link to="/login" className="text-dark underline">Sign in</Link>
          </p>

          <form onSubmit={handleSubmit} className="space-y-5">
            {[
              { name: 'name', label: 'Full Name', type: 'text', placeholder: 'Jane Smith' },
              { name: 'email', label: 'Email', type: 'email', placeholder: 'you@example.com' },
            ].map(field => (
              <div key={field.name}>
                <label className="block text-xs tracking-widest uppercase font-body text-gray-500 mb-2">{field.label}</label>
                <input
                  type={field.type} name={field.name} value={form[field.name]} onChange={handleChange} required
                  className="w-full border border-gray-200 px-4 py-3.5 text-sm font-body focus:outline-none focus:border-dark transition-colors"
                  placeholder={field.placeholder}
                />
              </div>
            ))}
            {['password', 'confirm'].map((field, i) => (
              <div key={field}>
                <label className="block text-xs tracking-widest uppercase font-body text-gray-500 mb-2">
                  {i === 0 ? 'Password' : 'Confirm Password'}
                </label>
                <div className="relative">
                  <input
                    type={showPass ? 'text' : 'password'} name={field} value={form[field]} onChange={handleChange} required
                    className="w-full border border-gray-200 px-4 py-3.5 pr-12 text-sm font-body focus:outline-none focus:border-dark transition-colors"
                    placeholder="••••••••"
                  />
                  {i === 0 && (
                    <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-dark">
                      {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  )}
                </div>
              </div>
            ))}

            <button
              type="submit" disabled={loading}
              className="w-full bg-dark text-white py-4 text-xs tracking-widest uppercase font-body hover:bg-gray-800 transition-colors disabled:opacity-50 flex items-center justify-center gap-2 mt-2"
            >
              {loading ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : 'Create Account'}
            </button>
          </form>

          <p className="text-xs font-body text-gray-400 mt-6 text-center leading-relaxed">
            By creating an account, you agree to our{' '}
            <button type="button" className="underline">Terms of Service</button> and{' '}
            <button type="button" className="underline">Privacy Policy</button>.
          </p>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;

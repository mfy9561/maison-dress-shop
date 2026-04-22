import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { updateProfile } from '../../services/api';
import toast from 'react-hot-toast';

const ProfilePage = () => {
  const { user, updateUser } = useAuth();
  const [form, setForm] = useState({ name: user?.name || '', email: user?.email || '', password: '', newPassword: '' });
  const [loading, setLoading] = useState(false);

  const handleChange = e => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const updateData = { name: form.name, email: form.email };
      if (form.newPassword) updateData.password = form.newPassword;
      const { data } = await updateProfile(updateData);
      updateUser(data);
      toast.success('Profile updated!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Update failed');
    } finally {
      setLoading(false);
    }
  };

  const inputClass = "w-full border border-gray-200 px-4 py-3.5 text-sm font-body focus:outline-none focus:border-dark transition-colors";

  return (
    <div className="max-w-2xl mx-auto px-6 py-12 animate-fade-in">
      <h1 className="text-4xl font-sans font-light mb-10">My Profile</h1>

      <div className="bg-white border border-gray-100 p-8">
        <div className="flex items-center gap-6 mb-10 pb-10 border-b border-gray-100">
          <div className="w-20 h-20 bg-dark text-white flex items-center justify-center text-3xl font-sans rounded-full">
            {user?.name?.charAt(0).toUpperCase()}
          </div>
          <div>
            <h2 className="text-xl font-sans">{user?.name}</h2>
            <p className="text-gray-400 font-body text-sm">{user?.email}</p>
            <span className={`text-xs tracking-widest uppercase font-body px-2 py-1 mt-2 inline-block ${user?.role === 'admin' ? 'bg-brand-100 text-brand-700' : 'bg-gray-100 text-gray-600'}`}>
              {user?.role}
            </span>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-xs tracking-widest uppercase font-body text-gray-500 mb-2">Full Name</label>
            <input type="text" name="name" value={form.name} onChange={handleChange} required className={inputClass} />
          </div>
          <div>
            <label className="block text-xs tracking-widest uppercase font-body text-gray-500 mb-2">Email</label>
            <input type="email" name="email" value={form.email} onChange={handleChange} required className={inputClass} />
          </div>
          <div className="border-t border-gray-100 pt-6">
            <p className="text-xs tracking-widest uppercase font-body text-gray-400 mb-4">Change Password (optional)</p>
            <input type="password" name="newPassword" value={form.newPassword} onChange={handleChange} placeholder="New password (leave blank to keep current)" className={inputClass} />
          </div>
          <button
            type="submit" disabled={loading}
            className="bg-dark text-white px-10 py-4 text-xs tracking-widest uppercase font-body hover:bg-gray-800 transition-colors disabled:opacity-50 flex items-center gap-2"
          >
            {loading ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : 'Save Changes'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ProfilePage;

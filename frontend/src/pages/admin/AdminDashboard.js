import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { DollarSign, ShoppingBag, Package, Users, TrendingUp, ArrowRight } from 'lucide-react';
import { getAdminStats } from '../../services/api';
import { LoadingSpinner } from '../../components/common/LoadingSpinner';

const STATUS_STYLES = {
  pending: 'bg-yellow-50 text-yellow-700',
  processing: 'bg-blue-50 text-blue-700',
  shipped: 'bg-purple-50 text-purple-700',
  delivered: 'bg-green-50 text-green-700',
  cancelled: 'bg-red-50 text-red-700',
};

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAdminStats().then(res => setStats(res.data)).catch(console.error).finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner text="Loading dashboard..." />;

  const statCards = [
    { label: 'Total Revenue', value: `$${stats?.totalRevenue?.toFixed(2) || '0.00'}`, icon: DollarSign, color: 'bg-green-50 text-green-600', change: '+12% this month' },
    { label: 'Total Orders', value: stats?.totalOrders || 0, icon: ShoppingBag, color: 'bg-blue-50 text-blue-600', change: '+8% this week' },
    { label: 'Products', value: stats?.totalProducts || 0, icon: Package, color: 'bg-purple-50 text-purple-600', change: 'In catalog' },
    { label: 'Customers', value: stats?.totalUsers || 0, icon: Users, color: 'bg-orange-50 text-orange-600', change: '+3 new today' },
  ];

  return (
    <div className="animate-fade-in">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-sans font-light">Dashboard</h1>
          <p className="text-gray-400 text-sm font-body mt-1">Overview of your store performance</p>
        </div>
        <Link to="/admin/products/new" className="bg-dark text-white px-6 py-3 text-xs tracking-widest uppercase font-body hover:bg-gray-800 transition-colors flex items-center gap-2">
          + Add Product
        </Link>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
        {statCards.map(({ label, value, icon: Icon, color, change }) => (
          <div key={label} className="bg-white border border-gray-100 p-6">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs tracking-widest uppercase font-body text-gray-400">{label}</span>
              <div className={`w-10 h-10 rounded-full ${color} flex items-center justify-center`}>
                <Icon size={18} />
              </div>
            </div>
            <p className="text-3xl font-sans font-light">{value}</p>
            <p className="text-xs font-body text-gray-400 mt-2 flex items-center gap-1">
              <TrendingUp size={10} className="text-green-500" /> {change}
            </p>
          </div>
        ))}
      </div>

      {/* Recent orders */}
      <div className="bg-white border border-gray-100">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <h2 className="text-sm tracking-widest uppercase font-body font-medium">Recent Orders</h2>
          <Link to="/admin/orders" className="text-xs font-body text-gray-400 flex items-center gap-1 hover:text-dark transition-colors">
            View all <ArrowRight size={12} />
          </Link>
        </div>
        {!stats?.recentOrders?.length ? (
          <div className="px-6 py-12 text-center text-gray-400 font-body text-sm">No orders yet</div>
        ) : (
          <div className="divide-y divide-gray-100">
            {stats.recentOrders.map(order => (
              <div key={order._id} className="flex items-center justify-between px-6 py-4 hover:bg-gray-50 transition-colors">
                <div>
                  <p className="text-sm font-medium">#{order._id.slice(-8).toUpperCase()}</p>
                  <p className="text-xs text-gray-400 font-body mt-0.5">{order.user?.name || 'Unknown'} · {new Date(order.createdAt).toLocaleDateString()}</p>
                </div>
                <div className="flex items-center gap-4">
                  <span className={`text-xs px-3 py-1.5 font-body tracking-wider uppercase ${STATUS_STYLES[order.status]}`}>
                    {order.status}
                  </span>
                  <span className="text-sm font-body font-medium">${order.total?.toFixed(2)}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;

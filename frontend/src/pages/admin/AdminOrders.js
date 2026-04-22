import React, { useEffect, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { getAdminOrders, updateOrderStatus } from '../../services/api';
import { LoadingSpinner } from '../../components/common/LoadingSpinner';
import toast from 'react-hot-toast';

const STATUS_STYLES = {
  pending: 'bg-yellow-50 text-yellow-700 border-yellow-200',
  processing: 'bg-blue-50 text-blue-700 border-blue-200',
  shipped: 'bg-purple-50 text-purple-700 border-purple-200',
  delivered: 'bg-green-50 text-green-700 border-green-200',
  cancelled: 'bg-red-50 text-red-700 border-red-200',
};

const ORDER_STATUSES = ['pending', 'processing', 'shipped', 'delivered', 'cancelled'];

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');
  const [expandedId, setExpandedId] = useState(null);
  const [updating, setUpdating] = useState(null);

  useEffect(() => {
    getAdminOrders()
      .then(res => setOrders(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const handleStatusChange = async (orderId, status) => {
    setUpdating(orderId);
    try {
      const { data } = await updateOrderStatus(orderId, status);
      setOrders(prev => prev.map(o => o._id === orderId ? { ...o, status: data.status } : o));
      toast.success(`Order marked as ${status}`);
    } catch {
      toast.error('Failed to update status');
    } finally {
      setUpdating(null);
    }
  };

  const filtered = filter ? orders.filter(o => o.status === filter) : orders;

  if (loading) return <LoadingSpinner text="Loading orders..." />;

  return (
    <div className="animate-fade-in">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-sans font-light">Orders</h1>
          <p className="text-gray-400 text-sm font-body mt-1">{orders.length} total orders</p>
        </div>
        <div className="relative">
          <select
            value={filter} onChange={e => setFilter(e.target.value)}
            className="appearance-none border border-gray-200 pl-4 pr-8 py-3 text-xs font-body tracking-widest uppercase focus:outline-none focus:border-dark bg-white cursor-pointer"
          >
            <option value="">All Status</option>
            {ORDER_STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
          <ChevronDown size={12} className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400" />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-24 text-gray-400 font-body">No orders found</div>
      ) : (
        <div className="space-y-2">
          {filtered.map(order => (
            <div key={order._id} className="bg-white border border-gray-100">
              {/* Order header row */}
              <div
                className="flex flex-wrap items-center justify-between px-6 py-4 cursor-pointer hover:bg-gray-50 transition-colors gap-4"
                onClick={() => setExpandedId(expandedId === order._id ? null : order._id)}
              >
                <div className="flex items-center gap-6">
                  <div>
                    <p className="text-sm font-medium font-body">#{order._id.slice(-8).toUpperCase()}</p>
                    <p className="text-xs text-gray-400 font-body mt-0.5">
                      {new Date(order.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm font-medium">{order.user?.name || 'Unknown'}</p>
                    <p className="text-xs text-gray-400 font-body">{order.user?.email}</p>
                  </div>
                </div>

                <div className="flex items-center gap-6">
                  <div className="text-right">
                    <p className="text-sm font-body font-medium">${order.total?.toFixed(2)}</p>
                    <p className="text-xs text-gray-400 font-body">{order.items?.length} item{order.items?.length !== 1 ? 's' : ''}</p>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className={`relative ${updating === order._id ? 'opacity-50' : ''}`}>
                      <select
                        value={order.status}
                        onChange={e => { e.stopPropagation(); handleStatusChange(order._id, e.target.value); }}
                        onClick={e => e.stopPropagation()}
                        disabled={updating === order._id}
                        className={`appearance-none text-xs font-body px-3 py-2 pr-7 border uppercase tracking-wider focus:outline-none cursor-pointer ${STATUS_STYLES[order.status]} disabled:cursor-not-allowed`}
                      >
                        {ORDER_STATUSES.map(s => <option key={s} value={s} className="bg-white text-dark normal-case">{s}</option>)}
                      </select>
                      <ChevronDown size={10} className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" />
                    </div>

                    <div className={`transition-transform duration-200 ${expandedId === order._id ? 'rotate-180' : ''}`}>
                      <ChevronDown size={16} className="text-gray-400" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Expanded details */}
              {expandedId === order._id && (
                <div className="border-t border-gray-100 px-6 py-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Items */}
                  <div>
                    <h3 className="text-xs tracking-widest uppercase font-body font-medium mb-4">Items Ordered</h3>
                    <div className="space-y-3">
                      {order.items?.map((item, i) => (
                        <div key={i} className="flex gap-3">
                          <div className="w-12 h-15 overflow-hidden bg-gray-100 flex-shrink-0" style={{ height: '60px' }}>
                            {item.image && <img src={item.image} alt={item.name} className="w-full h-full object-cover" />}
                          </div>
                          <div>
                            <p className="text-sm font-medium">{item.name}</p>
                            <p className="text-xs text-gray-400 font-body">{item.size} · {item.color} · ×{item.quantity}</p>
                            <p className="text-xs font-body font-medium mt-0.5">${(item.price * item.quantity).toFixed(2)}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Shipping + payment */}
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-xs tracking-widest uppercase font-body font-medium mb-3">Shipping Address</h3>
                      <div className="text-sm text-gray-600 font-body space-y-0.5">
                        <p className="font-medium text-dark">{order.shippingAddress?.fullName}</p>
                        <p>{order.shippingAddress?.street}</p>
                        <p>{order.shippingAddress?.city}, {order.shippingAddress?.state} {order.shippingAddress?.zip}</p>
                        <p>{order.shippingAddress?.country}</p>
                      </div>
                    </div>
                    <div>
                      <h3 className="text-xs tracking-widest uppercase font-body font-medium mb-3">Payment</h3>
                      <div className="text-sm font-body space-y-1">
                        <div className="flex justify-between text-gray-500"><span>Subtotal</span><span>${order.subtotal?.toFixed(2)}</span></div>
                        <div className="flex justify-between text-gray-500"><span>Shipping</span><span>{order.shippingCost === 0 ? 'Free' : `$${order.shippingCost}`}</span></div>
                        <div className="flex justify-between text-gray-500"><span>Tax</span><span>${order.tax?.toFixed(2)}</span></div>
                        <div className="flex justify-between font-medium pt-1 border-t border-gray-100"><span>Total</span><span>${order.total?.toFixed(2)}</span></div>
                        <div className="flex items-center gap-2 mt-2">
                          <div className={`w-2 h-2 rounded-full ${order.isPaid ? 'bg-green-500' : 'bg-yellow-500'}`} />
                          <span className="text-xs text-gray-400">{order.isPaid ? 'Paid' : 'Unpaid'}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminOrders;

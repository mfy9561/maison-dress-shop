import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Package } from 'lucide-react';
import { getMyOrders } from '../../services/api';
import { LoadingSpinner } from '../../components/common/LoadingSpinner';

const STATUS_STYLES = {
  pending: 'bg-yellow-50 text-yellow-700',
  processing: 'bg-blue-50 text-blue-700',
  shipped: 'bg-purple-50 text-purple-700',
  delivered: 'bg-green-50 text-green-700',
  cancelled: 'bg-red-50 text-red-700',
};

const OrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getMyOrders().then(res => setOrders(res.data)).catch(console.error).finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner size="lg" text="Loading orders..." />;

  return (
    <div className="max-w-4xl mx-auto px-6 py-12 animate-fade-in">
      <h1 className="text-4xl font-sans font-light mb-2">My Orders</h1>
      <p className="text-gray-400 font-body text-sm mb-10">{orders.length} order{orders.length !== 1 ? 's' : ''} total</p>

      {orders.length === 0 ? (
        <div className="text-center py-24">
          <Package size={64} className="text-gray-200 mx-auto mb-6" />
          <h2 className="text-2xl font-sans font-light mb-4">No orders yet</h2>
          <Link to="/products" className="inline-block bg-dark text-white px-10 py-4 text-xs tracking-widest uppercase font-body hover:bg-gray-800 transition-colors">
            Start Shopping
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map(order => (
            <div key={order._id} className="border border-gray-100 hover:border-gray-300 transition-colors">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between p-6 border-b border-gray-100 gap-4">
                <div>
                  <p className="text-xs text-gray-400 font-body tracking-wider mb-1">
                    Order #{order._id.slice(-8).toUpperCase()}
                  </p>
                  <p className="text-sm font-body text-gray-500">
                    {new Date(order.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                  </p>
                </div>
                <div className="flex items-center gap-6">
                  <div className="text-right">
                    <p className="text-xs text-gray-400 font-body mb-1">Total</p>
                    <p className="font-medium font-body">${order.total?.toFixed(2)}</p>
                  </div>
                  <span className={`text-xs font-body px-3 py-1.5 tracking-wider uppercase ${STATUS_STYLES[order.status]}`}>
                    {order.status}
                  </span>
                  <Link to={`/order-confirmation/${order._id}`} className="text-xs tracking-widest uppercase font-body border border-gray-200 px-4 py-2 hover:border-dark transition-colors">
                    Details
                  </Link>
                </div>
              </div>
              <div className="p-6">
                <div className="flex gap-3 overflow-x-auto">
                  {order.items.map((item, i) => (
                    <div key={i} className="flex gap-3 flex-shrink-0">
                      <div className="w-14 h-18 overflow-hidden bg-gray-100 flex-shrink-0" style={{ height: '72px' }}>
                        {item.image && <img src={item.image} alt={item.name} className="w-full h-full object-cover" />}
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-medium truncate max-w-[140px]">{item.name}</p>
                        <p className="text-xs text-gray-400 font-body">{item.size} · {item.color}</p>
                        <p className="text-xs font-body font-medium mt-1">×{item.quantity} · ${item.price}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default OrdersPage;

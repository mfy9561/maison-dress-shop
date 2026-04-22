import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { CheckCircle, Package, Truck, Home } from 'lucide-react';
import { getOrder } from '../../services/api';
import { LoadingSpinner } from '../../components/common/LoadingSpinner';

const OrderConfirmationPage = () => {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getOrder(id).then(res => setOrder(res.data)).catch(console.error).finally(() => setLoading(false));
  }, [id]);

  if (loading) return <LoadingSpinner size="lg" text="Loading order..." />;
  if (!order) return <div className="text-center py-24 font-body text-gray-400">Order not found</div>;

  const steps = ['Order Placed', 'Processing', 'Shipped', 'Delivered'];
  const statusIdx = ['pending', 'processing', 'shipped', 'delivered'].indexOf(order.status);

  return (
    <div className="max-w-3xl mx-auto px-6 py-16 animate-fade-in">
      {/* Success header */}
      <div className="text-center mb-12">
        <div className="flex justify-center mb-6">
          <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center">
            <CheckCircle size={40} className="text-green-500" />
          </div>
        </div>
        <h1 className="text-4xl font-sans font-light mb-3">Order Confirmed!</h1>
        <p className="text-gray-500 font-body">Thank you for your purchase, your order is being prepared.</p>
        <p className="text-xs tracking-widest uppercase font-body text-brand-600 mt-2">Order #{id.slice(-8).toUpperCase()}</p>
      </div>

      {/* Progress tracker */}
      <div className="bg-gray-50 p-8 mb-8">
        <div className="flex items-center justify-between">
          {steps.map((step, i) => (
            <React.Fragment key={step}>
              <div className="flex flex-col items-center gap-2 flex-1">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all ${
                  i <= statusIdx ? 'bg-dark border-dark text-white' : 'border-gray-200 text-gray-300'
                }`}>
                  {i === 0 && <CheckCircle size={16} />}
                  {i === 1 && <Package size={16} />}
                  {i === 2 && <Truck size={16} />}
                  {i === 3 && <Home size={16} />}
                </div>
                <span className={`text-xs font-body text-center ${i <= statusIdx ? 'text-dark font-medium' : 'text-gray-400'}`}>
                  {step}
                </span>
              </div>
              {i < steps.length - 1 && (
                <div className={`flex-1 h-px mx-2 mb-6 ${i < statusIdx ? 'bg-dark' : 'bg-gray-200'}`} />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Order details */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {/* Shipping address */}
        <div className="bg-white border border-gray-100 p-6">
          <h3 className="text-xs tracking-widest uppercase font-body font-medium mb-4">Shipping To</h3>
          <div className="text-sm font-body text-gray-600 space-y-1">
            <p className="font-medium text-dark">{order.shippingAddress.fullName}</p>
            <p>{order.shippingAddress.street}</p>
            <p>{order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zip}</p>
            <p>{order.shippingAddress.country}</p>
          </div>
        </div>

        {/* Payment info */}
        <div className="bg-white border border-gray-100 p-6">
          <h3 className="text-xs tracking-widest uppercase font-body font-medium mb-4">Payment Summary</h3>
          <div className="text-sm font-body text-gray-600 space-y-2">
            <div className="flex justify-between"><span>Subtotal</span><span>${order.subtotal?.toFixed(2)}</span></div>
            <div className="flex justify-between"><span>Shipping</span><span>{order.shippingCost === 0 ? 'Free' : `$${order.shippingCost}`}</span></div>
            <div className="flex justify-between"><span>Tax</span><span>${order.tax?.toFixed(2)}</span></div>
            <div className="flex justify-between font-medium text-dark border-t border-gray-100 pt-2 mt-2">
              <span>Total</span><span>${order.total?.toFixed(2)}</span>
            </div>
            <div className="flex items-center gap-2 mt-2">
              <div className={`w-2 h-2 rounded-full ${order.isPaid ? 'bg-green-500' : 'bg-yellow-500'}`} />
              <span className="text-xs">{order.isPaid ? 'Payment received' : 'Payment pending'}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Order items */}
      <div className="border border-gray-100 mb-10">
        <div className="px-6 py-4 border-b border-gray-100">
          <h3 className="text-xs tracking-widest uppercase font-body font-medium">Order Items</h3>
        </div>
        <div className="divide-y divide-gray-100">
          {order.items.map((item, i) => (
            <div key={i} className="flex gap-4 p-6">
              <div className="w-16 h-20 bg-gray-100 overflow-hidden flex-shrink-0">
                {item.image && <img src={item.image} alt={item.name} className="w-full h-full object-cover" />}
              </div>
              <div className="flex-1">
                <p className="font-medium text-sm">{item.name}</p>
                <p className="text-xs text-gray-500 font-body mt-1">{item.size} · {item.color} · Qty: {item.quantity}</p>
                <p className="text-sm font-body font-medium mt-2">${(item.price * item.quantity).toFixed(2)}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA buttons */}
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Link to="/orders" className="border border-dark text-center px-10 py-4 text-xs tracking-widest uppercase font-body hover:bg-dark hover:text-white transition-all">
          View All Orders
        </Link>
        <Link to="/products" className="bg-dark text-white text-center px-10 py-4 text-xs tracking-widest uppercase font-body hover:bg-gray-800 transition-colors">
          Continue Shopping
        </Link>
      </div>
    </div>
  );
};

export default OrderConfirmationPage;

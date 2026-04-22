import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCart } from '../../context/CartContext';

const CartPage = () => {
  const { items, removeFromCart, updateQuantity, subtotal, itemCount } = useCart();
  const navigate = useNavigate();
  const shipping = subtotal >= 150 ? 0 : 12;
  const tax = +(subtotal * 0.08).toFixed(2);
  const total = subtotal + shipping + tax;

  if (items.length === 0) return (
    <div className="max-w-7xl mx-auto px-6 py-24 text-center animate-fade-in">
      <ShoppingBag size={64} className="text-gray-200 mx-auto mb-6" />
      <h2 className="text-3xl font-sans font-light mb-4">Your bag is empty</h2>
      <p className="text-gray-500 font-body mb-8">Looks like you haven't added anything yet.</p>
      <Link to="/products" className="inline-block bg-dark text-white px-10 py-4 text-xs tracking-widest uppercase font-body hover:bg-gray-800 transition-colors">
        Start Shopping
      </Link>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 animate-fade-in">
      <h1 className="text-4xl font-sans font-light mb-2">Shopping Bag</h1>
      <p className="text-gray-400 font-body text-sm mb-10">{itemCount} item{itemCount !== 1 ? 's' : ''}</p>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Items */}
        <div className="lg:col-span-2 space-y-6">
          {items.map((item, idx) => (
            <div key={idx} className="flex gap-6 pb-6 border-b border-gray-100">
              <Link to={`/products/${item.product._id}`} className="flex-shrink-0 w-28 h-36 overflow-hidden bg-gray-100">
                <img
                  src={item.product.images?.[0]}
                  alt={item.product.name}
                  className="w-full h-full object-cover img-zoom"
                />
              </Link>
              <div className="flex-1">
                <div className="flex justify-between">
                  <div>
                    <Link to={`/products/${item.product._id}`} className="text-base font-medium hover:text-brand-600 transition-colors">
                      {item.product.name}
                    </Link>
                    <div className="flex gap-4 mt-1.5 text-sm text-gray-500 font-body">
                      {item.size && <span>Size: {item.size}</span>}
                      {item.color && <span>Color: {item.color}</span>}
                    </div>
                  </div>
                  <p className="text-base font-body font-medium">${(item.product.price * item.quantity).toFixed(2)}</p>
                </div>

                <div className="flex items-center justify-between mt-4">
                  <div className="flex items-center border border-gray-200">
                    <button
                      onClick={() => updateQuantity(item.product._id, item.size, item.color, item.quantity - 1)}
                      className="p-2.5 hover:bg-gray-50 transition-colors"
                    >
                      <Minus size={12} />
                    </button>
                    <span className="px-4 text-sm font-body">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.product._id, item.size, item.color, item.quantity + 1)}
                      className="p-2.5 hover:bg-gray-50 transition-colors"
                    >
                      <Plus size={12} />
                    </button>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-gray-400">
                    <span className="font-body">${item.product.price} each</span>
                    <button
                      onClick={() => removeFromCart(item.product._id, item.size, item.color)}
                      className="hover:text-red-500 transition-colors flex items-center gap-1"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-gray-50 p-8 sticky top-24">
            <h2 className="text-sm tracking-widest uppercase font-body font-medium mb-8">Order Summary</h2>
            <div className="space-y-4 text-sm font-body">
              <div className="flex justify-between">
                <span className="text-gray-500">Subtotal ({itemCount} items)</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Shipping</span>
                <span className={shipping === 0 ? 'text-green-600' : ''}>
                  {shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Tax (8%)</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              {shipping > 0 && (
                <p className="text-xs text-brand-600 font-body">
                  Add ${(150 - subtotal).toFixed(2)} more for free shipping
                </p>
              )}
              <div className="border-t border-gray-200 pt-4 flex justify-between font-medium text-base">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>

            <button
              onClick={() => navigate('/checkout')}
              className="w-full bg-dark text-white py-4 text-xs tracking-widest uppercase font-body hover:bg-gray-800 transition-colors mt-8 flex items-center justify-center gap-2"
            >
              Proceed to Checkout <ArrowRight size={14} />
            </button>

            <Link to="/products" className="block text-center text-xs tracking-widest uppercase font-body text-gray-400 hover:text-dark transition-colors mt-4">
              Continue Shopping
            </Link>

            {/* Promo code */}
            <div className="mt-6 pt-6 border-t border-gray-200">
              <p className="text-xs tracking-widest uppercase font-body mb-3 text-gray-500">Promo Code</p>
              <div className="flex gap-2">
                <input type="text" placeholder="Enter code" className="flex-1 border border-gray-200 px-3 py-2 text-sm font-body focus:outline-none focus:border-dark" />
                <button className="border border-dark px-4 py-2 text-xs font-body tracking-wider uppercase hover:bg-dark hover:text-white transition-all">Apply</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;

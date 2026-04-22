import React from 'react';
import { Link } from 'react-router-dom';
import { X, ShoppingBag, Trash2, Plus, Minus } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useCartDrawer } from '../../context/CartDrawerContext';

const CartDrawer = () => {
  const { isOpen, closeDrawer } = useCartDrawer();
  const { items, removeFromCart, updateQuantity, subtotal, itemCount } = useCart();

  if (!isOpen) return null;

  return (
    <>
      <div
        className="fixed inset-0 bg-black/40 z-50 transition-opacity"
        onClick={closeDrawer}
      />
      <div className="fixed right-0 top-0 h-full w-full max-w-md bg-white z-50 shadow-2xl flex flex-col animate-slide-in-right">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <ShoppingBag size={18} />
            <h2 className="text-sm tracking-widest uppercase font-medium">
              Shopping Bag ({itemCount})
            </h2>
          </div>
          <button
            onClick={closeDrawer}
            className="p-1 hover:text-gray-500 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <ShoppingBag size={48} className="text-gray-200 mb-4" />
              <p className="text-gray-500 text-sm">Your bag is empty</p>
              <button
                onClick={closeDrawer}
                className="mt-4 text-xs tracking-widest uppercase underline"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {items.map((item, idx) => (
                <div key={idx} className="flex gap-4">
                  <div className="w-20 h-24 overflow-hidden bg-gray-100 flex-shrink-0">
                    <img
                      src={item.product.images?.[0]}
                      alt={item.product.name}
                      className="w-full h-full object-cover img-zoom"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-medium leading-tight line-clamp-2">
                      {item.product.name}
                    </h3>
                    <div className="flex gap-3 mt-1">
                      {item.size && (
                        <span className="text-xs text-gray-500">Size: {item.size}</span>
                      )}
                      {item.color && (
                        <span className="text-xs text-gray-500">Color: {item.color}</span>
                      )}
                    </div>
                    <p className="text-sm font-medium mt-1">${item.product.price}</p>
                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center border border-gray-200">
                        <button
                          onClick={() =>
                            updateQuantity(item.product._id, item.size, item.color, item.quantity - 1)
                          }
                          className="p-1.5 hover:bg-gray-50 transition-colors"
                        >
                          <Minus size={12} />
                        </button>
                        <span className="px-3 text-sm">{item.quantity}</span>
                        <button
                          onClick={() =>
                            updateQuantity(item.product._id, item.size, item.color, item.quantity + 1)
                          }
                          className="p-1.5 hover:bg-gray-50 transition-colors"
                        >
                          <Plus size={12} />
                        </button>
                      </div>
                      <button
                        onClick={() =>
                          removeFromCart(item.product._id, item.size, item.color)
                        }
                        className="text-gray-400 hover:text-red-500 transition-colors p-1"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-gray-100 px-6 py-6 space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-xs tracking-widest uppercase text-gray-500">
                Subtotal
              </span>
              <span className="text-lg font-sans">${subtotal.toFixed(2)}</span>
            </div>
            <p className="text-xs text-gray-400">
              Shipping and taxes calculated at checkout
            </p>
            <Link
              to="/checkout"
              onClick={closeDrawer}
              className="block w-full bg-dark text-white text-center py-4 text-xs tracking-widest uppercase hover:bg-gray-800 transition-colors"
            >
              Checkout · ${subtotal.toFixed(2)}
            </Link>
            <Link
              to="/cart"
              onClick={closeDrawer}
              className="block w-full border border-gray-300 text-center py-4 text-xs tracking-widest uppercase hover:bg-gray-50 transition-colors"
            >
              View Full Cart
            </Link>
          </div>
        )}
      </div>
    </>
  );
};

export default CartDrawer;

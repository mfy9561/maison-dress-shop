import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { useWishlist } from '../../context/WishlistContext';
import { useCart } from '../../context/CartContext';
import { useCartDrawer } from '../../context/CartDrawerContext';
import toast from 'react-hot-toast';

const WishlistPage = () => {
  const { items, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();
  const { openDrawer } = useCartDrawer();

  const handleMoveToCart = (product) => {
    const size = product.sizes?.[0] || '';
    const color = product.colors?.[0] || '';
    addToCart(product, size, color);
    removeFromWishlist(product._id);
    toast.success('Moved to bag!', {
      icon: '🛍️',
      style: { background: '#1a1a1a', color: '#fff', borderRadius: '0px' }
    });
    openDrawer();
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-12 animate-fade-in">
      <h1 className="text-4xl font-sans font-light mb-2">Wishlist</h1>
      <p className="text-gray-400 text-sm mb-10">{items.length} saved item{items.length !== 1 ? 's' : ''}</p>

      {items.length === 0 ? (
        <div className="text-center py-24">
          <Heart size={64} className="text-gray-200 mx-auto mb-6" />
          <h2 className="text-2xl font-sans font-light mb-4">Your wishlist is empty</h2>
          <p className="text-gray-400 text-sm mb-8">Save items you love to come back to them later.</p>
          <Link
            to="/products"
            className="inline-block bg-dark text-white px-10 py-4 text-xs tracking-widest uppercase hover:bg-gray-800 transition-colors"
          >
            Explore Collection
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {items.map(product => {
            const discount = product.originalPrice
              ? Math.round((1 - product.price / product.originalPrice) * 100)
              : null;

            return (
              <div key={product._id} className="group relative">
                {/* Image */}
                <div className="relative overflow-hidden bg-gray-100 aspect-[3/4]">
                  <Link to={`/products/${product._id}`}>
                    <img
                      src={product.images?.[0]}
                      alt={product.name}
                      className="w-full h-full object-cover img-zoom"
                    />
                  </Link>
                  {discount && (
                    <span className="absolute top-3 left-3 bg-dark text-white text-xs px-2 py-1 tracking-wider">
                      -{discount}%
                    </span>
                  )}
                  <button
                    onClick={() => { removeFromWishlist(product._id); toast('Removed from wishlist'); }}
                    className="absolute top-3 right-3 p-2 bg-white/90 hover:bg-red-50 transition-colors"
                    aria-label="Remove from wishlist"
                  >
                    <Trash2 size={14} className="text-red-400" />
                  </button>
                </div>

                {/* Info */}
                <div className="pt-3 pb-2">
                  <p className="text-xs text-gray-400 tracking-wider uppercase mb-1">{product.category}</p>
                  <Link to={`/products/${product._id}`}>
                    <h3 className="text-sm font-medium leading-snug line-clamp-2 hover:text-brand-600 transition-colors mb-2">
                      {product.name}
                    </h3>
                  </Link>
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-sm font-medium">${product.price}</span>
                    {product.originalPrice && (
                      <span className="text-xs text-gray-400 line-through">${product.originalPrice}</span>
                    )}
                  </div>

                  <button
                    onClick={() => handleMoveToCart(product)}
                    className="w-full bg-dark text-white py-2.5 text-xs tracking-widest uppercase hover:bg-gray-800 transition-colors flex items-center justify-center gap-2"
                  >
                    <ShoppingBag size={12} /> Add to Bag
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default WishlistPage;

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Star } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useCartDrawer } from '../../context/CartDrawerContext';
import { useWishlist } from '../../context/WishlistContext';
import toast from 'react-hot-toast';

const ProductCard = ({ product }) => {
  const [imgIdx, setImgIdx] = useState(0);
  const { addToCart } = useCart();
  const { openDrawer } = useCartDrawer();
  const { toggleWishlist, isWishlisted } = useWishlist();
  const wished = isWishlisted(product._id);

  const handleQuickAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const size = product.sizes?.[0] || '';
    const color = product.colors?.[0] || '';
    addToCart(product, size, color);
    toast.success('Added to bag', {
      icon: '🛍️',
      style: { background: '#1a1a1a', color: '#fff', borderRadius: '0px' },
    });
    openDrawer();
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
    toast(wished ? 'Removed from wishlist' : 'Saved to wishlist', {
      icon: wished ? '💔' : '❤️',
      style: { borderRadius: '0px' },
    });
  };

  const discount = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : null;

  return (
    <Link to={`/products/${product._id}`} className="product-card block group">
      {/* Image */}
      <div className="relative overflow-hidden bg-gray-100 aspect-[3/4]">
        <img
          src={product.images?.[imgIdx] || 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=600'}
          alt={product.name}
          className="w-full h-full object-cover img-zoom"
          onMouseEnter={() => product.images?.length > 1 && setImgIdx(1)}
          onMouseLeave={() => setImgIdx(0)}
          loading="lazy"
        />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1">
          {discount && (
            <span className="bg-dark text-white text-xs px-2 py-1 tracking-wider">
              -{discount}%
            </span>
          )}
          {product.featured && !discount && (
            <span className="bg-brand-400 text-white text-xs px-2 py-1 tracking-wider">
              Featured
            </span>
          )}
        </div>

        {/* Wishlist button */}
        <button
          onClick={handleWishlist}
          className="absolute top-3 right-3 p-2 bg-white/80 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-all duration-200 hover:bg-white"
          aria-label={wished ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <Heart
            size={14}
            className={wished ? 'fill-red-500 text-red-500' : 'text-gray-600'}
          />
        </button>

        {/* Quick Add */}
        <button
          onClick={handleQuickAdd}
          className="absolute bottom-0 left-0 right-0 bg-dark text-white py-3 text-xs tracking-widest uppercase translate-y-full group-hover:translate-y-0 transition-transform duration-300 flex items-center justify-center gap-2"
        >
          <ShoppingBag size={14} /> Quick Add
        </button>
      </div>

      {/* Info */}
      <div className="pt-4 pb-2 px-0.5">
        <p className="text-xs text-gray-400 tracking-wider uppercase mb-1">
          {product.category}
          {product.subcategory && ` · ${product.subcategory}`}
        </p>

        <h3 className="text-sm font-medium leading-snug line-clamp-2 mb-2">
          {product.name}
        </h3>

        {/* Stars */}
        <div className="flex items-center gap-1 mb-2">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              size={10}
              className={
                i < Math.floor(product.rating)
                  ? 'fill-brand-400 text-brand-400'
                  : 'text-gray-200 fill-gray-200'
              }
            />
          ))}
          <span className="text-xs text-gray-400 ml-1">({product.reviewCount})</span>
        </div>

        {/* Price */}
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium">${product.price}</span>
          {product.originalPrice && (
            <span className="text-xs text-gray-400 line-through">${product.originalPrice}</span>
          )}
        </div>

        {/* Colors */}
        {product.colors?.length > 0 && (
          <p className="text-xs text-gray-400 mt-1.5 truncate">
            {product.colors.slice(0, 3).join(' · ')}
            {product.colors.length > 3 && ` +${product.colors.length - 3}`}
          </p>
        )}
      </div>
    </Link>
  );
};

export default ProductCard;

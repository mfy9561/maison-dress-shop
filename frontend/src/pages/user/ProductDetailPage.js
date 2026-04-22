import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ShoppingBag, Heart, Star, Truck, RotateCcw, Shield, Share2 } from 'lucide-react';
import { getProduct, getProducts } from '../../services/api';
import { useCart } from '../../context/CartContext';
import { useCartDrawer } from '../../context/CartDrawerContext';
import { useWishlist } from '../../context/WishlistContext';
import { LoadingSpinner } from '../../components/common/LoadingSpinner';
import ProductCard from '../../components/common/ProductCard';
import toast from 'react-hot-toast';

const ProductDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { openDrawer } = useCartDrawer();
  const { toggleWishlist, isWishlisted } = useWishlist();

  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [tab, setTab] = useState('description');
  const [sizeError, setSizeError] = useState(false);
  const [imgZoomed, setImgZoomed] = useState(false);

  const wished = product ? isWishlisted(product._id) : false;

  useEffect(() => {
    setLoading(true);
    setSelectedImage(0);
    setSelectedSize('');
    setQuantity(1);
    setTab('description');
    setSizeError(false);

    getProduct(id)
      .then(res => {
        setProduct(res.data);
        setSelectedColor(res.data.colors?.[0] || '');
        return getProducts({ category: res.data.category, limit: 5 });
      })
      .then(res => setRelated(res.data.products.filter(p => p._id !== id).slice(0, 4)))
      .catch(() => toast.error('Failed to load product'))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <LoadingSpinner size="lg" text="Loading product..." />;
  if (!product) return (
    <div className="text-center py-24">
      <p className="text-gray-400 mb-4">Product not found</p>
      <Link to="/products" className="text-xs tracking-widest uppercase underline">Back to Shop</Link>
    </div>
  );

  const handleAddToCart = () => {
    if (product.sizes?.length > 0 && !selectedSize) {
      setSizeError(true);
      toast.error('Please select a size');
      return;
    }
    setSizeError(false);
    addToCart(product, selectedSize, selectedColor, quantity);
    toast.success('Added to bag!', {
      icon: '🛍️',
      style: { background: '#1a1a1a', color: '#fff', borderRadius: '0px' },
    });
    openDrawer();
  };

  const handleWishlist = () => {
    toggleWishlist(product);
    toast(wished ? 'Removed from wishlist' : 'Saved to wishlist', {
      icon: wished ? '💔' : '❤️',
      style: { borderRadius: '0px' },
    });
  };

  const handleShare = async () => {
    try {
      await navigator.share({ title: product.name, url: window.location.href });
    } catch {
      navigator.clipboard.writeText(window.location.href);
      toast.success('Link copied!', { style: { borderRadius: '0px' } });
    }
  };

  const discount = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : null;

  const breadcrumbs = [
    { label: 'Home', to: '/' },
    { label: product.category.charAt(0).toUpperCase() + product.category.slice(1), to: `/products?category=${product.category}` },
    { label: product.name },
  ];

  return (
    <div className="animate-fade-in">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-6 pt-4 pb-2">
        <nav className="flex items-center gap-2 text-xs text-gray-400 font-body">
          {breadcrumbs.map((crumb, i) => (
            <React.Fragment key={i}>
              {i > 0 && <span>/</span>}
              {crumb.to ? (
                <Link to={crumb.to} className="hover:text-dark transition-colors">{crumb.label}</Link>
              ) : (
                <span className="text-dark truncate max-w-[200px]">{crumb.label}</span>
              )}
            </React.Fragment>
          ))}
        </nav>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 xl:gap-20">

          {/* ── Images ── */}
          <div className="space-y-3">
            {/* Main image */}
            <div
              className="relative overflow-hidden bg-gray-100 aspect-[3/4] cursor-zoom-in"
              onClick={() => setImgZoomed(true)}
            >
              <img
                src={product.images?.[selectedImage]}
                alt={product.name}
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
              />
              {discount && (
                <span className="absolute top-4 left-4 bg-dark text-white text-xs px-3 py-1.5 tracking-wider">
                  -{discount}% OFF
                </span>
              )}
              <div className="absolute bottom-4 right-4 flex gap-2">
                <button
                  onClick={(e) => { e.stopPropagation(); handleWishlist(); }}
                  className="p-3 bg-white/90 backdrop-blur-sm hover:bg-white transition-colors shadow-sm"
                  aria-label="Wishlist"
                >
                  <Heart size={16} className={wished ? 'fill-red-500 text-red-500' : 'text-gray-600'} />
                </button>
                <button
                  onClick={(e) => { e.stopPropagation(); handleShare(); }}
                  className="p-3 bg-white/90 backdrop-blur-sm hover:bg-white transition-colors shadow-sm"
                  aria-label="Share"
                >
                  <Share2 size={16} className="text-gray-600" />
                </button>
              </div>
            </div>

            {/* Thumbnails */}
            {product.images?.length > 1 && (
              <div className="flex gap-2 overflow-x-auto pb-1">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImage(i)}
                    className={`flex-shrink-0 w-20 h-24 overflow-hidden border-2 transition-all duration-200 ${
                      selectedImage === i
                        ? 'border-dark opacity-100'
                        : 'border-transparent opacity-50 hover:opacity-80'
                    }`}
                  >
                    <img src={img} alt={`View ${i + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* ── Product Info ── */}
          <div className="lg:pt-2">
            {/* Category */}
            <p className="text-xs tracking-widest uppercase text-gray-400 mb-2">
              {product.category} {product.subcategory && `· ${product.subcategory}`}
            </p>

            {/* Name */}
            <h1 className="text-3xl md:text-4xl font-sans font-light leading-tight mb-4">
              {product.name}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-3 mb-5">
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={13}
                    className={i < Math.floor(product.rating)
                      ? 'fill-brand-400 text-brand-400'
                      : 'text-gray-200 fill-gray-200'
                    }
                  />
                ))}
              </div>
              <span className="text-sm text-gray-500 font-body">
                {product.rating} ({product.reviewCount} reviews)
              </span>
            </div>

            {/* Price */}
            <div className="flex items-center gap-4 mb-7 pb-7 border-b border-gray-100">
              <span className="text-3xl font-sans">${product.price}</span>
              {product.originalPrice && (
                <>
                  <span className="text-xl text-gray-400 line-through font-body">${product.originalPrice}</span>
                  <span className="bg-red-50 text-red-600 text-xs px-2.5 py-1 font-body tracking-wider">
                    Save ${(product.originalPrice - product.price).toFixed(0)}
                  </span>
                </>
              )}
            </div>

            {/* Color */}
            {product.colors?.length > 0 && (
              <div className="mb-6">
                <p className="text-xs tracking-widest uppercase font-body mb-3">
                  Color: <span className="text-gray-600 normal-case tracking-normal">{selectedColor}</span>
                </p>
                <div className="flex flex-wrap gap-2">
                  {product.colors.map(color => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`px-4 py-2 text-xs font-body border transition-all duration-200 ${
                        selectedColor === color
                          ? 'border-dark bg-dark text-white'
                          : 'border-gray-200 hover:border-gray-400 text-gray-700'
                      }`}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Size */}
            {product.sizes?.length > 0 && (
              <div className="mb-7">
                <div className="flex items-center justify-between mb-3">
                  <p className={`text-xs tracking-widest uppercase font-body ${sizeError ? 'text-red-500' : ''}`}>
                    Size {sizeError && <span className="normal-case tracking-normal">— required</span>}
                  </p>
                  <button className="text-xs font-body text-gray-400 underline underline-offset-2 hover:text-dark transition-colors">
                    Size Guide
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map(size => (
                    <button
                      key={size}
                      onClick={() => { setSelectedSize(size); setSizeError(false); }}
                      className={`min-w-[3rem] px-3 py-2.5 text-xs font-body border transition-all duration-200 ${
                        selectedSize === size
                          ? 'border-dark bg-dark text-white'
                          : sizeError
                          ? 'border-red-200 hover:border-dark text-gray-600'
                          : 'border-gray-200 hover:border-dark text-gray-600'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity + Add to Cart */}
            <div className="flex gap-3 mb-4">
              <div className="flex items-center border border-gray-200">
                <button
                  onClick={() => setQuantity(q => Math.max(1, q - 1))}
                  className="w-12 h-12 flex items-center justify-center hover:bg-gray-50 transition-colors text-lg font-light"
                >
                  −
                </button>
                <span className="w-10 text-center text-sm font-body">{quantity}</span>
                <button
                  onClick={() => setQuantity(q => Math.min(10, q + 1))}
                  className="w-12 h-12 flex items-center justify-center hover:bg-gray-50 transition-colors text-lg font-light"
                >
                  +
                </button>
              </div>
              <button
                onClick={handleAddToCart}
                className="flex-1 bg-dark text-white text-xs tracking-widest uppercase font-body hover:bg-gray-800 transition-colors flex items-center justify-center gap-2 h-12"
              >
                <ShoppingBag size={15} /> Add to Bag
              </button>
            </div>

            {/* Buy Now */}
            <button
              onClick={() => { handleAddToCart(); navigate('/checkout'); }}
              className="w-full border border-dark text-xs tracking-widest uppercase font-body h-12 hover:bg-dark hover:text-white transition-all duration-300 mb-6"
            >
              Buy Now
            </button>

            {/* Trust icons */}
            <div className="space-y-3 py-6 border-t border-b border-gray-100 mb-6">
              {[
                { Icon: Truck, text: 'Free shipping on orders over $150' },
                { Icon: RotateCcw, text: 'Free returns within 30 days' },
                { Icon: Shield, text: 'Secure SSL-encrypted payment' },
              ].map(({ Icon, text }) => (
                <div key={text} className="flex items-center gap-3 text-sm font-body text-gray-500">
                  <Icon size={15} className="text-brand-400 flex-shrink-0" />
                  {text}
                </div>
              ))}
            </div>

            {/* Tabs */}
            <div>
              <div className="flex gap-0 border-b border-gray-100 mb-5">
                {['description', 'details', 'care'].map(t => (
                  <button
                    key={t}
                    onClick={() => setTab(t)}
                    className={`px-4 pb-3 text-xs tracking-widest uppercase font-body transition-all border-b-2 -mb-px ${
                      tab === t
                        ? 'border-dark text-dark'
                        : 'border-transparent text-gray-400 hover:text-dark'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
              <div className="text-sm font-body text-gray-600 leading-relaxed">
                {tab === 'description' && <p>{product.description}</p>}
                {tab === 'details' && (
                  <ul className="space-y-2">
                    <li><span className="text-dark">Category:</span> {product.category}</li>
                    {product.subcategory && <li><span className="text-dark">Type:</span> {product.subcategory}</li>}
                    <li><span className="text-dark">Available sizes:</span> {product.sizes?.join(', ')}</li>
                    <li><span className="text-dark">Colors:</span> {product.colors?.join(', ')}</li>
                    <li><span className="text-dark">Stock:</span> {product.stock} units available</li>
                    {product.tags?.length > 0 && (
                      <li><span className="text-dark">Tags:</span> {product.tags.join(', ')}</li>
                    )}
                  </ul>
                )}
                {tab === 'care' && (
                  <ul className="space-y-2">
                    {[
                      'Machine wash cold with similar colors',
                      'Do not bleach or tumble dry high heat',
                      'Lay flat to dry or tumble dry low',
                      'Cool iron if needed, avoid direct steam on embellishments',
                      'Dry clean optional for best results',
                    ].map(tip => (
                      <li key={tip} className="flex gap-2">
                        <span className="text-brand-400 flex-shrink-0">·</span>
                        {tip}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Related products */}
        {related.length > 0 && (
          <section className="mt-20 pt-12 border-t border-gray-100">
            <div className="flex items-end justify-between mb-8">
              <h2 className="text-3xl font-sans font-light">You May Also Like</h2>
              <Link
                to={`/products?category=${product.category}`}
                className="text-xs tracking-widest uppercase font-body text-gray-400 hover:text-dark transition-colors hidden sm:block"
              >
                View All →
              </Link>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {related.map(p => <ProductCard key={p._id} product={p} />)}
            </div>
          </section>
        )}
      </div>

      {/* Lightbox */}
      {imgZoomed && (
        <div
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={() => setImgZoomed(false)}
        >
          <button
            className="absolute top-4 right-4 text-white/70 hover:text-white"
            onClick={() => setImgZoomed(false)}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M18 6L6 18M6 6l12 12"/>
            </svg>
          </button>
          <img
            src={product.images?.[selectedImage]}
            alt={product.name}
            className="max-h-[90vh] max-w-[90vw] object-contain"
            onClick={e => e.stopPropagation()}
          />
          {product.images?.length > 1 && (
            <div className="absolute bottom-6 flex gap-2">
              {product.images.map((_, i) => (
                <button
                  key={i}
                  onClick={(e) => { e.stopPropagation(); setSelectedImage(i); }}
                  className={`w-2 h-2 rounded-full transition-all ${i === selectedImage ? 'bg-white' : 'bg-white/40'}`}
                />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default ProductDetailPage;

import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { ShoppingBag, User, Search, Menu, X, LogOut, LayoutDashboard, Heart } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { useCartDrawer } from '../../context/CartDrawerContext';
import { useWishlist } from '../../context/WishlistContext';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  const { user, logout, isAdmin } = useAuth();
  const { itemCount } = useCart();
  const { openDrawer } = useCartDrawer();
  const { count: wishlistCount } = useWishlist();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setUserMenuOpen(false);
    setSearchOpen(false);
  }, [location.pathname]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchOpen(false);
      setSearchQuery('');
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
    setUserMenuOpen(false);
  };

  const navLinks = [
    { label: 'Women', to: '/products?category=women' },
    { label: 'Men', to: '/products?category=men' },
    { label: 'Kids', to: '/products?category=kids' },
    { label: 'Sale', to: '/products?sort=price_asc' },
  ];

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white shadow-sm' : 'bg-white/95 backdrop-blur-sm'
      }`}>
        {/* Announcement bar */}
        <div className="bg-dark text-white text-center py-2 text-xs tracking-widest uppercase hidden sm:block">
          Free shipping on orders over $150 · Use code WELCOME10 for 10% off
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16">

            {/* Mobile menu btn */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 -ml-2"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>

            {/* Logo */}
            <Link
              to="/"
              className="text-2xl font-sans font-light tracking-[0.2em] text-dark absolute left-1/2 -translate-x-1/2 lg:static lg:translate-x-0"
            >
              MAISON
            </Link>

            {/* Desktop nav links */}
            <div className="hidden lg:flex items-center gap-10">
              {navLinks.map(link => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="text-xs tracking-widest uppercase font-medium text-dark hover:text-brand-500 transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Right icons */}
            <div className="flex items-center gap-3 sm:gap-4">

              {/* Search */}
              <button
                onClick={() => setSearchOpen(!searchOpen)}
                className="p-1 hover:text-brand-500 transition-colors"
                aria-label="Search"
              >
                <Search size={18} />
              </button>

              {/* Wishlist */}
              <Link
                to="/wishlist"
                className="relative p-1 hover:text-brand-500 transition-colors hidden sm:block"
                aria-label="Wishlist"
              >
                <Heart size={18} />
                {wishlistCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-brand-400 text-white text-xs w-4 h-4 rounded-full flex items-center justify-center leading-none">
                    {wishlistCount > 9 ? '9+' : wishlistCount}
                  </span>
                )}
              </Link>

              {/* User menu */}
              <div className="relative">
                <button
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className="p-1 hover:text-brand-500 transition-colors"
                  aria-label="Account"
                >
                  <User size={18} />
                </button>

                {userMenuOpen && (
                  <div className="absolute right-0 top-9 w-52 bg-white shadow-lg border border-gray-100 z-50">
                    {user ? (
                      <>
                        <div className="px-4 py-3 border-b border-gray-100">
                          <p className="text-xs tracking-wider uppercase text-gray-400">Signed in as</p>
                          <p className="text-sm font-medium truncate mt-0.5">{user.name}</p>
                        </div>
                        {isAdmin && (
                          <Link
                            to="/admin"
                            onClick={() => setUserMenuOpen(false)}
                            className="flex items-center gap-2 px-4 py-3 text-xs tracking-wider uppercase hover:bg-gray-50 transition-colors"
                          >
                            <LayoutDashboard size={14} /> Admin Panel
                          </Link>
                        )}
                        <Link
                          to="/orders"
                          onClick={() => setUserMenuOpen(false)}
                          className="block px-4 py-3 text-xs tracking-wider uppercase hover:bg-gray-50 transition-colors"
                        >
                          My Orders
                        </Link>
                        <Link
                          to="/wishlist"
                          onClick={() => setUserMenuOpen(false)}
                          className="flex items-center justify-between px-4 py-3 text-xs tracking-wider uppercase hover:bg-gray-50 transition-colors"
                        >
                          Wishlist
                          {wishlistCount > 0 && (
                            <span className="bg-brand-100 text-brand-700 text-xs px-1.5 py-0.5">{wishlistCount}</span>
                          )}
                        </Link>
                        <Link
                          to="/profile"
                          onClick={() => setUserMenuOpen(false)}
                          className="block px-4 py-3 text-xs tracking-wider uppercase hover:bg-gray-50 transition-colors"
                        >
                          Profile
                        </Link>
                        <button
                          onClick={handleLogout}
                          className="flex items-center gap-2 w-full px-4 py-3 text-xs tracking-wider uppercase hover:bg-gray-50 transition-colors text-left border-t border-gray-100 text-gray-500"
                        >
                          <LogOut size={14} /> Sign Out
                        </button>
                      </>
                    ) : (
                      <>
                        <Link
                          to="/login"
                          onClick={() => setUserMenuOpen(false)}
                          className="block px-4 py-3 text-xs tracking-wider uppercase hover:bg-gray-50 transition-colors"
                        >
                          Sign In
                        </Link>
                        <Link
                          to="/register"
                          onClick={() => setUserMenuOpen(false)}
                          className="block px-4 py-3 text-xs tracking-wider uppercase hover:bg-gray-50 transition-colors"
                        >
                          Create Account
                        </Link>
                      </>
                    )}
                  </div>
                )}
              </div>

              {/* Cart bag → opens drawer */}
              <button
                onClick={openDrawer}
                className="relative p-1 hover:text-brand-500 transition-colors"
                aria-label="Open cart"
              >
                <ShoppingBag size={18} />
                {itemCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-dark text-white text-xs w-4 h-4 rounded-full flex items-center justify-center leading-none">
                    {itemCount > 9 ? '9+' : itemCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Search bar dropdown */}
        {searchOpen && (
          <div className="border-t border-gray-100 bg-white px-4 py-4">
            <form onSubmit={handleSearch} className="max-w-2xl mx-auto flex gap-2">
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search products, styles..."
                className="flex-1 border border-gray-200 px-4 py-3 text-sm focus:outline-none focus:border-dark transition-colors bg-white"
                autoFocus
              />
              <button
                type="submit"
                className="bg-dark text-white px-6 py-3 text-xs tracking-widest uppercase hover:bg-gray-800 transition-colors"
              >
                Search
              </button>
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="p-3 border border-gray-200 hover:bg-gray-50 transition-colors"
              >
                <X size={16} />
              </button>
            </form>
          </div>
        )}

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-gray-100 bg-white max-h-[80vh] overflow-y-auto">
            {navLinks.map(link => (
              <Link
                key={link.to}
                to={link.to}
                className="block px-6 py-4 text-xs tracking-widest uppercase border-b border-gray-50 hover:bg-gray-50 transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/wishlist"
              className="flex items-center justify-between px-6 py-4 text-xs tracking-widest uppercase border-b border-gray-50 hover:bg-gray-50 transition-colors"
            >
              Wishlist
              {wishlistCount > 0 && (
                <span className="bg-brand-100 text-brand-700 text-xs px-2 py-0.5">{wishlistCount}</span>
              )}
            </Link>
            {user ? (
              <>
                <Link to="/orders" className="block px-6 py-4 text-xs tracking-widest uppercase border-b border-gray-50 hover:bg-gray-50 transition-colors">My Orders</Link>
                <Link to="/profile" className="block px-6 py-4 text-xs tracking-widest uppercase border-b border-gray-50 hover:bg-gray-50 transition-colors">Profile</Link>
                {isAdmin && (
                  <Link to="/admin" className="block px-6 py-4 text-xs tracking-widest uppercase border-b border-gray-50 hover:bg-gray-50 transition-colors">Admin Panel</Link>
                )}
                <button
                  onClick={handleLogout}
                  className="block w-full text-left px-6 py-4 text-xs tracking-widest uppercase text-gray-500 hover:bg-gray-50 transition-colors"
                >
                  Sign Out
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="block px-6 py-4 text-xs tracking-widest uppercase border-b border-gray-50 hover:bg-gray-50 transition-colors">Sign In</Link>
                <Link to="/register" className="block px-6 py-4 text-xs tracking-widest uppercase hover:bg-gray-50 transition-colors">Create Account</Link>
              </>
            )}
          </div>
        )}
      </nav>

      {/* Fixed nav spacer */}
      <div className="h-20 sm:h-24" />

      {/* Click-away overlay */}
      {(userMenuOpen || mobileOpen) && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => { setUserMenuOpen(false); setMobileOpen(false); }}
        />
      )}
    </>
  );
};

export default Navbar;

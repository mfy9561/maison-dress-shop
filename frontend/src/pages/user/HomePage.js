import React, { useEffect, useState, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { getFeaturedProducts } from '../../services/api';
import ProductCard from '../../components/common/ProductCard';
import { ProductSkeleton } from '../../components/common/LoadingSpinner';

const HERO_SLIDES = [
  {
    image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1800&q=85',
    tag: 'New Season · SS25',
    heading: ['The Art of', 'Dressing Well'],
    sub: 'Discover our curated collection of contemporary fashion—timeless pieces for every occasion.',
    cta: 'Shop Collection',
    ctaLink: '/products',
  },
  {
    image: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=1800&q=85',
    tag: 'Essentials Edit',
    heading: ['Effortless', 'Every Day'],
    sub: 'Premium basics and wardrobe staples crafted from the finest materials.',
    cta: 'Shop Women',
    ctaLink: '/products?category=women',
  },
  {
    image: 'https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?w=1800&q=85',
    tag: 'Men\'s Collection',
    heading: ['Modern', 'Menswear'],
    sub: 'Sharp tailoring and relaxed essentials for the contemporary man.',
    cta: 'Shop Men',
    ctaLink: '/products?category=men',
  },
];

const CATEGORIES = [
  {
    name: 'Women',
    sub: 'New Collection',
    image: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=700&q=80',
    link: '/products?category=women',
  },
  {
    name: 'Men',
    sub: 'Essentials',
    image: 'https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?w=700&q=80',
    link: '/products?category=men',
  },
  {
    name: 'Kids',
    sub: 'New Arrivals',
    image: 'https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?w=700&q=80',
    link: '/products?category=kids',
  },
];

const EDITORIAL = [
  {
    image: 'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=900&q=80',
    label: 'The Work Edit',
    sub: 'Power dressing, refined',
    link: '/products?category=women',
  },
  {
    image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=900&q=80',
    label: 'Modern Menswear',
    sub: 'Sharp cuts, timeless style',
    link: '/products?category=men',
  },
];

const TESTIMONIALS = [
  {
    name: 'Sophie L.',
    location: 'New York, NY',
    text: 'The quality is exceptional. The silk wrap dress is exactly as described—incredibly luxurious and the fit is perfect. Worth every penny.',
    rating: 5,
    avatar: 'SL',
  },
  {
    name: 'Marcus W.',
    location: 'London, UK',
    text: 'Finally found a brand that combines genuine style with real quality. The cashmere sweater has become my most-worn item this winter.',
    rating: 5,
    avatar: 'MW',
  },
  {
    name: 'Emma K.',
    location: 'Paris, FR',
    text: 'Beautiful pieces that actually last. The customer service was also outstanding when I needed help sizing up.',
    rating: 5,
    avatar: 'EK',
  },
];

const HomePage = () => {
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);
  const [heroSlide, setHeroSlide] = useState(0);
  
  const intervalRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    getFeaturedProducts()
      .then(res => setFeatured(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setHeroSlide(s => (s + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(intervalRef.current);
  }, []);

  const goToSlide = (i) => {
    clearInterval(intervalRef.current);
    setHeroSlide(i);
    intervalRef.current = setInterval(() => {
      setHeroSlide(s => (s + 1) % HERO_SLIDES.length);
    }, 6000);
  };

  const slide = HERO_SLIDES[heroSlide];

  return (
    <div className="animate-fade-in">

      {/* ── Hero Carousel ── */}
      <section className="relative h-[92vh] min-h-[560px] overflow-hidden bg-gray-900">
        {HERO_SLIDES.map((s, i) => (
          <div
            key={i}
            className={`absolute inset-0 transition-opacity duration-1000 ${i === heroSlide ? 'opacity-100' : 'opacity-0'}`}
          >
            <img
              src={s.image}
              alt={s.heading.join(' ')}
              className="w-full h-full object-cover object-top"
              
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-black/20 to-transparent" />
          </div>
        ))}

        {/* Hero content */}
        <div className="absolute inset-0 flex items-center">
          <div className="max-w-7xl mx-auto px-6 w-full">
            <div
              key={heroSlide}
              className="max-w-xl animate-slide-up"
            >
              <p className="text-white/70 text-xs tracking-widest uppercase mb-5 font-body">{slide.tag}</p>
              <h1 className="text-white leading-none mb-6" style={{ fontSize: 'clamp(3rem, 8vw, 6rem)', fontFamily: "'Cormorant Garamond', Georgia, serif", fontWeight: 300 }}>
                {slide.heading[0]}<br />
                <em>{slide.heading[1]}</em>
              </h1>
              <p className="text-white/75 font-body text-base mb-10 leading-relaxed max-w-md">
                {slide.sub}
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => navigate(slide.ctaLink)}
                  className="border border-white text-white px-8 py-4 text-xs tracking-widest uppercase font-body hover:bg-white hover:text-dark transition-all duration-300 w-max"
                >
                  {slide.cta}
                </button>
                <button
                  onClick={() => navigate('/products?category=women')}
                  className="text-white text-xs tracking-widest uppercase font-body flex items-center gap-2 group"
                >
                  Explore All <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Slide dots */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2 z-10">
          {HERO_SLIDES.map((_, i) => (
            <button
              key={i}
              onClick={() => goToSlide(i)}
              className={`h-px transition-all duration-500 ${i === heroSlide ? 'w-10 bg-white' : 'w-4 bg-white/40 hover:bg-white/70'}`}
              aria-label={`Slide ${i + 1}`}
            />
          ))}
        </div>

        {/* Scroll hint */}
        <div className="absolute bottom-8 right-8 flex flex-col items-center gap-1.5 text-white/50 hidden md:flex">
          <span className="text-xs tracking-[0.2em] uppercase font-body" style={{ writingMode: 'vertical-rl' }}>Scroll</span>
          <ChevronDown size={14} className="animate-bounce" />
        </div>
      </section>

      {/* ── Categories ── */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <p className="text-xs tracking-widest uppercase text-gray-400 font-body mb-3">Explore</p>
          <h2 className="text-4xl md:text-5xl font-sans font-light">Shop By Category</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {CATEGORIES.map(cat => (
            <Link
              key={cat.name}
              to={cat.link}
              className="group relative overflow-hidden bg-gray-100 aspect-[3/4]"
            >
              <img
                src={cat.image}
                alt={cat.name}
                className="w-full h-full object-cover img-zoom"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-7">
                <p className="text-white/65 text-xs tracking-widest uppercase font-body mb-1">{cat.sub}</p>
                <h3 className="text-white text-3xl font-sans font-light">{cat.name}</h3>
                <div className="flex items-center gap-2 mt-3 text-white/90 text-xs tracking-widest uppercase font-body translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                  Shop Now <ArrowRight size={12} />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ── Featured Products ── */}
      <section className="max-w-7xl mx-auto px-6 pb-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
          <div>
            <p className="text-xs tracking-widest uppercase text-gray-400 font-body mb-2">Handpicked</p>
            <h2 className="text-4xl md:text-5xl font-sans font-light">Featured Pieces</h2>
          </div>
          <Link
            to="/products?featured=true"
            className="flex items-center gap-2 text-xs tracking-widest uppercase font-body group text-gray-500 hover:text-dark transition-colors"
          >
            View All <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {[...Array(8)].map((_, i) => <ProductSkeleton key={i} />)}
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {featured.slice(0, 8).map(product => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}

        <div className="text-center mt-14">
          <Link
            to="/products"
            className="inline-block border border-dark text-dark px-14 py-4 text-xs tracking-widest uppercase font-body hover:bg-dark hover:text-white transition-all duration-300"
          >
            Explore Full Collection
          </Link>
        </div>
      </section>

      {/* ── Editorial ── */}
      <section className="max-w-7xl mx-auto px-6 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {EDITORIAL.map(item => (
            <Link
              key={item.label}
              to={item.link}
              className="group relative overflow-hidden aspect-[4/3] bg-gray-100"
            >
              <img
                src={item.image}
                alt={item.label}
                className="w-full h-full object-cover img-zoom"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-black/35 group-hover:bg-black/45 transition-colors duration-300" />
              <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center px-8">
                <p className="text-white/65 text-xs tracking-widest uppercase font-body mb-2">{item.sub}</p>
                <h3 className="text-4xl md:text-5xl font-sans font-light mb-5">{item.label}</h3>
                <div className="flex items-center gap-2 text-xs tracking-widest uppercase font-body border-b border-white/50 pb-1 group-hover:gap-4 transition-all">
                  Explore <ArrowRight size={11} />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ── Brand Values ── */}
      <section className="bg-brand-50 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { icon: '🌿', title: 'Sustainably Made', desc: 'Ethically sourced materials' },
              { icon: '✂️', title: 'Expert Craft', desc: 'Attention to every detail' },
              { icon: '🚚', title: 'Free Shipping', desc: 'On orders over $150' },
              { icon: '↩️', title: 'Easy Returns', desc: '30-day free returns' },
            ].map(item => (
              <div key={item.title} className="space-y-3">
                <div className="text-3xl sm:text-4xl">{item.icon}</div>
                <h4 className="font-sans text-lg sm:text-xl">{item.title}</h4>
                <p className="text-gray-500 text-xs font-body tracking-wide">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <p className="text-xs tracking-widest uppercase text-gray-400 font-body mb-3">Reviews</p>
          <h2 className="text-4xl md:text-5xl font-sans font-light">What Our Clients Say</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map(t => (
            <div key={t.name} className="bg-white border border-gray-100 p-8 hover:border-brand-200 transition-colors">
              {/* Stars */}
              <div className="flex gap-1 mb-5">
                {[...Array(t.rating)].map((_, i) => (
                  <span key={i} className="text-brand-400">★</span>
                ))}
              </div>
              <p className="text-gray-600 font-body text-sm leading-relaxed mb-6 italic">
                "{t.text}"
              </p>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-dark text-white flex items-center justify-center text-xs font-sans flex-shrink-0">
                  {t.avatar}
                </div>
                <div>
                  <p className="text-xs tracking-widest uppercase font-body font-medium">{t.name}</p>
                  <p className="text-xs text-gray-400 font-body">{t.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Newsletter Banner ── */}
      <section className="bg-dark py-20">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <p className="text-white/50 text-xs tracking-widest uppercase font-body mb-4">Stay in the Loop</p>
          <h2 className="text-4xl md:text-5xl font-sans font-light text-white mb-4">
            Join the MAISON Circle
          </h2>
          <p className="text-white/60 font-body text-sm mb-8">
            Be first to discover new arrivals, exclusive offers, and style inspiration.
          </p>
          <div className="flex flex-col sm:flex-row gap-2 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Your email address"
              className="flex-1 bg-white/10 border border-white/20 text-white placeholder-white/40 px-4 py-3.5 text-sm font-body focus:outline-none focus:border-white/50 transition-colors"
            />
            <button className="bg-white text-dark px-8 py-3.5 text-xs tracking-widest uppercase font-body hover:bg-brand-100 transition-colors whitespace-nowrap">
              Subscribe
            </button>
          </div>
          <p className="text-white/30 text-xs font-body mt-4">No spam. Unsubscribe anytime.</p>
        </div>
      </section>
    </div>
  );
};

export default HomePage;

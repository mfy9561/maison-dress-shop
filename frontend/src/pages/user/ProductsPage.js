import React, { useState, useEffect, useCallback } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { SlidersHorizontal, X, ChevronDown } from 'lucide-react';
import { getProducts } from '../../services/api';
import ProductCard from '../../components/common/ProductCard';
import { ProductSkeleton } from '../../components/common/LoadingSpinner';

const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL', '2-3Y', '4-5Y', '6-7Y', '8-9Y'];
const SORT_OPTIONS = [
  { value: '', label: 'Recommended' },
  { value: 'newest', label: 'Newest First' },
  { value: 'price_asc', label: 'Price: Low to High' },
  { value: 'price_desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Best Rated' },
];

const ProductsPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const params = new URLSearchParams(location.search);

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [filtersOpen, setFiltersOpen] = useState(false);

  // Filter states
  const [category, setCategory] = useState(params.get('category') || '');
  const [selectedSizes, setSelectedSizes] = useState([]);
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [sort, setSort] = useState(params.get('sort') || '');
  const [search, setSearch] = useState(params.get('search') || '');
  const [featured, setFeatured] = useState(params.get('featured') || '');

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    try {
      const res = await getProducts({
        category, sort, search, featured,
        minPrice, maxPrice,
        size: selectedSizes.length === 1 ? selectedSizes[0] : undefined,
        page, limit: 12,
      });
      setProducts(res.data.products);
      setTotal(res.data.total);
      setPages(res.data.pages);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [category, sort, search, featured, minPrice, maxPrice, selectedSizes, page]);

  useEffect(() => { fetchProducts(); }, [fetchProducts]);

  useEffect(() => {
    setCategory(params.get('category') || '');
    setSort(params.get('sort') || '');
    setSearch(params.get('search') || '');
    setFeatured(params.get('featured') || '');
    setPage(1);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.search]);

  const toggleSize = (size) => {
    setSelectedSizes(prev =>
      prev.includes(size) ? prev.filter(s => s !== size) : [...prev, size]
    );
    setPage(1);
  };

  const clearFilters = () => {
    setCategory(''); setSelectedSizes([]); setMinPrice('');
    setMaxPrice(''); setSort(''); setSearch(''); setFeatured('');
    setPage(1);
    navigate('/products');
  };

  const activeFilterCount = [category, ...selectedSizes, minPrice, maxPrice, featured].filter(Boolean).length;

  const categoryLabel = category
    ? category.charAt(0).toUpperCase() + category.slice(1)
    : search ? `"${search}"` : 'All Products';

  const FilterSidebar = () => (
    <div className="space-y-8">
      {/* Category */}
      <div>
        <h3 className="text-xs tracking-widest uppercase font-body font-medium mb-4">Category</h3>
        <div className="space-y-2">
          {[{ val: '', label: 'All' }, { val: 'women', label: 'Women' }, { val: 'men', label: 'Men' }, { val: 'kids', label: 'Kids' }].map(c => (
            <button
              key={c.val}
              onClick={() => { setCategory(c.val); setPage(1); }}
              className={`block w-full text-left text-sm font-body py-1.5 transition-colors ${category === c.val ? 'text-dark font-medium' : 'text-gray-500 hover:text-dark'}`}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      {/* Size */}
      <div>
        <h3 className="text-xs tracking-widest uppercase font-body font-medium mb-4">Size</h3>
        <div className="flex flex-wrap gap-2">
          {SIZES.map(size => (
            <button
              key={size}
              onClick={() => toggleSize(size)}
              className={`px-3 py-1.5 text-xs font-body border transition-all ${
                selectedSizes.includes(size)
                  ? 'border-dark bg-dark text-white'
                  : 'border-gray-200 hover:border-dark text-gray-600'
              }`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      {/* Price */}
      <div>
        <h3 className="text-xs tracking-widest uppercase font-body font-medium mb-4">Price Range</h3>
        <div className="flex gap-2 items-center">
          <input
            type="number"
            placeholder="Min"
            value={minPrice}
            onChange={e => { setMinPrice(e.target.value); setPage(1); }}
            className="w-full border border-gray-200 px-3 py-2 text-sm font-body focus:outline-none focus:border-dark"
          />
          <span className="text-gray-400">–</span>
          <input
            type="number"
            placeholder="Max"
            value={maxPrice}
            onChange={e => { setMaxPrice(e.target.value); setPage(1); }}
            className="w-full border border-gray-200 px-3 py-2 text-sm font-body focus:outline-none focus:border-dark"
          />
        </div>
      </div>

      {activeFilterCount > 0 && (
        <button
          onClick={clearFilters}
          className="text-xs tracking-widest uppercase font-body text-gray-500 hover:text-dark flex items-center gap-1 transition-colors"
        >
          <X size={12} /> Clear All Filters
        </button>
      )}
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 animate-fade-in">
      {/* Header */}
      <div className="flex items-end justify-between mb-8">
        <div>
          <h1 className="text-4xl md:text-5xl font-sans font-light">{categoryLabel}</h1>
          {!loading && <p className="text-gray-400 text-sm font-body mt-2">{total} products</p>}
        </div>

        <div className="flex items-center gap-4">
          {/* Sort */}
          <div className="relative hidden md:block">
            <select
              value={sort}
              onChange={e => { setSort(e.target.value); setPage(1); }}
              className="appearance-none border border-gray-200 pl-4 pr-8 py-2.5 text-xs font-body tracking-wider uppercase focus:outline-none focus:border-dark bg-white cursor-pointer"
            >
              {SORT_OPTIONS.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
            </select>
            <ChevronDown size={12} className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400" />
          </div>

          {/* Mobile filter button */}
          <button
            onClick={() => setFiltersOpen(true)}
            className="md:hidden flex items-center gap-2 border border-gray-200 px-4 py-2.5 text-xs font-body tracking-widest uppercase"
          >
            <SlidersHorizontal size={14} />
            Filters {activeFilterCount > 0 && `(${activeFilterCount})`}
          </button>
        </div>
      </div>

      <div className="flex gap-10">
        {/* Desktop sidebar */}
        <aside className="hidden md:block w-56 flex-shrink-0">
          <FilterSidebar />
        </aside>

        {/* Product grid */}
        <div className="flex-1">
          {loading ? (
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(9)].map((_, i) => <ProductSkeleton key={i} />)}
            </div>
          ) : products.length === 0 ? (
            <div className="text-center py-24">
              <p className="text-2xl font-sans text-gray-300 mb-4">No products found</p>
              <button onClick={clearFilters} className="text-xs tracking-widest uppercase font-body underline">Clear filters</button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-6">
                {products.map(product => <ProductCard key={product._id} product={product} />)}
              </div>

              {/* Pagination */}
              {pages > 1 && (
                <div className="flex justify-center gap-2 mt-16">
                  {[...Array(pages)].map((_, i) => (
                    <button
                      key={i}
                      onClick={() => { setPage(i + 1); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                      className={`w-10 h-10 text-sm font-body border transition-all ${
                        page === i + 1 ? 'bg-dark text-white border-dark' : 'border-gray-200 hover:border-dark'
                      }`}
                    >
                      {i + 1}
                    </button>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* Mobile filter drawer */}
      {filtersOpen && (
        <>
          <div className="fixed inset-0 bg-black/40 z-50" onClick={() => setFiltersOpen(false)} />
          <div className="fixed bottom-0 left-0 right-0 bg-white z-50 p-6 max-h-[80vh] overflow-y-auto rounded-t-2xl animate-slide-up">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-sm tracking-widest uppercase font-body font-medium">Filters</h2>
              <button onClick={() => setFiltersOpen(false)}><X size={18} /></button>
            </div>
            <FilterSidebar />
            <button
              onClick={() => setFiltersOpen(false)}
              className="w-full bg-dark text-white py-4 text-xs tracking-widest uppercase font-body mt-8"
            >
              Show {total} Results
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default ProductsPage;

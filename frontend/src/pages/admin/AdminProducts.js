import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Edit, Trash2, Search } from 'lucide-react';
import { getProducts, deleteProduct } from '../../services/api';
import { LoadingSpinner } from '../../components/common/LoadingSpinner';
import toast from 'react-hot-toast';

const AdminProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [deleting, setDeleting] = useState(null);

  const fetchProducts = () => {
    setLoading(true);
    getProducts({ limit: 100 })
      .then(res => setProducts(res.data.products))
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchProducts(); }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this product?')) return;
    setDeleting(id);
    try {
      await deleteProduct(id);
      toast.success('Product deleted');
      setProducts(prev => prev.filter(p => p._id !== id));
    } catch (err) {
      toast.error('Failed to delete product');
    } finally {
      setDeleting(null);
    }
  };

  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="animate-fade-in">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-sans font-light">Products</h1>
          <p className="text-gray-400 text-sm font-body mt-1">{products.length} products in catalog</p>
        </div>
        <Link to="/admin/products/new" className="bg-dark text-white px-6 py-3 text-xs tracking-widest uppercase font-body hover:bg-gray-800 transition-colors flex items-center gap-2">
          <Plus size={14} /> Add Product
        </Link>
      </div>

      {/* Search */}
      <div className="relative mb-6 max-w-sm">
        <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="w-full border border-gray-200 pl-10 pr-4 py-3 text-sm font-body focus:outline-none focus:border-dark transition-colors bg-white"
        />
      </div>

      {loading ? <LoadingSpinner text="Loading products..." /> : (
        <div className="bg-white border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-100">
                  {['Product', 'Category', 'Price', 'Stock', 'Sizes', 'Featured', 'Actions'].map(h => (
                    <th key={h} className="text-left px-4 py-4 text-xs tracking-widest uppercase font-body font-medium text-gray-400">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filtered.map(product => (
                  <tr key={product._id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-14 overflow-hidden bg-gray-100 flex-shrink-0">
                          <img
                            src={product.images?.[0]}
                            alt={product.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div>
                          <p className="text-sm font-medium max-w-[200px] truncate">{product.name}</p>
                          <p className="text-xs text-gray-400 font-body">{product._id.slice(-8)}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <span className="text-xs tracking-wider uppercase font-body bg-gray-100 px-2 py-1">
                        {product.category}
                      </span>
                    </td>
                    <td className="px-4 py-4">
                      <p className="text-sm font-body font-medium">${product.price}</p>
                      {product.originalPrice && <p className="text-xs text-gray-400 line-through font-body">${product.originalPrice}</p>}
                    </td>
                    <td className="px-4 py-4 text-sm font-body">{product.stock}</td>
                    <td className="px-4 py-4">
                      <p className="text-xs text-gray-500 font-body max-w-[120px] truncate">{product.sizes?.join(', ')}</p>
                    </td>
                    <td className="px-4 py-4">
                      <div className={`w-3 h-3 rounded-full ${product.featured ? 'bg-green-400' : 'bg-gray-200'}`} />
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex gap-2">
                        <Link
                          to={`/admin/products/${product._id}/edit`}
                          className="p-2 border border-gray-200 hover:border-dark transition-colors"
                        >
                          <Edit size={14} />
                        </Link>
                        <button
                          onClick={() => handleDelete(product._id)}
                          disabled={deleting === product._id}
                          className="p-2 border border-gray-200 hover:border-red-400 hover:text-red-500 transition-colors disabled:opacity-50"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filtered.length === 0 && (
              <div className="text-center py-16 text-gray-400 font-body text-sm">No products found</div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminProducts;

import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Plus, X } from 'lucide-react';
import { createProduct, updateProduct, getProduct } from '../../services/api';
import { LoadingSpinner } from '../../components/common/LoadingSpinner';
import toast from 'react-hot-toast';

const ALL_SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL', '2-3Y', '4-5Y', '6-7Y', '8-9Y', '10-11Y', '12-13Y'];

const AdminProductForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditing = Boolean(id);

  const [loading, setLoading] = useState(isEditing);
  const [saving, setSaving] = useState(false);
  const [imageInput, setImageInput] = useState('');

  const [form, setForm] = useState({
    name: '', description: '', price: '', originalPrice: '',
    category: 'women', subcategory: '', sizes: [], colors: [],
    images: [], stock: 100, featured: false, rating: 4.5, reviewCount: 0, tags: [],
  });
  const [colorInput, setColorInput] = useState('');
  const [tagInput, setTagInput] = useState('');

  useEffect(() => {
    if (isEditing) {
      getProduct(id)
        .then(res => {
          const p = res.data;
          setForm({
            name: p.name, description: p.description, price: p.price,
            originalPrice: p.originalPrice || '', category: p.category,
            subcategory: p.subcategory || '', sizes: p.sizes || [],
            colors: p.colors || [], images: p.images || [],
            stock: p.stock, featured: p.featured,
            rating: p.rating, reviewCount: p.reviewCount, tags: p.tags || [],
          });
        })
        .catch(() => toast.error('Failed to load product'))
        .finally(() => setLoading(false));
    }
  }, [id, isEditing]);

  const handleChange = e => {
    const { name, value, type, checked } = e.target;
    setForm(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const toggleSize = size =>
    setForm(prev => ({
      ...prev,
      sizes: prev.sizes.includes(size) ? prev.sizes.filter(s => s !== size) : [...prev.sizes, size],
    }));

  const addImage = () => {
    if (imageInput.trim()) {
      setForm(prev => ({ ...prev, images: [...prev.images, imageInput.trim()] }));
      setImageInput('');
    }
  };
  const removeImage = idx => setForm(prev => ({ ...prev, images: prev.images.filter((_, i) => i !== idx) }));

  const addColor = () => {
    if (colorInput.trim()) { setForm(prev => ({ ...prev, colors: [...prev.colors, colorInput.trim()] })); setColorInput(''); }
  };
  const removeColor = c => setForm(prev => ({ ...prev, colors: prev.colors.filter(x => x !== c) }));

  const addTag = () => {
    if (tagInput.trim()) { setForm(prev => ({ ...prev, tags: [...prev.tags, tagInput.trim()] })); setTagInput(''); }
  };
  const removeTag = t => setForm(prev => ({ ...prev, tags: prev.tags.filter(x => x !== t) }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.description || !form.price) { toast.error('Please fill required fields'); return; }
    if (form.images.length === 0) { toast.error('Add at least one product image'); return; }
    setSaving(true);
    try {
      const data = { ...form, price: Number(form.price), originalPrice: form.originalPrice ? Number(form.originalPrice) : undefined, stock: Number(form.stock) };
      if (isEditing) { await updateProduct(id, data); toast.success('Product updated!'); }
      else { await createProduct(data); toast.success('Product created!'); }
      navigate('/admin/products');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Save failed');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <LoadingSpinner text="Loading..." />;

  const inputClass = "w-full border border-gray-200 px-4 py-3 text-sm font-body focus:outline-none focus:border-dark transition-colors bg-white";
  const labelClass = "block text-xs tracking-widest uppercase font-body text-gray-500 mb-2";

  return (
    <div className="max-w-4xl animate-fade-in">
      <div className="flex items-center gap-4 mb-8">
        <button onClick={() => navigate('/admin/products')} className="p-2 border border-gray-200 hover:border-dark transition-colors">
          <ArrowLeft size={16} />
        </button>
        <div>
          <h1 className="text-3xl font-sans font-light">{isEditing ? 'Edit Product' : 'Add Product'}</h1>
          <p className="text-gray-400 text-sm font-body">Fill in all product details below</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Basic info */}
        <div className="bg-white border border-gray-100 p-6">
          <h2 className="text-sm tracking-widest uppercase font-body font-medium mb-6">Basic Information</h2>
          <div className="space-y-4">
            <div>
              <label className={labelClass}>Product Name *</label>
              <input name="name" value={form.name} onChange={handleChange} required className={inputClass} placeholder="e.g. Silk Wrap Midi Dress" />
            </div>
            <div>
              <label className={labelClass}>Description *</label>
              <textarea name="description" value={form.description} onChange={handleChange} required rows={4} className={inputClass + ' resize-none'} placeholder="Detailed product description..." />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>Price ($) *</label>
                <input name="price" type="number" value={form.price} onChange={handleChange} required min="0" step="0.01" className={inputClass} placeholder="0.00" />
              </div>
              <div>
                <label className={labelClass}>Original Price ($)</label>
                <input name="originalPrice" type="number" value={form.originalPrice} onChange={handleChange} min="0" step="0.01" className={inputClass} placeholder="Leave blank if no discount" />
              </div>
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className={labelClass}>Category *</label>
                <select name="category" value={form.category} onChange={handleChange} className={inputClass}>
                  <option value="women">Women</option>
                  <option value="men">Men</option>
                  <option value="kids">Kids</option>
                </select>
              </div>
              <div>
                <label className={labelClass}>Subcategory</label>
                <input name="subcategory" value={form.subcategory} onChange={handleChange} className={inputClass} placeholder="e.g. dresses, shirts" />
              </div>
              <div>
                <label className={labelClass}>Stock</label>
                <input name="stock" type="number" value={form.stock} onChange={handleChange} min="0" className={inputClass} />
              </div>
            </div>
            <div className="flex items-center gap-3">
              <input type="checkbox" id="featured" name="featured" checked={form.featured} onChange={handleChange} className="w-4 h-4 accent-dark" />
              <label htmlFor="featured" className="text-sm font-body">Feature this product on homepage</label>
            </div>
          </div>
        </div>

        {/* Images */}
        <div className="bg-white border border-gray-100 p-6">
          <h2 className="text-sm tracking-widest uppercase font-body font-medium mb-6">Product Images *</h2>
          <div className="flex gap-2 mb-4">
            <input
              value={imageInput} onChange={e => setImageInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), addImage())}
              placeholder="Paste Unsplash or image URL..."
              className={inputClass + ' flex-1'}
            />
            <button type="button" onClick={addImage} className="bg-dark text-white px-4 py-3 hover:bg-gray-800 transition-colors">
              <Plus size={16} />
            </button>
          </div>
          {form.images.length > 0 && (
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
              {form.images.map((url, i) => (
                <div key={i} className="relative group aspect-[3/4] overflow-hidden bg-gray-100">
                  <img src={url} alt="" className="w-full h-full object-cover" />
                  <button
                    type="button" onClick={() => removeImage(i)}
                    className="absolute top-1.5 right-1.5 bg-white/90 p-1.5 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-50"
                  >
                    <X size={12} className="text-red-500" />
                  </button>
                  {i === 0 && <span className="absolute bottom-0 left-0 right-0 bg-dark/70 text-white text-xs text-center py-1 font-body">Primary</span>}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Sizes */}
        <div className="bg-white border border-gray-100 p-6">
          <h2 className="text-sm tracking-widest uppercase font-body font-medium mb-6">Available Sizes</h2>
          <div className="flex flex-wrap gap-2">
            {ALL_SIZES.map(size => (
              <button
                key={size} type="button" onClick={() => toggleSize(size)}
                className={`px-4 py-2 text-xs font-body border transition-all ${
                  form.sizes.includes(size) ? 'bg-dark text-white border-dark' : 'border-gray-200 hover:border-dark'
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>

        {/* Colors */}
        <div className="bg-white border border-gray-100 p-6">
          <h2 className="text-sm tracking-widest uppercase font-body font-medium mb-6">Colors</h2>
          <div className="flex gap-2 mb-4">
            <input value={colorInput} onChange={e => setColorInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), addColor())}
              placeholder="e.g. Black, Ivory, Forest Green" className={inputClass + ' flex-1'} />
            <button type="button" onClick={addColor} className="bg-dark text-white px-4 py-3 hover:bg-gray-800 transition-colors"><Plus size={16} /></button>
          </div>
          <div className="flex flex-wrap gap-2">
            {form.colors.map(c => (
              <span key={c} className="flex items-center gap-1.5 bg-gray-100 px-3 py-1.5 text-xs font-body">
                {c} <button type="button" onClick={() => removeColor(c)}><X size={10} /></button>
              </span>
            ))}
          </div>
        </div>

        {/* Tags */}
        <div className="bg-white border border-gray-100 p-6">
          <h2 className="text-sm tracking-widest uppercase font-body font-medium mb-6">Tags</h2>
          <div className="flex gap-2 mb-4">
            <input value={tagInput} onChange={e => setTagInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), addTag())}
              placeholder="e.g. summer, casual, luxury" className={inputClass + ' flex-1'} />
            <button type="button" onClick={addTag} className="bg-dark text-white px-4 py-3 hover:bg-gray-800 transition-colors"><Plus size={16} /></button>
          </div>
          <div className="flex flex-wrap gap-2">
            {form.tags.map(t => (
              <span key={t} className="flex items-center gap-1.5 bg-brand-100 text-brand-700 px-3 py-1.5 text-xs font-body">
                {t} <button type="button" onClick={() => removeTag(t)}><X size={10} /></button>
              </span>
            ))}
          </div>
        </div>

        {/* Submit */}
        <div className="flex gap-4">
          <button
            type="submit" disabled={saving}
            className="bg-dark text-white px-10 py-4 text-xs tracking-widest uppercase font-body hover:bg-gray-800 transition-colors disabled:opacity-50 flex items-center gap-2"
          >
            {saving ? <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Saving...</> : isEditing ? 'Update Product' : 'Create Product'}
          </button>
          <button type="button" onClick={() => navigate('/admin/products')}
            className="border border-gray-200 px-10 py-4 text-xs tracking-widest uppercase font-body hover:border-dark transition-colors"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default AdminProductForm;

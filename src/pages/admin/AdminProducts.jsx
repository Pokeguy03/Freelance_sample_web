import React, { useState, useMemo } from 'react';
import { Plus, Pencil, Trash2, Search, Upload, X, Minus } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { formatINR } from '../../utils/format';

const EMPTY_FORM = {
  name: '',
  sku: '',
  categoryId: '',
  price: '',
  originalPrice: '',
  stock: '10',
  shortDescription: '',
  description: '',
  imagePreview: '/images/cat-pooja-essentials.jpg',
  bestSeller: false,
  featured: false,
};

export function AdminProducts() {
  const {
    products,
    categories,
    addProduct,
    updateProduct,
    deleteProduct,
    getCategoryName,
  } = useStore();

  const [query, setQuery] = useState('');
  const [catFilter, setCatFilter] = useState('all');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [formError, setFormError] = useState('');

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchCat = catFilter === 'all' || p.categoryId === catFilter;
      const q = query.trim().toLowerCase();
      const matchQ =
        !q ||
        p.name.toLowerCase().includes(q) ||
        (p.sku || '').toLowerCase().includes(q);
      return matchCat && matchQ;
    });
  }, [products, query, catFilter]);

  const openAddModal = () => {
    setEditingId(null);
    setForm({ ...EMPTY_FORM, categoryId: categories[0]?.id || 'pooja-essentials' });
    setFormError('');
    setModalOpen(true);
  };

  const openEditModal = (prod) => {
    setEditingId(prod.id);
    setForm({
      name: prod.name,
      sku: prod.sku || '',
      categoryId: prod.categoryId,
      price: String(prod.price),
      originalPrice: String(prod.originalPrice || prod.price),
      stock: String(prod.stock),
      shortDescription: prod.shortDescription || '',
      description: prod.description || '',
      imagePreview: prod.images[0] || '/images/cat-pooja-essentials.jpg',
      bestSeller: Boolean(prod.bestSeller),
      featured: Boolean(prod.featured),
    });
    setFormError('');
    setModalOpen(true);
  };

  const handleImageFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setFormError('Please select a valid image file (PNG, JPG, or WebP).');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setForm((prev) => ({ ...prev, imagePreview: String(reader.result) }));
      setFormError('');
    };
    reader.readAsDataURL(file);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!form.name.trim()) {
      setFormError('Product name is required.');
      return;
    }
    const priceNum = Number(form.price);
    if (Number.isNaN(priceNum) || priceNum <= 0) {
      setFormError('Enter a valid selling price in INR.');
      return;
    }
    const payload = {
      name: form.name.trim(),
      sku: form.sku.trim(),
      categoryId: form.categoryId || categories[0]?.id,
      price: priceNum,
      originalPrice: Number(form.originalPrice) > priceNum ? Number(form.originalPrice) : priceNum,
      stock: Math.max(0, Number(form.stock) || 0),
      shortDescription: form.shortDescription.trim(),
      description: form.description.trim(),
      images: [form.imagePreview],
      bestSeller: form.bestSeller,
      featured: form.featured,
    };

    if (editingId) {
      const existing = products.find((p) => p.id === editingId);
      const mergedImages =
        existing && existing.images[0] === form.imagePreview
          ? existing.images
          : [form.imagePreview, ...(existing?.images?.slice(1) || [])];
      updateProduct(editingId, { ...payload, images: mergedImages });
    } else {
      addProduct(payload);
    }
    setModalOpen(false);
  };

  return (
    <>
      <section className="admin-panel">
        <div className="admin-panel-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
            <div style={{ position: 'relative', minWidth: 240 }}>
              <Search
                size={15}
                style={{ position: 'absolute', left: 11, top: '50%', transform: 'translateY(-50%)', color: '#64748b' }}
              />
              <input
                type="search"
                className="form-input"
                style={{ paddingLeft: 34, paddingTop: 8, paddingBottom: 8 }}
                placeholder="Search by name or SKU..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>

            <select
              className="form-select"
              style={{ width: 'auto', paddingTop: 8, paddingBottom: 8 }}
              value={catFilter}
              onChange={(e) => setCatFilter(e.target.value)}
            >
              <option value="all">All Categories</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          <button type="button" className="admin-btn admin-btn-primary" onClick={openAddModal}>
            <Plus size={16} /> Add New Product
          </button>
        </div>

        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Category</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Flags</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((prod) => (
                <tr key={prod.id}>
                  <td>
                    <div className="admin-prod-cell">
                      <img src={prod.images[0]} alt={prod.name} />
                      <div>
                        <strong>{prod.name}</strong>
                        <small>{prod.sku}</small>
                      </div>
                    </div>
                  </td>
                  <td>{getCategoryName(prod.categoryId)}</td>
                  <td>
                    <strong>{formatINR(prod.price)}</strong>
                    {prod.originalPrice > prod.price && (
                      <div style={{ fontSize: 11.5, color: '#94a3b8', textDecoration: 'line-through' }}>
                        {formatINR(prod.originalPrice)}
                      </div>
                    )}
                  </td>
                  <td>
                    <div className="stock-inline-control">
                      <button
                        type="button"
                        className="stock-inline-btn"
                        onClick={() => updateProduct(prod.id, { stock: Math.max(0, prod.stock - 1) })}
                        aria-label={`Decrease stock for ${prod.name}`}
                      >
                        <Minus size={12} />
                      </button>
                      <span
                        style={{
                          minWidth: 26,
                          textAlign: 'center',
                          fontWeight: 600,
                          color: prod.stock <= 10 ? '#b91c1c' : '#111827',
                        }}
                      >
                        {prod.stock}
                      </span>
                      <button
                        type="button"
                        className="stock-inline-btn"
                        onClick={() => updateProduct(prod.id, { stock: prod.stock + 1 })}
                        aria-label={`Increase stock for ${prod.name}`}
                      >
                        <Plus size={12} />
                      </button>
                    </div>
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap' }}>
                      {prod.bestSeller && <span className="badge badge-gold">Best Seller</span>}
                      {prod.featured && <span className="badge badge-success">Featured</span>}
                    </div>
                  </td>
                  <td>
                    <div className="admin-actions-cell">
                      <button
                        type="button"
                        className="admin-icon-btn"
                        onClick={() => openEditModal(prod)}
                        aria-label={`Edit ${prod.name}`}
                      >
                        <Pencil size={15} />
                      </button>
                      <button
                        type="button"
                        className="admin-icon-btn danger"
                        onClick={() => {
                          if (window.confirm(`Delete "${prod.name}" from demo catalog?`)) {
                            deleteProduct(prod.id);
                          }
                        }}
                        aria-label={`Delete ${prod.name}`}
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={6} style={{ textAlign: 'center', padding: 36, color: '#64748b' }}>
                    No products match your search criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* Add / Edit Product Modal */}
      {modalOpen && (
        <div className="admin-modal-backdrop" role="dialog" aria-modal="true">
          <div className="admin-modal">
            <div className="admin-modal-header">
              <h3>{editingId ? 'Edit Product' : 'Add New Product'}</h3>
              <button
                type="button"
                className="admin-icon-btn"
                onClick={() => setModalOpen(false)}
                aria-label="Close modal"
              >
                <X size={16} />
              </button>
            </div>

            <form onSubmit={handleSave}>
              <div className="admin-modal-body">
                {formError && (
                  <div className="badge badge-danger" style={{ padding: '8px 12px', borderRadius: 8 }}>
                    {formError}
                  </div>
                )}

                <div className="upload-dropzone">
                  <img src={form.imagePreview} alt="Product preview" className="upload-preview-thumb" />
                  <div style={{ flex: 1 }}>
                    <strong style={{ display: 'block', fontSize: 13.5, marginBottom: 4 }}>
                      Product Image (Local Preview)
                    </strong>
                    <p style={{ fontSize: 12, color: '#64748b', marginBottom: 8 }}>
                      Select an image from your device to preview locally in browser storage.
                    </p>
                    <label className="admin-btn admin-btn-secondary" style={{ cursor: 'pointer', display: 'inline-flex' }}>
                      <Upload size={14} /> Upload Image
                      <input type="file" accept="image/*" hidden onChange={handleImageFile} />
                    </label>
                  </div>
                </div>

                <div className="checkout-form-grid">
                  <div className="form-field span-2">
                    <label className="form-label">Product Name *</label>
                    <input
                      className="form-input"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="e.g., Engraved Brass Aarti Thali"
                    />
                  </div>

                  <div className="form-field">
                    <label className="form-label">SKU</label>
                    <input
                      className="form-input"
                      value={form.sku}
                      onChange={(e) => setForm({ ...form, sku: e.target.value })}
                      placeholder="PI-BM-901"
                    />
                  </div>

                  <div className="form-field">
                    <label className="form-label">Category</label>
                    <select
                      className="form-select"
                      value={form.categoryId}
                      onChange={(e) => setForm({ ...form, categoryId: e.target.value })}
                    >
                      {categories.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="form-field">
                    <label className="form-label">Selling Price (INR) *</label>
                    <input
                      type="number"
                      min="1"
                      className="form-input"
                      value={form.price}
                      onChange={(e) => setForm({ ...form, price: e.target.value })}
                      placeholder="999"
                    />
                  </div>

                  <div className="form-field">
                    <label className="form-label">Original MRP (INR)</label>
                    <input
                      type="number"
                      min="0"
                      className="form-input"
                      value={form.originalPrice}
                      onChange={(e) => setForm({ ...form, originalPrice: e.target.value })}
                      placeholder="1299"
                    />
                  </div>

                  <div className="form-field">
                    <label className="form-label">Stock Quantity</label>
                    <input
                      type="number"
                      min="0"
                      className="form-input"
                      value={form.stock}
                      onChange={(e) => setForm({ ...form, stock: e.target.value })}
                    />
                  </div>

                  <div className="form-field" style={{ justifyContent: 'center' }}>
                    <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13.5, cursor: 'pointer' }}>
                      <input
                        type="checkbox"
                        checked={form.bestSeller}
                        onChange={(e) => setForm({ ...form, bestSeller: e.target.checked })}
                      />
                      Show in Best Sellers
                    </label>
                    <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13.5, cursor: 'pointer' }}>
                      <input
                        type="checkbox"
                        checked={form.featured}
                        onChange={(e) => setForm({ ...form, featured: e.target.checked })}
                      />
                      Featured Product
                    </label>
                  </div>

                  <div className="form-field span-2">
                    <label className="form-label">Short Summary</label>
                    <input
                      className="form-input"
                      value={form.shortDescription}
                      onChange={(e) => setForm({ ...form, shortDescription: e.target.value })}
                      placeholder="Concise one-line summary for product cards"
                    />
                  </div>

                  <div className="form-field span-2">
                    <label className="form-label">Full Description</label>
                    <textarea
                      className="form-textarea"
                      value={form.description}
                      onChange={(e) => setForm({ ...form, description: e.target.value })}
                      placeholder="Describe material, craftsmanship, and ritual usage..."
                    />
                  </div>
                </div>
              </div>

              <div className="admin-modal-footer">
                <button type="button" className="admin-btn admin-btn-secondary" onClick={() => setModalOpen(false)}>
                  Cancel
                </button>
                <button type="submit" className="admin-btn admin-btn-primary">
                  {editingId ? 'Save Changes' : 'Create Product'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

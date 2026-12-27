import React, { useState } from 'react';
import { Plus, Pencil, Trash2, Upload, X } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

export function AdminCategories() {
  const { categories, products, addCategory, updateCategory, deleteCategory } = useStore();
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({
    name: '',
    tagline: '',
    image: '/images/cat-pooja-essentials.jpg',
  });

  const openAdd = () => {
    setEditingId(null);
    setForm({ name: '', tagline: '', image: '/images/cat-pooja-essentials.jpg' });
    setModalOpen(true);
  };

  const openEdit = (cat) => {
    setEditingId(cat.id);
    setForm({ name: cat.name, tagline: cat.tagline || '', image: cat.image });
    setModalOpen(true);
  };

  const handleImageFile = (e) => {
    const file = e.target.files?.[0];
    if (!file || !file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = () => setForm((prev) => ({ ...prev, image: String(reader.result) }));
    reader.readAsDataURL(file);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    if (editingId) {
      updateCategory(editingId, {
        name: form.name.trim(),
        tagline: form.tagline.trim(),
        image: form.image,
      });
    } else {
      addCategory(form);
    }
    setModalOpen(false);
  };

  return (
    <>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
        <p style={{ color: '#64748b', fontSize: 13.5 }}>
          Manage storefront categories. Categories containing assigned products cannot be deleted until reassigned.
        </p>
        <button type="button" className="admin-btn admin-btn-primary" onClick={openAdd}>
          <Plus size={16} /> Add Category
        </button>
      </div>

      <div className="admin-cat-cards">
        {categories.map((cat) => {
          const count = products.filter((p) => p.categoryId === cat.id).length;
          return (
            <div key={cat.id} className="admin-cat-card">
              <img src={cat.image} alt={cat.name} />
              <div className="admin-cat-card-body">
                <strong style={{ fontSize: 15.5, color: '#111827' }}>{cat.name}</strong>
                <p style={{ fontSize: 12.5, color: '#64748b', lineHeight: 1.45 }}>{cat.tagline}</p>
              </div>
              <div className="admin-cat-card-footer">
                <span style={{ fontSize: 12, fontWeight: 600, color: '#475569' }}>
                  {count} product{count === 1 ? '' : 's'}
                </span>
                <div className="admin-actions-cell">
                  <button type="button" className="admin-icon-btn" onClick={() => openEdit(cat)} aria-label={`Edit ${cat.name}`}>
                    <Pencil size={14} />
                  </button>
                  <button
                    type="button"
                    className="admin-icon-btn danger"
                    onClick={() => deleteCategory(cat.id)}
                    aria-label={`Delete ${cat.name}`}
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {modalOpen && (
        <div className="admin-modal-backdrop" role="dialog" aria-modal="true">
          <div className="admin-modal" style={{ maxWidth: 480 }}>
            <div className="admin-modal-header">
              <h3>{editingId ? 'Edit Category' : 'Add Category'}</h3>
              <button type="button" className="admin-icon-btn" onClick={() => setModalOpen(false)}>
                <X size={16} />
              </button>
            </div>
            <form onSubmit={handleSave}>
              <div className="admin-modal-body">
                <div className="upload-dropzone">
                  <img src={form.image} alt="Category preview" className="upload-preview-thumb" />
                  <div>
                    <strong style={{ display: 'block', fontSize: 13, marginBottom: 6 }}>
                      Category Thumbnail
                    </strong>
                    <label className="admin-btn admin-btn-secondary" style={{ cursor: 'pointer', display: 'inline-flex' }}>
                      <Upload size={14} /> Choose Image
                      <input type="file" accept="image/*" hidden onChange={handleImageFile} />
                    </label>
                  </div>
                </div>
                <div className="form-field">
                  <label className="form-label">Category Name *</label>
                  <input
                    className="form-input"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="e.g., Temple Decor"
                  />
                </div>
                <div className="form-field">
                  <label className="form-label">Short Tagline</label>
                  <input
                    className="form-input"
                    value={form.tagline}
                    onChange={(e) => setForm({ ...form, tagline: e.target.value })}
                    placeholder="Brief description shown under category title"
                  />
                </div>
              </div>
              <div className="admin-modal-footer">
                <button type="button" className="admin-btn admin-btn-secondary" onClick={() => setModalOpen(false)}>
                  Cancel
                </button>
                <button type="submit" className="admin-btn admin-btn-primary">
                  Save Category
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

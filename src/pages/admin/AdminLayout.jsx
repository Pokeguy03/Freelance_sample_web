import React, { useState } from 'react';
import { NavLink, Link, Outlet, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Package,
  FolderKanban,
  ShoppingCart,
  ArrowLeft,
  Menu,
  X,
  RotateCcw,
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';

const TITLES = {
  '/admin': 'Dashboard Overview',
  '/admin/products': 'Products & Inventory',
  '/admin/categories': 'Category Management',
  '/admin/orders': 'Orders & Delivery Settings',
};

export function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { resetDemoData } = useStore();
  const location = useLocation();
  const pageTitle = TITLES[location.pathname] || 'Admin Console';

  const close = () => setSidebarOpen(false);

  return (
    <div className="admin-shell">
      {sidebarOpen && <div className="admin-backdrop" onClick={close} />}

      <aside className={`admin-sidebar ${sidebarOpen ? 'open' : ''}`} aria-label="Admin navigation">
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
          <div className="admin-brand">
            <div className="admin-brand-title">POOJA ITEMS</div>
            <div className="admin-brand-sub">Retail Admin Console</div>
          </div>
          <button
            type="button"
            className="admin-mobile-toggle"
            style={{ background: '#232938', color: '#fff', borderColor: '#353d50' }}
            onClick={close}
            aria-label="Close admin sidebar"
          >
            <X size={18} />
          </button>
        </div>

        <nav className="admin-nav">
          <NavLink
            to="/admin"
            end
            className={({ isActive }) => `admin-nav-link ${isActive ? 'active' : ''}`}
            onClick={close}
          >
            <LayoutDashboard size={18} /> Overview
          </NavLink>
          <NavLink
            to="/admin/products"
            className={({ isActive }) => `admin-nav-link ${isActive ? 'active' : ''}`}
            onClick={close}
          >
            <Package size={18} /> Products
          </NavLink>
          <NavLink
            to="/admin/categories"
            className={({ isActive }) => `admin-nav-link ${isActive ? 'active' : ''}`}
            onClick={close}
          >
            <FolderKanban size={18} /> Categories
          </NavLink>
          <NavLink
            to="/admin/orders"
            className={({ isActive }) => `admin-nav-link ${isActive ? 'active' : ''}`}
            onClick={close}
          >
            <ShoppingCart size={18} /> Orders
          </NavLink>
        </nav>

        <div className="admin-sidebar-footer">
          <Link to="/" className="admin-back-link">
            <ArrowLeft size={15} /> Back to Storefront
          </Link>
          <button
            type="button"
            className="admin-reset-btn"
            onClick={() => {
              if (window.confirm('Restore sample products, categories, and orders to defaults?')) {
                resetDemoData();
              }
            }}
          >
            <RotateCcw size={12} style={{ marginRight: 5, verticalAlign: '-1px' }} />
            Reset Demo Data
          </button>
        </div>
      </aside>

      <div className="admin-main">
        <header className="admin-topbar">
          <div className="admin-topbar-left">
            <button
              type="button"
              className="admin-mobile-toggle"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open admin sidebar"
            >
              <Menu size={18} />
            </button>
            <h1>{pageTitle}</h1>
          </div>
          <span className="admin-demo-badge">Demo Mode · localStorage Persistence</span>
        </header>

        <main className="admin-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

import React, { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  Search,
  ShoppingBag,
  User,
  Menu,
  X,
  ChevronDown,
  LayoutDashboard,
  Heart,
  Package,
} from 'lucide-react';
import { Logo } from '../common/Logo';
import { useStore } from '../../context/StoreContext';
import { formatINR } from '../../utils/format';

export function Navbar() {
  const { categories, products, cartCount, wishlist } = useStore();
  const navigate = useNavigate();

  const [scrolled, setScrolled] = useState(false);
  const [catOpen, setCatOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileCatsOpen, setMobileCatsOpen] = useState(false);

  const searchInputRef = useRef(null);
  const accountRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (searchOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [searchOpen]);

  useEffect(() => {
    const onClickOutside = (e) => {
      if (accountRef.current && !accountRef.current.contains(e.target)) {
        setAccountOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  const searchMatches = searchTerm.trim()
    ? products
        .filter((p) => {
          const q = searchTerm.toLowerCase();
          return (
            p.name.toLowerCase().includes(q) ||
            p.shortDescription.toLowerCase().includes(q) ||
            p.categoryId.replace(/-/g, ' ').includes(q)
          );
        })
        .slice(0, 6)
    : [];

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const q = searchTerm.trim();
    setSearchOpen(false);
    navigate(q ? `/shop?search=${encodeURIComponent(q)}` : '/shop');
  };

  const closeMobile = () => setMobileOpen(false);

  return (
    <>
      <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="container nav-inner">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <button
              type="button"
              className="btn-icon mobile-menu-btn"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
            >
              <Menu size={22} />
            </button>
            <Link to="/" aria-label="POOJA ITEMS Home">
              <Logo />
            </Link>
          </div>

          <nav className="nav-links" aria-label="Main navigation">
            <NavLink to="/" end className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              Home
            </NavLink>
            <NavLink to="/shop" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              Shop
            </NavLink>

            <div
              className="nav-dropdown-wrap"
              onMouseEnter={() => setCatOpen(true)}
              onMouseLeave={() => setCatOpen(false)}
            >
              <button
                type="button"
                className="nav-link"
                onClick={() => setCatOpen((prev) => !prev)}
                aria-expanded={catOpen}
              >
                Categories <ChevronDown size={14} />
              </button>
              {catOpen && (
                <div className="nav-dropdown" role="menu">
                  {categories.map((cat) => (
                    <Link
                      key={cat.id}
                      to={`/shop?category=${cat.id}`}
                      className="nav-dropdown-item"
                      onClick={() => setCatOpen(false)}
                    >
                      <img src={cat.image} alt={cat.name} />
                      <span>{cat.name}</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <NavLink to="/about" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              About Us
            </NavLink>
            <NavLink to="/contact" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              Contact
            </NavLink>
          </nav>

          <div className="nav-actions">
            <button
              type="button"
              className="btn-icon"
              onClick={() => setSearchOpen((prev) => !prev)}
              aria-label={searchOpen ? 'Close search' : 'Search products'}
            >
              {searchOpen ? <X size={20} /> : <Search size={20} />}
            </button>

            <div className="account-menu-wrap" ref={accountRef}>
              <button
                type="button"
                className="btn-icon"
                onClick={() => setAccountOpen((prev) => !prev)}
                aria-label="Account and admin menu"
                aria-expanded={accountOpen}
              >
                <User size={20} />
              </button>
              {accountOpen && (
                <div className="account-popover">
                  <div className="account-popover-header">
                    <strong>Demo Guest Account</strong>
                    <small>Frontend preview — no live sign-in</small>
                  </div>
                  <Link
                    to="/shop?wishlist=true"
                    className="account-popover-link"
                    onClick={() => setAccountOpen(false)}
                  >
                    <Heart size={16} /> Saved Wishlist ({wishlist.length})
                  </Link>
                  <Link
                    to="/cart"
                    className="account-popover-link"
                    onClick={() => setAccountOpen(false)}
                  >
                    <Package size={16} /> My Cart ({cartCount})
                  </Link>
                  <Link
                    to="/admin"
                    className="account-popover-link"
                    style={{
                      marginTop: 4,
                      borderTop: '1px solid var(--border-light)',
                      paddingTop: 11,
                      fontWeight: 600,
                      color: 'var(--maroon)',
                    }}
                    onClick={() => setAccountOpen(false)}
                  >
                    <LayoutDashboard size={16} /> Store Admin Demo
                  </Link>
                </div>
              )}
            </div>

            <Link to="/cart" className="btn-icon nav-cart-btn" aria-label={`Shopping cart with ${cartCount} items`}>
              <ShoppingBag size={20} />
              {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
            </Link>
          </div>
        </div>

        {searchOpen && (
          <div className="search-bar-panel">
            <div className="container">
              <form className="search-form-row" onSubmit={handleSearchSubmit}>
                <Search size={18} color="#7a6b62" />
                <input
                  ref={searchInputRef}
                  type="search"
                  placeholder="Search brass diyas, pooja kits, incense, kalash, idols..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
                <button type="submit" className="btn btn-primary btn-sm" style={{ borderRadius: 999 }}>
                  Search
                </button>
              </form>

              {searchMatches.length > 0 && (
                <div className="search-results-preview">
                  {searchMatches.map((prod) => (
                    <Link
                      key={prod.id}
                      to={`/product/${prod.id}`}
                      className="search-mini-card"
                      onClick={() => {
                        setSearchOpen(false);
                        setSearchTerm('');
                      }}
                    >
                      <img src={prod.images[0]} alt={prod.name} />
                      <div>
                        <h4>{prod.name}</h4>
                        <span>{formatINR(prod.price)}</span>
                      </div>
                    </Link>
                  ))}
                </div>
              )}

              {searchTerm.trim() && searchMatches.length === 0 && (
                <p style={{ textAlign: 'center', marginTop: 14, color: 'var(--ink-muted)', fontSize: 13.5 }}>
                  No products found matching &ldquo;{searchTerm}&rdquo;. Try searching &ldquo;brass&rdquo; or &ldquo;diya&rdquo;.
                </p>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <>
          <div className="mobile-drawer-backdrop" onClick={closeMobile} />
          <aside className="mobile-drawer" aria-label="Mobile navigation">
            <div className="mobile-drawer-header">
              <Logo />
              <button type="button" className="btn-icon" onClick={closeMobile} aria-label="Close menu">
                <X size={20} />
              </button>
            </div>

            <nav className="mobile-nav-list">
              <NavLink to="/" end className="mobile-nav-link" onClick={closeMobile}>
                Home
              </NavLink>
              <NavLink to="/shop" className="mobile-nav-link" onClick={closeMobile}>
                Shop All Products
              </NavLink>

              <button
                type="button"
                className="mobile-nav-link"
                style={{ background: 'transparent', border: 0, width: '100%', textAlign: 'left' }}
                onClick={() => setMobileCatsOpen((prev) => !prev)}
              >
                Categories
                <ChevronDown
                  size={16}
                  style={{
                    transform: mobileCatsOpen ? 'rotate(180deg)' : 'none',
                    transition: 'transform 200ms ease',
                  }}
                />
              </button>
              {mobileCatsOpen && (
                <div className="mobile-cat-grid">
                  {categories.map((cat) => (
                    <Link key={cat.id} to={`/shop?category=${cat.id}`} onClick={closeMobile}>
                      {cat.name}
                    </Link>
                  ))}
                </div>
              )}

              <NavLink to="/about" className="mobile-nav-link" onClick={closeMobile}>
                About Us
              </NavLink>
              <NavLink to="/contact" className="mobile-nav-link" onClick={closeMobile}>
                Contact
              </NavLink>
              <NavLink to="/cart" className="mobile-nav-link" onClick={closeMobile}>
                Cart ({cartCount})
              </NavLink>
              <NavLink
                to="/admin"
                className="mobile-nav-link"
                style={{ marginTop: 12, background: 'var(--cream)', color: 'var(--maroon)' }}
                onClick={closeMobile}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                  <LayoutDashboard size={16} /> Store Admin Demo
                </span>
              </NavLink>
            </nav>
          </aside>
        </>
      )}
    </>
  );
}

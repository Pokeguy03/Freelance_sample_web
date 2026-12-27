import React, { useMemo, useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Search, SlidersHorizontal, Heart, RotateCcw } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/shop/ProductCard';

const PAGE_SIZE = 8;

export function ShopPage() {
  const { products, categories, wishlist } = useStore();
  const [searchParams, setSearchParams] = useSearchParams();

  const initialCat = searchParams.get('category') || 'all';
  const initialSearch = searchParams.get('search') || '';
  const initialSort = searchParams.get('sort') || 'featured';
  const initialWishlist = searchParams.get('wishlist') === 'true';

  const [category, setCategory] = useState(initialCat);
  const [search, setSearch] = useState(initialSearch);
  const [sort, setSort] = useState(initialSort);
  const [onlyWishlist, setOnlyWishlist] = useState(initialWishlist);
  const [priceFilter, setPriceFilter] = useState('all');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  // Sync URL query params when navigated from Navbar/Home links
  useEffect(() => {
    setCategory(searchParams.get('category') || 'all');
    setSearch(searchParams.get('search') || '');
    setSort(searchParams.get('sort') || 'featured');
    setOnlyWishlist(searchParams.get('wishlist') === 'true');
    setVisibleCount(PAGE_SIZE);
  }, [searchParams]);

  const updateParam = (key, value) => {
    const next = new URLSearchParams(searchParams);
    if (!value || value === 'all' || value === 'false') {
      next.delete(key);
    } else {
      next.set(key, value);
    }
    setSearchParams(next, { replace: true });
  };

  const filtered = useMemo(() => {
    let list = [...products];

    if (onlyWishlist) {
      list = list.filter((p) => wishlist.includes(p.id));
    }

    if (category && category !== 'all') {
      list = list.filter((p) => p.categoryId === category);
    }

    if (search.trim()) {
      const q = search.trim().toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.sku?.toLowerCase().includes(q)
      );
    }

    if (priceFilter === 'under500') {
      list = list.filter((p) => p.price < 500);
    } else if (priceFilter === '500to1500') {
      list = list.filter((p) => p.price >= 500 && p.price <= 1500);
    } else if (priceFilter === 'above1500') {
      list = list.filter((p) => p.price > 1500);
    }

    if (sort === 'price-asc') {
      list.sort((a, b) => a.price - b.price);
    } else if (sort === 'price-desc') {
      list.sort((a, b) => b.price - a.price);
    } else if (sort === 'newest') {
      list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    } else if (sort === 'popular') {
      list.sort((a, b) => (b.reviewCount || 0) - (a.reviewCount || 0));
    } else {
      list.sort((a, b) => Number(b.featured) - Number(a.featured) || Number(b.bestSeller) - Number(a.bestSeller));
    }

    return list;
  }, [products, category, search, sort, onlyWishlist, wishlist, priceFilter]);

  const activeCategoryObj = categories.find((c) => c.id === category);
  const shown = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;

  const clearAll = () => {
    setSearch('');
    setCategory('all');
    setPriceFilter('all');
    setSort('featured');
    setOnlyWishlist(false);
    setVisibleCount(PAGE_SIZE);
    setSearchParams({}, { replace: true });
  };

  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb" style={{ marginBottom: 10 }}>
            <Link to="/">Home</Link>
            <span>/</span>
            <span className="current">
              {onlyWishlist ? 'Saved Wishlist' : activeCategoryObj ? activeCategoryObj.name : 'Shop Collection'}
            </span>
          </div>
          <h1>
            {onlyWishlist
              ? 'Your Saved Wishlist'
              : activeCategoryObj
                ? activeCategoryObj.name
                : 'Explore Sacred Essentials'}
          </h1>
          <p>
            {onlyWishlist
              ? 'Items you saved while browsing this demo storefront.'
              : activeCategoryObj
                ? activeCategoryObj.tagline
                : 'Browse our complete range of antique-finish brassware, lamps, kumkum, incense, hampers, and festive collections.'}
          </p>
        </div>
      </section>

      <section className="section-sm">
        <div className="container">
          {/* Category Filter Pills */}
          <div className="category-chips" role="tablist" aria-label="Filter by category">
            <button
              type="button"
              className={`chip ${category === 'all' && !onlyWishlist ? 'active' : ''}`}
              onClick={() => {
                setOnlyWishlist(false);
                setCategory('all');
                updateParam('category', 'all');
                updateParam('wishlist', 'false');
              }}
            >
              All Collections ({products.length})
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className={`chip ${category === cat.id && !onlyWishlist ? 'active' : ''}`}
                onClick={() => {
                  setOnlyWishlist(false);
                  setCategory(cat.id);
                  updateParam('category', cat.id);
                  updateParam('wishlist', 'false');
                }}
              >
                {cat.name}
              </button>
            ))}
            <button
              type="button"
              className={`chip ${onlyWishlist ? 'active' : ''}`}
              style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}
              onClick={() => {
                const nextVal = !onlyWishlist;
                setOnlyWishlist(nextVal);
                updateParam('wishlist', nextVal ? 'true' : 'false');
              }}
            >
              <Heart size={13} fill={onlyWishlist ? 'currentColor' : 'none'} /> Wishlist ({wishlist.length})
            </button>
          </div>

          {/* Search, Price & Sort Toolbar */}
          <div className="shop-toolbar">
            <div className="shop-search-box">
              <Search size={16} />
              <input
                type="search"
                className="form-input"
                placeholder="Search products..."
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setVisibleCount(PAGE_SIZE);
                }}
                aria-label="Search shop products"
              />
            </div>

            <div className="shop-controls-right">
              <span style={{ fontSize: 13, color: 'var(--ink-muted)', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <SlidersHorizontal size={14} /> {filtered.length} product{filtered.length === 1 ? '' : 's'}
              </span>

              <select
                className="form-select"
                style={{ width: 'auto', minWidth: 150 }}
                value={priceFilter}
                onChange={(e) => {
                  setPriceFilter(e.target.value);
                  setVisibleCount(PAGE_SIZE);
                }}
                aria-label="Filter by price range"
              >
                <option value="all">All Prices</option>
                <option value="under500">Under ₹500</option>
                <option value="500to1500">₹500 – ₹1,500</option>
                <option value="above1500">Above ₹1,500</option>
              </select>

              <select
                className="form-select"
                style={{ width: 'auto', minWidth: 170 }}
                value={sort}
                onChange={(e) => {
                  setSort(e.target.value);
                  updateParam('sort', e.target.value);
                }}
                aria-label="Sort products"
              >
                <option value="featured">Sort: Featured</option>
                <option value="popular">Sort: Popularity</option>
                <option value="newest">Sort: Newest</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>

          {/* Product Grid or Empty State */}
          {shown.length > 0 ? (
            <>
              <div className="product-grid">
                {shown.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>

              {hasMore && (
                <div className="load-more-wrap">
                  <button
                    type="button"
                    className="btn btn-outline btn-lg"
                    onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                  >
                    Load More Products ({filtered.length - shown.length} remaining)
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="empty-state">
              <div className="empty-state-icon">
                <Search size={28} />
              </div>
              <h2>{onlyWishlist ? 'Your wishlist is empty' : 'No matching items found'}</h2>
              <p>
                {onlyWishlist
                  ? 'Tap the heart icon on any product card to save favourites for later.'
                  : 'Try adjusting your search term, category, or price filter to explore our full catalog.'}
              </p>
              <button type="button" className="btn btn-primary" onClick={clearAll}>
                <RotateCcw size={15} /> Reset Filters
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

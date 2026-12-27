import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  Minus,
  Plus,
  ShoppingBag,
  Zap,
  Heart,
  CheckCircle2,
  ShieldCheck,
  Truck,
  PackageCheck,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { RatingStars } from '../components/common/RatingStars';
import { ProductCard } from '../components/shop/ProductCard';
import { formatINR, getDiscountPercent } from '../utils/format';

export function ProductDetailsPage() {
  const { productId } = useParams();
  const navigate = useNavigate();
  const { products, addToCart, toggleWishlist, wishlist, getCategoryName, settings } = useStore();

  const product = products.find((p) => p.id === productId);
  const [selectedImg, setSelectedImg] = useState(0);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setSelectedImg(0);
    setQuantity(1);
  }, [productId]);

  if (!product) {
    return (
      <section className="section">
        <div className="container">
          <div className="empty-state">
            <h2>Product Not Found</h2>
            <p>This product may have been removed or renamed in the demo catalog.</p>
            <Link to="/shop" className="btn btn-primary">
              Back to Shop
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const discount = getDiscountPercent(product.price, product.originalPrice);
  const isWishlisted = wishlist.includes(product.id);
  const outOfStock = product.stock <= 0;
  const lowStock = product.stock > 0 && product.stock <= 10;

  const related = products
    .filter((p) => p.id !== product.id && p.categoryId === product.categoryId)
    .concat(products.filter((p) => p.id !== product.id && p.categoryId !== product.categoryId))
    .slice(0, 4);

  const handleBuyNow = () => {
    if (outOfStock) return;
    addToCart(product.id, quantity);
    navigate('/checkout');
  };

  return (
    <section className="section-sm">
      <div className="container">
        <div className="breadcrumb">
          <Link to="/">Home</Link>
          <span>/</span>
          <Link to="/shop">Shop</Link>
          <span>/</span>
          <Link to={`/shop?category=${product.categoryId}`}>{getCategoryName(product.categoryId)}</Link>
          <span>/</span>
          <span className="current">{product.name}</span>
        </div>

        <div className="pdp-grid">
          {/* Gallery */}
          <div className="pdp-gallery">
            <div className="pdp-main-img">
              <img
                src={product.images[selectedImg] || product.images[0]}
                alt={product.name}
              />
            </div>
            {product.images.length > 1 && (
              <div className="pdp-thumbs">
                {product.images.map((img, idx) => (
                  <button
                    key={img + idx}
                    type="button"
                    className={`pdp-thumb ${idx === selectedImg ? 'active' : ''}`}
                    onClick={() => setSelectedImg(idx)}
                    aria-label={`View image ${idx + 1}`}
                  >
                    <img src={img} alt={`${product.name} thumbnail ${idx + 1}`} />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info Column */}
          <div className="pdp-info">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
              <span className="eyebrow">{getCategoryName(product.categoryId)}</span>
              {product.sku && (
                <span style={{ fontSize: 12, color: 'var(--ink-muted)' }}>SKU: {product.sku}</span>
              )}
            </div>

            <h1 className="pdp-title">{product.name}</h1>

            <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
              <RatingStars rating={product.rating} reviewCount={product.reviewCount} showSampleTag />
              {outOfStock ? (
                <span className="badge badge-danger">Out of Stock</span>
              ) : lowStock ? (
                <span className="badge badge-warning">Only {product.stock} left (demo stock)</span>
              ) : (
                <span className="badge badge-success">
                  <PackageCheck size={12} /> In Stock ({product.stock} available)
                </span>
              )}
            </div>

            <div className="pdp-price-box">
              <span className="price-current">{formatINR(product.price)}</span>
              {discount > 0 && (
                <>
                  <span className="price-original">{formatINR(product.originalPrice)}</span>
                  <span className="badge badge-maroon">{discount}% Off</span>
                </>
              )}
              <span className="pdp-tax-note">
                Sample inclusive INR pricing · Complimentary delivery above{' '}
                {formatINR(settings.freeDeliveryThreshold)}
              </span>
            </div>

            <p className="pdp-desc">{product.description}</p>

            {/* Quantity + Actions */}
            <div className="pdp-actions-row">
              <div className="qty-control" aria-label="Quantity selector">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  disabled={quantity <= 1 || outOfStock}
                  aria-label="Decrease quantity"
                >
                  <Minus size={16} />
                </button>
                <span>{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(Math.max(1, product.stock), q + 1))}
                  disabled={quantity >= product.stock || outOfStock}
                  aria-label="Increase quantity"
                >
                  <Plus size={16} />
                </button>
              </div>

              <button
                type="button"
                className="btn-icon"
                style={{
                  border: '1px solid var(--border)',
                  width: 42,
                  height: 42,
                  color: isWishlisted ? 'var(--maroon)' : 'var(--ink-secondary)',
                  background: isWishlisted ? 'var(--maroon-tint)' : '#fff',
                }}
                onClick={() => toggleWishlist(product.id)}
                aria-label="Toggle wishlist"
              >
                <Heart size={18} fill={isWishlisted ? 'currentColor' : 'none'} />
              </button>
            </div>

            <div className="pdp-cta-pair">
              <button
                type="button"
                className="btn btn-primary btn-lg"
                disabled={outOfStock}
                onClick={() => addToCart(product.id, quantity)}
                style={outOfStock ? { opacity: 0.5, cursor: 'not-allowed' } : undefined}
              >
                <ShoppingBag size={17} /> Add to Cart
              </button>
              <button
                type="button"
                className="btn btn-gold btn-lg"
                disabled={outOfStock}
                onClick={handleBuyNow}
                style={outOfStock ? { opacity: 0.5, cursor: 'not-allowed' } : undefined}
              >
                <Zap size={17} /> Buy Now
              </button>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, 1fr)',
                gap: 12,
                padding: '14px 16px',
                background: 'var(--cream)',
                borderRadius: 10,
                fontSize: 13,
                color: 'var(--ink-secondary)',
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                <ShieldCheck size={17} color="var(--maroon)" /> Carefully inspected items
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                <Truck size={17} color="var(--maroon)" /> Demo pan-India delivery
              </span>
            </div>

            {/* Specifications */}
            {product.specs && Object.keys(product.specs).length > 0 && (
              <div className="pdp-specs">
                <h3>Product Details</h3>
                <dl className="spec-table">
                  {Object.entries(product.specs).map(([k, v]) => (
                    <div key={k} className="spec-row">
                      <dt>{k}</dt>
                      <dd>{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}

            {/* What's Inside */}
            {product.inBox?.length > 0 && (
              <div className="pdp-specs">
                <h3>Included in the Package</h3>
                <ul className="in-box-list">
                  {product.inBox.map((line, i) => (
                    <li key={i}>
                      <CheckCircle2 size={16} />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        {/* Related Products */}
        <div style={{ marginTop: 72 }}>
          <div className="section-header-split">
            <div>
              <span className="eyebrow" style={{ marginBottom: 6 }}>
                Complete Your Altar
              </span>
              <h2 className="section-title">Related Products</h2>
            </div>
            <Link to="/shop" className="btn btn-outline btn-sm">
              Browse All
            </Link>
          </div>
          <div className="product-grid">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

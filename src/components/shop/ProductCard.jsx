import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag } from 'lucide-react';
import { RatingStars } from '../common/RatingStars';
import { useStore } from '../../context/StoreContext';
import { formatINR, getDiscountPercent } from '../../utils/format';

export function ProductCard({ product }) {
  const { addToCart, toggleWishlist, wishlist, getCategoryName } = useStore();
  const isWishlisted = wishlist.includes(product.id);
  const discount = getDiscountPercent(product.price, product.originalPrice);
  const outOfStock = product.stock <= 0;

  return (
    <article className="product-card">
      <div className="product-media">
        <div className="product-badges">
          {discount > 0 && <span className="badge badge-maroon">{discount}% Off</span>}
          {product.isNew && <span className="badge badge-gold">New</span>}
          {outOfStock && <span className="badge badge-danger">Out of Stock</span>}
        </div>

        <button
          type="button"
          className={`wishlist-btn ${isWishlisted ? 'is-active' : ''}`}
          onClick={() => toggleWishlist(product.id)}
          aria-label={isWishlisted ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
        >
          <Heart size={17} fill={isWishlisted ? 'currentColor' : 'none'} />
        </button>

        <Link to={`/product/${product.id}`}>
          <img src={product.images[0]} alt={product.name} loading="lazy" />
        </Link>
      </div>

      <div className="product-body">
        <span className="product-cat-label">{getCategoryName(product.categoryId)}</span>
        <Link to={`/product/${product.id}`} className="product-title">
          {product.name}
        </Link>

        <div className="product-rating-meta">
          <RatingStars rating={product.rating} reviewCount={product.reviewCount} showSampleTag />
        </div>

        <div className="product-pricing">
          <span className="price-current">{formatINR(product.price)}</span>
          {discount > 0 && (
            <>
              <span className="price-original">{formatINR(product.originalPrice)}</span>
              <span className="price-save">Save {formatINR(product.originalPrice - product.price)}</span>
            </>
          )}
        </div>

        <div className="product-card-footer">
          <button
            type="button"
            className="btn btn-primary btn-sm btn-block"
            disabled={outOfStock}
            onClick={() => addToCart(product.id, 1)}
            style={outOfStock ? { opacity: 0.5, cursor: 'not-allowed' } : undefined}
          >
            <ShoppingBag size={15} />
            {outOfStock ? 'Out of Stock' : 'Add to Cart'}
          </button>
        </div>
      </div>
    </article>
  );
}

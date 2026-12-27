import React from 'react';
import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight, ArrowLeft } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatINR } from '../utils/format';

export function CartPage() {
  const {
    cartItems,
    cartSubtotal,
    deliveryCharge,
    cartTotal,
    settings,
    updateCartQty,
    removeFromCart,
    clearCart,
    getCategoryName,
  } = useStore();

  const remainingForFree = Math.max(0, settings.freeDeliveryThreshold - cartSubtotal);

  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb" style={{ marginBottom: 10 }}>
            <Link to="/">Home</Link>
            <span>/</span>
            <span className="current">Shopping Cart</span>
          </div>
          <h1>Your Shopping Cart</h1>
          <p>Review your selected pooja essentials before proceeding to demo checkout.</p>
        </div>
      </section>

      <section className="section-sm">
        <div className="container">
          {cartItems.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state-icon">
                <ShoppingBag size={28} />
              </div>
              <h2>Your cart is empty</h2>
              <p>
                Explore our handcrafted brassware, lamps, daily essentials, and festive gift boxes
                to begin preparing your sacred moments.
              </p>
              <Link to="/shop" className="btn btn-primary btn-lg">
                Continue Shopping <ArrowRight size={17} />
              </Link>
            </div>
          ) : (
            <div className="cart-layout">
              <div className="cart-list-card">
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    paddingBottom: 14,
                    marginBottom: 8,
                    borderBottom: '1px solid var(--border-light)',
                  }}
                >
                  <strong style={{ fontSize: 15, color: 'var(--maroon-deep)' }}>
                    {cartItems.length} Item{cartItems.length === 1 ? '' : 's'} Selected
                  </strong>
                  <button
                    type="button"
                    onClick={clearCart}
                    style={{
                      background: 'transparent',
                      border: 0,
                      color: 'var(--ink-muted)',
                      fontSize: 13,
                      textDecoration: 'underline',
                    }}
                  >
                    Clear Cart
                  </button>
                </div>

                {cartItems.map(({ product, quantity, lineTotal }) => (
                  <div key={product.id} className="cart-item-row">
                    <Link to={`/product/${product.id}`}>
                      <img src={product.images[0]} alt={product.name} className="cart-item-img" />
                    </Link>

                    <div className="cart-item-meta">
                      <Link to={`/product/${product.id}`}>
                        <h3>{product.name}</h3>
                      </Link>
                      <p>
                        {getCategoryName(product.categoryId)} · Unit price: {formatINR(product.price)}
                      </p>

                      <div className="cart-item-controls">
                        <div className="qty-control" style={{ height: 34 }}>
                          <button
                            type="button"
                            style={{ width: 32, height: 32 }}
                            onClick={() => updateCartQty(product.id, quantity - 1)}
                            aria-label={`Decrease quantity of ${product.name}`}
                          >
                            <Minus size={14} />
                          </button>
                          <span style={{ minWidth: 32, fontSize: 13.5 }}>{quantity}</span>
                          <button
                            type="button"
                            style={{ width: 32, height: 32 }}
                            onClick={() => updateCartQty(product.id, quantity + 1)}
                            disabled={quantity >= product.stock}
                            aria-label={`Increase quantity of ${product.name}`}
                          >
                            <Plus size={14} />
                          </button>
                        </div>

                        <button
                          type="button"
                          className="cart-remove-btn"
                          onClick={() => removeFromCart(product.id)}
                        >
                          <Trash2 size={14} /> Remove
                        </button>
                      </div>
                    </div>

                    <div className="cart-item-total">{formatINR(lineTotal)}</div>
                  </div>
                ))}

                <div style={{ marginTop: 20, paddingTop: 16, borderTop: '1px solid var(--border-light)' }}>
                  <Link to="/shop" className="btn btn-subtle">
                    <ArrowLeft size={15} /> Continue Shopping
                  </Link>
                </div>
              </div>

              <aside className="summary-card">
                <h2>Order Summary</h2>

                {remainingForFree > 0 ? (
                  <div
                    className="free-ship-note"
                    style={{ background: 'var(--saffron-tint)', color: 'var(--warning)' }}
                  >
                    Add {formatINR(remainingForFree)} more for complimentary delivery (demo rule).
                  </div>
                ) : (
                  <div className="free-ship-note">
                    Your order qualifies for complimentary delivery!
                  </div>
                )}

                <div className="summary-lines">
                  <div className="summary-line">
                    <span>Subtotal</span>
                    <strong>{formatINR(cartSubtotal)}</strong>
                  </div>
                  <div className="summary-line">
                    <span>Delivery Charges (configurable)</span>
                    <strong>{deliveryCharge === 0 ? 'Free' : formatINR(deliveryCharge)}</strong>
                  </div>
                  <div className="summary-line total">
                    <span>Total Amount</span>
                    <span>{formatINR(cartTotal)}</span>
                  </div>
                </div>

                <Link to="/checkout" className="btn btn-primary btn-lg btn-block">
                  Proceed to Checkout <ArrowRight size={17} />
                </Link>

                <p style={{ marginTop: 14, fontSize: 12, color: 'var(--ink-muted)', textAlign: 'center' }}>
                  Cart persists in localStorage for this frontend demo. No live payment is taken.
                </p>
              </aside>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

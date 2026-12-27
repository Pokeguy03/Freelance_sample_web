import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  ShieldAlert,
  Smartphone,
  CreditCard,
  Landmark,
  Banknote,
  ArrowRight,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatINR, INDIAN_STATES } from '../utils/format';

const PAYMENT_METHODS = [
  {
    id: 'UPI (Simulated)',
    title: 'UPI — Simulated Preview',
    desc: 'Preview selection for PhonePe / Google Pay / BHIM (no real charge)',
    icon: Smartphone,
  },
  {
    id: 'Card (Simulated)',
    title: 'Credit / Debit Card — Simulated Preview',
    desc: 'RuPay, Visa, or Mastercard UI placeholder (no card input collected)',
    icon: CreditCard,
  },
  {
    id: 'Net Banking (Simulated)',
    title: 'Net Banking — Simulated Preview',
    desc: 'Placeholder selection for major Indian banks',
    icon: Landmark,
  },
  {
    id: 'Cash on Delivery (Simulated)',
    title: 'Cash on Delivery — Simulated Preview',
    desc: 'Pay upon delivery placeholder option',
    icon: Banknote,
  },
];

const INITIAL_FORM = {
  fullName: '',
  mobile: '',
  email: '',
  street: '',
  area: '',
  city: '',
  state: 'Maharashtra',
  pinCode: '',
  instructions: '',
};

export function CheckoutPage() {
  const { cartItems, cartSubtotal, deliveryCharge, cartTotal, placeDemoOrder } = useStore();
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [paymentMethod, setPaymentMethod] = useState(PAYMENT_METHODS[0].id);
  const [confirmedOrder, setConfirmedOrder] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const next = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.';
    }
    if (!/^[6-9]\d{9}$/.test(form.mobile.trim())) {
      next.mobile = 'Enter a valid 10-digit Indian mobile number.';
    }
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.street.trim()) {
      next.street = 'House number and street address are required.';
    }
    if (!form.area.trim()) {
      next.area = 'Area or locality is required.';
    }
    if (!form.city.trim()) {
      next.city = 'City is required.';
    }
    if (!form.state) {
      next.state = 'Please select a state.';
    }
    if (!/^\d{6}$/.test(form.pinCode.trim())) {
      next.pinCode = 'Enter a valid 6-digit PIN code.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const order = placeDemoOrder(
      {
        fullName: form.fullName.trim(),
        mobile: form.mobile.trim(),
        email: form.email.trim(),
        address: `${form.street.trim()}, ${form.area.trim()}`,
        city: form.city.trim(),
        state: form.state,
        pinCode: form.pinCode.trim(),
        instructions: form.instructions.trim(),
      },
      paymentMethod
    );
    setConfirmedOrder(order);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (confirmedOrder) {
    return (
      <section className="section">
        <div className="container">
          <div className="empty-state" style={{ maxWidth: 640, padding: '48px 32px' }}>
            <div
              className="empty-state-icon"
              style={{ background: 'var(--success-bg)', color: 'var(--success)', borderColor: 'transparent' }}
            >
              <CheckCircle2 size={32} />
            </div>
            <span className="eyebrow" style={{ marginBottom: 8 }}>
              Simulated Order Confirmed
            </span>
            <h2>Thank you, {confirmedOrder.customer.fullName}!</h2>
            <p>
              Demo order <strong>{confirmedOrder.id}</strong> has been saved locally in your
              browser and is now visible inside the Store Admin Demo dashboard. No real payment or
              shipment was processed.
            </p>

            <div
              style={{
                textAlign: 'left',
                background: 'var(--ivory)',
                border: '1px solid var(--border)',
                borderRadius: 10,
                padding: 18,
                marginBottom: 26,
                fontSize: 13.5,
                display: 'grid',
                gap: 8,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--ink-muted)' }}>Order ID</span>
                <strong>{confirmedOrder.id}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--ink-muted)' }}>Payment Selection</span>
                <strong>{confirmedOrder.paymentMethod}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--ink-muted)' }}>Delivery Address</span>
                <span style={{ textAlign: 'right' }}>
                  {confirmedOrder.customer.address}, {confirmedOrder.customer.city} –{' '}
                  {confirmedOrder.customer.pinCode}
                </span>
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  paddingTop: 10,
                  borderTop: '1px solid var(--border)',
                  fontSize: 16,
                  color: 'var(--maroon-deep)',
                }}
              >
                <strong>Simulated Total</strong>
                <strong>{formatINR(confirmedOrder.total)}</strong>
              </div>
            </div>

            <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link to="/shop" className="btn btn-primary">
                Continue Shopping <ArrowRight size={16} />
              </Link>
              <Link to="/admin/orders" className="btn btn-outline">
                View in Admin Orders
              </Link>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (cartItems.length === 0) {
    return (
      <section className="section">
        <div className="container">
          <div className="empty-state">
            <h2>No items to check out</h2>
            <p>Add pooja essentials to your cart first to preview the checkout experience.</p>
            <Link to="/shop" className="btn btn-primary">
              Browse Products
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb" style={{ marginBottom: 10 }}>
            <Link to="/">Home</Link>
            <span>/</span>
            <Link to="/cart">Cart</Link>
            <span>/</span>
            <span className="current">Checkout</span>
          </div>
          <h1>Checkout</h1>
          <p>Enter delivery details and preview our simulated payment selection flow.</p>
        </div>
      </section>

      <section className="section-sm">
        <div className="container">
          <div className="demo-note" style={{ marginBottom: 24, display: 'flex' }}>
            <ShieldAlert size={18} style={{ flexShrink: 0 }} />
            <span>
              <strong>Frontend Prototype Notice:</strong> No real payment gateway or backend order
              processing is connected. Submitting this form records a simulated order in{' '}
              <code>localStorage</code> for demonstration inside the Admin Dashboard.
            </span>
          </div>

          <form className="checkout-layout" onSubmit={handleSubmit} noValidate>
            <div style={{ display: 'grid', gap: 24 }}>
              {/* Delivery Details */}
              <div className="checkout-card">
                <h2>Customer &amp; Delivery Information</h2>
                <div className="checkout-form-grid">
                  <div className="form-field span-2">
                    <label htmlFor="fullName" className="form-label">
                      Full Name <span className="req">*</span>
                    </label>
                    <input
                      id="fullName"
                      name="fullName"
                      className={`form-input ${errors.fullName ? 'has-error' : ''}`}
                      value={form.fullName}
                      onChange={handleChange}
                      placeholder="e.g., Meera Krishnan"
                    />
                    {errors.fullName && <span className="form-error">{errors.fullName}</span>}
                  </div>

                  <div className="form-field">
                    <label htmlFor="mobile" className="form-label">
                      Mobile Number <span className="req">*</span>
                    </label>
                    <input
                      id="mobile"
                      name="mobile"
                      type="tel"
                      maxLength={10}
                      className={`form-input ${errors.mobile ? 'has-error' : ''}`}
                      value={form.mobile}
                      onChange={handleChange}
                      placeholder="10-digit mobile number"
                    />
                    {errors.mobile && <span className="form-error">{errors.mobile}</span>}
                  </div>

                  <div className="form-field">
                    <label htmlFor="email" className="form-label">
                      Email Address (Optional)
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      className={`form-input ${errors.email ? 'has-error' : ''}`}
                      value={form.email}
                      onChange={handleChange}
                      placeholder="name@example.com"
                    />
                    {errors.email && <span className="form-error">{errors.email}</span>}
                  </div>

                  <div className="form-field span-2">
                    <label htmlFor="street" className="form-label">
                      House Number &amp; Street <span className="req">*</span>
                    </label>
                    <input
                      id="street"
                      name="street"
                      className={`form-input ${errors.street ? 'has-error' : ''}`}
                      value={form.street}
                      onChange={handleChange}
                      placeholder="Flat / House No., Building, Street"
                    />
                    {errors.street && <span className="form-error">{errors.street}</span>}
                  </div>

                  <div className="form-field">
                    <label htmlFor="area" className="form-label">
                      Area / Locality <span className="req">*</span>
                    </label>
                    <input
                      id="area"
                      name="area"
                      className={`form-input ${errors.area ? 'has-error' : ''}`}
                      value={form.area}
                      onChange={handleChange}
                      placeholder="e.g., Indiranagar / Kothrud"
                    />
                    {errors.area && <span className="form-error">{errors.area}</span>}
                  </div>

                  <div className="form-field">
                    <label htmlFor="city" className="form-label">
                      City <span className="req">*</span>
                    </label>
                    <input
                      id="city"
                      name="city"
                      className={`form-input ${errors.city ? 'has-error' : ''}`}
                      value={form.city}
                      onChange={handleChange}
                      placeholder="e.g., Pune"
                    />
                    {errors.city && <span className="form-error">{errors.city}</span>}
                  </div>

                  <div className="form-field">
                    <label htmlFor="state" className="form-label">
                      State <span className="req">*</span>
                    </label>
                    <select
                      id="state"
                      name="state"
                      className={`form-select ${errors.state ? 'has-error' : ''}`}
                      value={form.state}
                      onChange={handleChange}
                    >
                      {INDIAN_STATES.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                    {errors.state && <span className="form-error">{errors.state}</span>}
                  </div>

                  <div className="form-field">
                    <label htmlFor="pinCode" className="form-label">
                      PIN Code <span className="req">*</span>
                    </label>
                    <input
                      id="pinCode"
                      name="pinCode"
                      type="text"
                      inputMode="numeric"
                      maxLength={6}
                      className={`form-input ${errors.pinCode ? 'has-error' : ''}`}
                      value={form.pinCode}
                      onChange={handleChange}
                      placeholder="6-digit PIN"
                    />
                    {errors.pinCode && <span className="form-error">{errors.pinCode}</span>}
                  </div>

                  <div className="form-field span-2">
                    <label htmlFor="instructions" className="form-label">
                      Delivery Instructions (Optional)
                    </label>
                    <textarea
                      id="instructions"
                      name="instructions"
                      className="form-textarea"
                      style={{ minHeight: 80 }}
                      value={form.instructions}
                      onChange={handleChange}
                      placeholder="Any landmark, gate instruction, or preferred delivery time note..."
                    />
                  </div>
                </div>
              </div>

              {/* Simulated Payment Selection */}
              <div className="checkout-card">
                <h2>Simulated Payment Method</h2>
                <p style={{ fontSize: 13.5, color: 'var(--ink-muted)', marginBottom: 6 }}>
                  Select a payment mode to preview how customers complete checkout. No financial
                  details are collected.
                </p>

                <div className="payment-options">
                  {PAYMENT_METHODS.map((pm) => {
                    const Icon = pm.icon;
                    const selected = paymentMethod === pm.id;
                    return (
                      <label
                        key={pm.id}
                        className={`payment-option ${selected ? 'selected' : ''}`}
                      >
                        <input
                          type="radio"
                          name="paymentMethod"
                          value={pm.id}
                          checked={selected}
                          onChange={() => setPaymentMethod(pm.id)}
                        />
                        <Icon size={20} color={selected ? 'var(--maroon)' : '#6b5e57'} style={{ marginTop: 2, flexShrink: 0 }} />
                        <div>
                          <strong>{pm.title}</strong>
                          <span>{pm.desc}</span>
                        </div>
                      </label>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Order Summary Sidebar */}
            <aside className="summary-card">
              <h2>Order Summary</h2>

              <div style={{ marginBottom: 16 }}>
                {cartItems.map(({ product, quantity, lineTotal }) => (
                  <div key={product.id} className="checkout-mini-item">
                    <img src={product.images[0]} alt={product.name} />
                    <div className="info">
                      <strong>{product.name}</strong>
                      <span>Qty: {quantity} × {formatINR(product.price)}</span>
                    </div>
                    <strong style={{ fontSize: 14 }}>{formatINR(lineTotal)}</strong>
                  </div>
                ))}
              </div>

              <div className="summary-lines">
                <div className="summary-line">
                  <span>Subtotal</span>
                  <strong>{formatINR(cartSubtotal)}</strong>
                </div>
                <div className="summary-line">
                  <span>Delivery Charges (placeholder)</span>
                  <strong>{deliveryCharge === 0 ? 'Free' : formatINR(deliveryCharge)}</strong>
                </div>
                <div className="summary-line total">
                  <span>Final Total</span>
                  <span>{formatINR(cartTotal)}</span>
                </div>
              </div>

              <button type="submit" className="btn btn-primary btn-lg btn-block">
                Place Demo Order ({formatINR(cartTotal)})
              </button>
              <Link
                to="/cart"
                className="btn btn-subtle btn-block"
                style={{ marginTop: 10 }}
              >
                Back to Cart
              </Link>
            </aside>
          </form>
        </div>
      </section>
    </div>
  );
}

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Clock, CheckCircle2, ChevronDown } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { Ornament } from '../components/common/Ornament';

const FAQS = [
  {
    q: 'Are the products, prices, and orders on this site live?',
    a: 'This is a frontend retail prototype built to demonstrate design and interactivity. All prices, inventory counts, ratings, payments, and orders are sample data stored locally in your browser.',
  },
  {
    q: 'How can I manage products and demo orders?',
    a: 'Open the Store Admin Demo from the account icon or footer link to add, edit, or delete products, upload local image previews, manage categories, adjust stock, and update demo order statuses.',
  },
  {
    q: 'Can delivery charges and store contact details be customized?',
    a: 'Yes. Configurable delivery charge and free-shipping threshold placeholders live inside the Admin Orders view, and contact placeholders can be updated before going live.',
  },
];

export function ContactPage() {
  const { showToast } = useStore();
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    subject: 'Product Inquiry',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const next = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = 'Please enter a message (at least 10 characters).';
    }
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setSubmitted(true);
    showToast('Inquiry submitted (demo confirmation)');
  };

  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb" style={{ marginBottom: 10 }}>
            <Link to="/">Home</Link>
            <span>/</span>
            <span className="current">Contact Us</span>
          </div>
          <h1>Get in Touch</h1>
          <p>
            Have a question about festival hampers, bulk gifting, or product care? Reach out using
            the placeholder contact details or demo inquiry form below.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="contact-grid">
            <aside className="contact-info-card bg-ornament-maroon">
              <div>
                <span className="eyebrow eyebrow-light" style={{ marginBottom: 8 }}>
                  Store Information (Placeholders)
                </span>
                <h2>Visit or Call Us</h2>
              </div>

              <div className="contact-detail-row">
                <span className="contact-detail-icon">
                  <Phone size={18} />
                </span>
                <div>
                  <strong>Phone Number</strong>
                  <span>+91 [00000 00000] (Placeholder)</span>
                </div>
              </div>

              <div className="contact-detail-row">
                <span className="contact-detail-icon">
                  <Mail size={18} />
                </span>
                <div>
                  <strong>Email Address</strong>
                  <span>hello@poojaitems-demo.example</span>
                </div>
              </div>

              <div className="contact-detail-row">
                <span className="contact-detail-icon">
                  <MapPin size={18} />
                </span>
                <div>
                  <strong>Store Address</strong>
                  <span>
                    [Shop No. / Building Name, Street Road, Area / Locality, City, State – 000000]
                  </span>
                </div>
              </div>

              <div className="contact-detail-row">
                <span className="contact-detail-icon">
                  <Clock size={18} />
                </span>
                <div>
                  <strong>Business Hours</strong>
                  <span>Monday – Sunday: 9:30 AM – 8:30 PM (Placeholder)</span>
                </div>
              </div>
            </aside>

            <div className="checkout-card">
              <h2>Send a Message</h2>

              {submitted ? (
                <div style={{ textAlign: 'center', padding: '32px 16px' }}>
                  <div
                    className="empty-state-icon"
                    style={{ background: 'var(--success-bg)', color: 'var(--success)', borderColor: 'transparent' }}
                  >
                    <CheckCircle2 size={28} />
                  </div>
                  <h3 style={{ fontSize: 26, color: 'var(--maroon-deep)', marginBottom: 8 }}>
                    Message Received (Demo)
                  </h3>
                  <p style={{ color: 'var(--ink-muted)', marginBottom: 20 }}>
                    Thank you, {form.name}. This contact form is a frontend demo—no email was actually transmitted.
                  </p>
                  <button
                    type="button"
                    className="btn btn-outline"
                    onClick={() => {
                      setSubmitted(false);
                      setForm({ name: '', phone: '', email: '', subject: 'Product Inquiry', message: '' });
                    }}
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="checkout-form-grid" noValidate>
                  <div className="form-field">
                    <label htmlFor="c-name" className="form-label">
                      Your Name <span className="req">*</span>
                    </label>
                    <input
                      id="c-name"
                      name="name"
                      className={`form-input ${errors.name ? 'has-error' : ''}`}
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Full name"
                    />
                    {errors.name && <span className="form-error">{errors.name}</span>}
                  </div>

                  <div className="form-field">
                    <label htmlFor="c-phone" className="form-label">
                      Phone Number (Optional)
                    </label>
                    <input
                      id="c-phone"
                      name="phone"
                      type="tel"
                      className="form-input"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+91 98XXXXXXXX"
                    />
                  </div>

                  <div className="form-field">
                    <label htmlFor="c-email" className="form-label">
                      Email Address <span className="req">*</span>
                    </label>
                    <input
                      id="c-email"
                      name="email"
                      type="email"
                      className={`form-input ${errors.email ? 'has-error' : ''}`}
                      value={form.email}
                      onChange={handleChange}
                      placeholder="name@example.com"
                    />
                    {errors.email && <span className="form-error">{errors.email}</span>}
                  </div>

                  <div className="form-field">
                    <label htmlFor="c-subject" className="form-label">
                      Topic
                    </label>
                    <select
                      id="c-subject"
                      name="subject"
                      className="form-select"
                      value={form.subject}
                      onChange={handleChange}
                    >
                      <option>Product Inquiry</option>
                      <option>Festival &amp; Bulk Gifting</option>
                      <option>Store Timing &amp; Location</option>
                      <option>General Feedback</option>
                    </select>
                  </div>

                  <div className="form-field span-2">
                    <label htmlFor="c-message" className="form-label">
                      Message <span className="req">*</span>
                    </label>
                    <textarea
                      id="c-message"
                      name="message"
                      className={`form-textarea ${errors.message ? 'has-error' : ''}`}
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Tell us how we can assist you..."
                    />
                    {errors.message && <span className="form-error">{errors.message}</span>}
                  </div>

                  <div className="span-2">
                    <button type="submit" className="btn btn-primary btn-lg">
                      Submit Inquiry (Demo)
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-ornament-cream">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Helpful Answers</span>
            <h2 className="section-title">Frequently Asked Questions</h2>
            <Ornament />
          </div>

          <div className="faq-list">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="faq-item">
                  <button
                    type="button"
                    className="faq-trigger"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      size={18}
                      style={{
                        transform: isOpen ? 'rotate(180deg)' : 'none',
                        transition: 'transform 200ms ease',
                        flexShrink: 0,
                      }}
                    />
                  </button>
                  {isOpen && <div className="faq-answer">{item.a}</div>}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}

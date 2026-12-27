import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ShieldCheck,
  Sparkles,
  Lock,
  ShoppingBag,
  Award,
  Mail,
  CheckCircle2,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { Ornament } from '../components/common/Ornament';
import { ProductCard } from '../components/shop/ProductCard';
import { RatingStars } from '../components/common/RatingStars';
import { DEMO_TESTIMONIALS } from '../data/testimonials';

const WHY_CHOOSE = [
  {
    icon: Award,
    title: 'Quality Pooja Products',
    text: 'Thoughtfully sourced brassware, ritual vessels, lamps, and daily essentials selected for lasting craftsmanship.',
  },
  {
    icon: Sparkles,
    title: 'Carefully Selected Collections',
    text: 'Harmonious assortments tailored for everyday morning prayers, housewarmings, and major Indian festivals.',
  },
  {
    icon: Lock,
    title: 'Secure Online Payments',
    text: 'Streamlined checkout supporting UPI, cards, net banking, and cash on delivery (simulated in this demo).',
  },
  {
    icon: ShoppingBag,
    title: 'Convenient Shopping',
    text: 'Effortless browsing across clear categories, transparent INR pricing, and quick doorstep-ready ordering.',
  },
];

export function HomePage() {
  const { categories, products, showToast } = useStore();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const bestSellers = products.filter((p) => p.bestSeller).slice(0, 8);

  const handleSubscribe = (e) => {
    e.preventDefault();
    const cleaned = email.trim();
    if (!cleaned || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) {
      showToast('Please enter a valid email address', 'error');
      return;
    }
    setSubscribed(true);
    setEmail('');
    showToast('Thank you for subscribing (demo confirmation)');
  };

  return (
    <div>
      {/* A. Hero Section */}
      <section className="hero">
        <img
          src="/images/hero-banner.jpg"
          alt="Traditional Indian pooja arrangement with brass kalash, lit diyas, marigolds, and incense"
          className="hero-bg"
        />
        <div className="hero-scrim" aria-hidden="true" />
        <div className="container">
          <div className="hero-content">
            <span className="hero-eyebrow">
              <Sparkles size={13} /> Traditional Indian Pooja Store
            </span>
            <h1 className="hero-title">Bring Home the Divine.</h1>
            <p className="hero-subtitle">
              Everything You Need for Your Sacred Moments. Curated brass lamps, daily ritual
              essentials, fragrant incense, and festive hampers delivered with grace.
            </p>
            <div className="hero-ctas">
              <Link to="/shop" className="btn btn-gold btn-lg">
                Explore Collection <ArrowRight size={17} />
              </Link>
              <Link to="/shop?sort=popular" className="btn btn-outline-light btn-lg">
                Shop Now
              </Link>
            </div>
            <div className="hero-trust-strip">
              <span className="hero-trust-item">
                <ShieldCheck size={16} /> Thoughtfully Curated Quality
              </span>
              <span className="hero-trust-item">
                <Sparkles size={16} /> Ready Festive Gifting
              </span>
              <span className="hero-trust-item">
                <Lock size={16} /> Transparent INR Pricing
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* B. Shop by Category */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Curated Collections</span>
            <h2 className="section-title">Shop by Category</h2>
            <Ornament />
            <p className="section-subtitle">
              Discover timeless essentials organized for your daily altar, sacred rituals, and
              cherished festive celebrations.
            </p>
          </div>

          <div className="category-grid">
            {categories.map((cat) => (
              <Link key={cat.id} to={`/shop?category=${cat.id}`} className="category-card">
                <div className="category-img-wrap">
                  <img src={cat.image} alt={cat.name} loading="lazy" />
                </div>
                <div className="category-info">
                  <h3>{cat.name}</h3>
                  <p>{cat.tagline}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* C. Best Sellers */}
      <section className="section bg-ornament-cream">
        <div className="container">
          <div className="section-header-split">
            <div>
              <span className="eyebrow" style={{ marginBottom: 8 }}>
                Customer Favourites (Sample Ratings)
              </span>
              <h2 className="section-title">Best Sellers</h2>
            </div>
            <Link to="/shop" className="btn btn-outline">
              View All Products <ArrowRight size={16} />
            </Link>
          </div>

          <div className="product-grid">
            {bestSellers.map((prod) => (
              <ProductCard key={prod.id} product={prod} />
            ))}
          </div>
        </div>
      </section>

      {/* D. Festival Specials Banner */}
      <section className="section">
        <div className="container">
          <div className="festival-banner">
            <img
              src="/images/festival-banner.jpg"
              alt="Festival brass diyas, marigold urli, and Ganesha idol on maroon silk"
              loading="lazy"
            />
            <div className="festival-scrim" aria-hidden="true" />
            <div className="festival-content">
              <span className="eyebrow eyebrow-light">
                <Sparkles size={13} /> Seasonal Edit
              </span>
              <h2>Festival Specials &amp; Gifting Hampers</h2>
              <p>
                Illuminate Diwali, Ganesh Chaturthi, Navratri, and Griha Pravesh gatherings with
                hand-hammered brass urlis, Lakshmi–Ganesha idols, diya sets, and heirloom velvet gift boxes.
              </p>
              <Link to="/shop?category=festival-specials" className="btn btn-gold btn-lg">
                Shop Festival Collection <ArrowRight size={17} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* E. Why Choose Us */}
      <section className="section bg-ornament-cream">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">The POOJA ITEMS Promise</span>
            <h2 className="section-title">Why Choose Us</h2>
            <Ornament />
          </div>

          <div className="features-grid">
            {WHY_CHOOSE.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="feature-card">
                  <div className="feature-icon">
                    <Icon size={24} strokeWidth={1.7} />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* F. Customer Testimonials (Clearly Labelled Demo) */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Demo Testimonials</span>
            <h2 className="section-title">Cherished in Homes Across India</h2>
            <Ornament />
            <p className="section-subtitle">
              Sample preview testimonials illustrating customer review presentation for the storefront demo.
            </p>
          </div>

          <div className="testimonials-grid">
            {DEMO_TESTIMONIALS.map((item) => (
              <article key={item.id} className="testimonial-card">
                <RatingStars rating={item.rating} showSampleTag />
                <p className="testimonial-quote">&ldquo;{item.quote}&rdquo;</p>
                <div className="testimonial-author">
                  <strong>{item.name}</strong>
                  <span>
                    {item.city} · {item.product}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* G. Newsletter Subscription */}
      <section className="newsletter-band bg-ornament-maroon">
        <div className="container">
          <div className="newsletter-inner">
            <span className="eyebrow eyebrow-light">
              <Mail size={13} /> Stay Connected
            </span>
            <h2>Receive Festive Updates &amp; New Arrivals</h2>
            <p>
              Join our mailing list for seasonal pooja checklists, gifting edits, and curated
              arrivals ahead of every auspicious occasion. (Demo form — no emails are sent.)
            </p>

            {subscribed ? (
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 10,
                  padding: '14px 24px',
                  borderRadius: 8,
                  background: 'rgba(126, 224, 165, 0.14)',
                  border: '1px solid rgba(126, 224, 165, 0.35)',
                  color: '#d9fce6',
                  fontSize: 14,
                }}
              >
                <CheckCircle2 size={18} />
                Thank you for subscribing! This is a demo confirmation.
              </div>
            ) : (
              <form className="newsletter-form" onSubmit={handleSubscribe} noValidate>
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <button type="submit" className="btn btn-gold">
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

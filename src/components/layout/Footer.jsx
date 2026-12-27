import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Clock, Instagram, Facebook, Share2 } from 'lucide-react';
import { Logo } from '../common/Logo';
import { useStore } from '../../context/StoreContext';

export function Footer() {
  const { categories } = useStore();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-about">
            <Link to="/" aria-label="POOJA ITEMS Home">
              <Logo light />
            </Link>
            <p>
              A trusted destination for traditional Indian pooja essentials, heirloom-inspired
              brassware, sacred lamps, fragrant incense, and thoughtfully curated festival collections.
            </p>
            <div className="footer-socials" aria-label="Social media placeholders">
              <a
                href="#instagram"
                className="footer-social-btn"
                aria-label="Instagram placeholder"
                onClick={(e) => e.preventDefault()}
              >
                <Instagram size={16} />
              </a>
              <a
                href="#facebook"
                className="footer-social-btn"
                aria-label="Facebook placeholder"
                onClick={(e) => e.preventDefault()}
              >
                <Facebook size={16} />
              </a>
              <a
                href="#share"
                className="footer-social-btn"
                aria-label="Share placeholder"
                onClick={(e) => e.preventDefault()}
              >
                <Share2 size={16} />
              </a>
            </div>
          </div>

          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul>
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/shop">Shop Collection</Link>
              </li>
              <li>
                <Link to="/about">About Us</Link>
              </li>
              <li>
                <Link to="/contact">Contact Us</Link>
              </li>
              <li>
                <Link to="/cart">Shopping Cart</Link>
              </li>
              <li>
                <Link to="/admin">Store Admin Demo</Link>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Categories</h4>
            <ul>
              {categories.slice(0, 6).map((cat) => (
                <li key={cat.id}>
                  <Link to={`/shop?category=${cat.id}`}>{cat.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h4>Store Contact</h4>
            <ul className="footer-contact-list">
              <li>
                <MapPin size={16} />
                <span>[Store Street Address, Area, City, State – PIN Code]</span>
              </li>
              <li>
                <Phone size={16} />
                <span>+91 [00000 00000]</span>
              </li>
              <li>
                <Mail size={16} />
                <span>hello@poojaitems-demo.example</span>
              </li>
              <li>
                <Clock size={16} />
                <span>Mon – Sun: 9:30 AM – 8:30 PM (Placeholder)</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} POOJA ITEMS. Demo retail storefront prototype.</p>
          <div className="payment-pills" aria-label="Supported payment method icons (demo)">
            <span className="payment-pill">UPI</span>
            <span className="payment-pill">RuPay</span>
            <span className="payment-pill">VISA</span>
            <span className="payment-pill">Mastercard</span>
            <span className="payment-pill">NetBanking</span>
            <span className="payment-pill">COD</span>
          </div>
        </div>

        <p className="footer-disclaimer">
          Note: This is a frontend e-commerce demonstration. Sample ratings, testimonials, prices,
          inventory, payments, and order records are simulated locally in your browser.
        </p>
      </div>
    </footer>
  );
}

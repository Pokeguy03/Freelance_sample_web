import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, ShieldCheck, HeartHandshake, ArrowRight } from 'lucide-react';
import { Ornament } from '../components/common/Ornament';

const PILLARS = [
  {
    icon: ShieldCheck,
    title: 'Thoughtful Quality',
    text: 'Every lamp, brass kalash, incense holder, and festive hamper is chosen with attention to material finish, stability, and enduring beauty.',
  },
  {
    icon: Sparkles,
    title: 'Rooted in Tradition',
    text: 'Our collections respect the calm symbolism and everyday rhythm of Indian home shrines—without clutter or gimmicks.',
  },
  {
    icon: HeartHandshake,
    title: 'Warm, Clear Experience',
    text: 'Transparent INR pricing, organized categories, and an uncluttered storefront make preparing for rituals calm and straightforward.',
  },
];

export function AboutPage() {
  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb" style={{ marginBottom: 10 }}>
            <Link to="/">Home</Link>
            <span>/</span>
            <span className="current">About Us</span>
          </div>
          <h1>About POOJA ITEMS</h1>
          <p>
            A thoughtfully designed destination for traditional Indian pooja essentials, sacred
            decor, and festival collections.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="about-split">
            <div className="about-image-frame">
              <img
                src="/images/about-craft.jpg"
                alt="Traditional brass kalash, lit diyas, marigolds, and incense arranged for pooja"
              />
            </div>

            <div style={{ display: 'grid', gap: 18 }}>
              <span className="eyebrow">Our Philosophy</span>
              <h2 className="section-title">Everything Sacred, Presented with Quiet Grace</h2>
              <p style={{ color: 'var(--ink-secondary)', lineHeight: 1.75 }}>
                At <strong>POOJA ITEMS</strong>, we believe preparing a home altar should feel
                serene, dignified, and reassuring. From the gleam of a traditional brass vilakku at
                dawn to the fragrance of sandalwood incense during evening aarti, each item plays a
                meaningful role in daily Indian households.
              </p>
              <p style={{ color: 'var(--ink-secondary)', lineHeight: 1.75 }}>
                This storefront concept brings together classic pooja essentials—brassware, lamps,
                kumkum and turmeric sets, incense, spiritual accessories, and ready-to-gift
                festival hampers—in one modern, easy-to-navigate retail experience.
              </p>
              <div className="demo-note">
                <span>
                  Note: Storefront copy is a presentation template. Real store history, sourcing
                  partners, and certifications can be customized before launch.
                </span>
              </div>
              <div style={{ marginTop: 6 }}>
                <Link to="/shop" className="btn btn-primary btn-lg">
                  Explore the Collection <ArrowRight size={17} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-ornament-cream">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">What Guides Us</span>
            <h2 className="section-title">Our Core Values</h2>
            <Ornament />
          </div>

          <div className="values-grid">
            {PILLARS.map((item) => {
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
    </div>
  );
}

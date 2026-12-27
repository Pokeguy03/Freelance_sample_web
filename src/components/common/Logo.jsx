import React from 'react';

export function Logo({ light = false }) {
  return (
    <span className={`brand-link ${light ? 'brand-light' : ''}`}>
      <span className="brand-mark" aria-hidden="true">
        <svg viewBox="0 0 40 40" width="38" height="38" fill="none">
          <circle cx="20" cy="20" r="18.2" stroke="currentColor" strokeWidth="1.2" opacity="0.55" />
          <circle cx="20" cy="20" r="14.8" stroke="currentColor" strokeWidth="0.7" opacity="0.35" />
          <path
            d="M20 7.5C20 7.5 16.2 12.6 16.2 15.8C16.2 18 17.9 19.6 20 19.6C22.1 19.6 23.8 18 23.8 15.8C23.8 12.6 20 7.5 20 7.5Z"
            fill="currentColor"
            opacity="0.95"
          />
          <path
            d="M9.5 22.8C12 27.2 15.8 29.2 20 29.2C24.2 29.2 28 27.2 30.5 22.8C27.2 24 23.7 24.4 20 24.4C16.3 24.4 12.8 24 9.5 22.8Z"
            fill="currentColor"
          />
          <path d="M13 31.2H27" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      </span>
      <span className="brand-text">
        <span className="brand-name">POOJA ITEMS</span>
        <span className="brand-sub">Sacred Essentials</span>
      </span>
    </span>
  );
}

import React, { useState } from 'react';
import { Sparkles, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useStore } from '../../context/StoreContext';
import { formatINR } from '../../utils/format';

export function AnnouncementBar() {
  const [visible, setVisible] = useState(true);
  const { settings } = useStore();

  if (!visible) return null;

  return (
    <div className="announcement-bar" role="region" aria-label="Store announcements">
      <div className="container announcement-inner">
        <p className="announcement-text">
          <Sparkles size={13} color="#dfc17b" aria-hidden="true" />
          <span>
            <strong>Festival Season Showcase:</strong> Complimentary delivery on demo orders above{' '}
            {formatINR(settings.freeDeliveryThreshold)} &nbsp;·&nbsp;{' '}
            <Link to="/shop?category=festival-specials" style={{ textDecoration: 'underline', color: '#dfc17b' }}>
              Explore Specials
            </Link>
          </span>
        </p>
        <button
          type="button"
          className="announcement-close"
          onClick={() => setVisible(false)}
          aria-label="Close announcement bar"
        >
          <X size={15} />
        </button>
      </div>
    </div>
  );
}

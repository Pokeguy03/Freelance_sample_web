import React from 'react';
import { Star } from 'lucide-react';

export function RatingStars({ rating = 4.8, reviewCount, showSampleTag = false }) {
  const full = Math.floor(rating);
  const hasHalf = rating - full >= 0.25;

  return (
    <span className="rating-row" aria-label={`Sample rating ${rating} out of 5`}>
      <span className="rating-stars">
        {[1, 2, 3, 4, 5].map((i) => {
          const filled = i <= full || (i === full + 1 && hasHalf);
          return (
            <Star
              key={i}
              size={13}
              fill={filled ? 'currentColor' : 'none'}
              strokeWidth={1.8}
              opacity={filled ? 1 : 0.4}
            />
          );
        })}
      </span>
      <span className="rating-value">{Number(rating).toFixed(1)}</span>
      {typeof reviewCount === 'number' && reviewCount > 0 && (
        <span className="rating-count">({reviewCount})</span>
      )}
      {showSampleTag && <span className="sample-pill">Sample</span>}
    </span>
  );
}

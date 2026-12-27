import React from 'react';

export function Ornament() {
  return (
    <span className="ornament-divider" aria-hidden="true">
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <path
          d="M8 1L9.8 6.2L15 8L9.8 9.8L8 15L6.2 9.8L1 8L6.2 6.2L8 1Z"
          fill="currentColor"
        />
      </svg>
    </span>
  );
}

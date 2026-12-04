import React, { memo } from 'react';
import { Heart } from 'lucide-react';
import { useWishlist } from '../context/WishlistContext';

export const WishlistButton = memo(({ product, className = '', iconSize = 18 }) => {
  const { isInWishlist, toggleWishlist } = useWishlist();
  const active = isInWishlist(product.id);

  const handleClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={active ? "Remove from wishlist" : "Add to wishlist"}
      className={`p-2.5 rounded-full transition-[transform,background-color,color,border-color] duration-150 ease-out hover:scale-105 active:scale-90 flex items-center justify-center transform-gpu ${
        active
          ? 'bg-rose-50 text-rose-600 shadow-md border border-rose-200'
          : 'bg-white/95 text-charcoal/70 hover:text-charcoal hover:bg-white shadow-sm border border-luxury-border'
      } ${className}`}
    >
      <Heart
        size={iconSize}
        className={`transition-colors duration-200 ${
          active ? 'fill-rose-500 text-rose-500' : 'stroke-[1.8]'
        }`}
      />
    </button>
  );
});

WishlistButton.displayName = 'WishlistButton';

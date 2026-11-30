import React from 'react';
import { Heart } from 'lucide-react';
import { motion } from 'framer-motion';
import { useWishlist } from '../context/WishlistContext';

export const WishlistButton = ({ product, className = '', iconSize = 18 }) => {
  const { isInWishlist, toggleWishlist } = useWishlist();
  const active = isInWishlist(product.id);

  const handleClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
  };

  return (
    <motion.button
      whileTap={{ scale: 0.8 }}
      whileHover={{ scale: 1.1 }}
      onClick={handleClick}
      aria-label={active ? "Remove from wishlist" : "Add to wishlist"}
      className={`p-2.5 rounded-full transition-all duration-300 flex items-center justify-center ${
        active
          ? 'bg-rose-50 text-rose-600 shadow-md border border-rose-200'
          : 'bg-white/90 backdrop-blur-sm text-charcoal/70 hover:text-charcoal hover:bg-white shadow-sm border border-luxury-border'
      } ${className}`}
    >
      <Heart
        size={iconSize}
        className={`transition-colors duration-300 ${
          active ? 'fill-rose-500 text-rose-500' : 'stroke-[1.8]'
        }`}
      />
    </motion.button>
  );
};


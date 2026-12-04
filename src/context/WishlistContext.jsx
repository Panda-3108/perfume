import React, { createContext, useContext, useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { useCartActions } from './CartContext';
import { products } from '../data/products';

const productMap = new Map(products.map((p) => [p.id, p]));

const WishlistContext = createContext();

const WISHLIST_STORAGE_KEY = 'fragrance_hub_wishlist';

export const WishlistProvider = ({ children }) => {
  const [wishlistItems, setWishlistItems] = useState(() => {
    try {
      const saved = localStorage.getItem(WISHLIST_STORAGE_KEY);
      if (!saved) return [];
      const parsed = JSON.parse(saved);
      if (!Array.isArray(parsed)) return [];
      return parsed.map((item) => productMap.get(item.id) || item);
    } catch {
      return [];
    }
  });

  const { addToCart, showToast } = useCartActions();

  useEffect(() => {
    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlistItems));
    } catch (e) {
      console.error("Failed to persist wishlist", e);
    }
  }, [wishlistItems]);

  const wishlistIdSet = useMemo(
    () => new Set(wishlistItems.map(item => item.id)),
    [wishlistItems]
  );

  const wishlistIdSetRef = useRef(wishlistIdSet);
  useEffect(() => {
    wishlistIdSetRef.current = wishlistIdSet;
  }, [wishlistIdSet]);

  const isInWishlist = useCallback(
    (productId) => wishlistIdSet.has(productId),
    [wishlistIdSet]
  );

  const toggleWishlist = useCallback((product) => {
    const wasInWishlist = wishlistIdSetRef.current.has(product.id);
    setWishlistItems(prev => {
      const exists = prev.some(item => item.id === product.id);
      if (exists) {
        return prev.filter(item => item.id !== product.id);
      }
      return [...prev, product];
    });
    if (wasInWishlist) {
      showToast(`Removed ${product.name} from wishlist`, 'info');
    } else {
      showToast(`Saved ${product.name} to wishlist`);
    }
  }, [showToast]);

  const removeFromWishlist = useCallback((productId) => {
    setWishlistItems(prev => prev.filter(item => item.id !== productId));
    showToast('Removed from wishlist', 'info');
  }, [showToast]);

  const moveToCart = useCallback((product, size = 100) => {
    addToCart(product, size, 1, true);
    removeFromWishlist(product.id);
  }, [addToCart, removeFromWishlist]);

  const value = useMemo(() => ({
    wishlistItems,
    isInWishlist,
    toggleWishlist,
    removeFromWishlist,
    moveToCart,
    wishlistCount: wishlistItems.length
  }), [wishlistItems, isInWishlist, toggleWishlist, removeFromWishlist, moveToCart]);

  return (
    <WishlistContext.Provider value={value}>
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => {
  const context = useContext(WishlistContext);
  if (!context) {
    throw new Error('useWishlist must be used within a WishlistProvider');
  }
  return context;
};

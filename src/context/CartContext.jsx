import React, { createContext, useContext, useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { products } from '../data/products';

const productMap = new Map(products.map((p) => [p.id, p]));

const CartContext = createContext();
const CartActionsContext = createContext();
const ToastContext = createContext();

const CART_STORAGE_KEY = 'fragrance_hub_cart';
const COUPON_STORAGE_KEY = 'fragrance_hub_coupon';

export const VALID_COUPONS = {
  'FRAGRANCE20': { discountPercent: 20, description: '20% Off on entire luxury order' },
  'WELCOME10': { discountPercent: 10, description: '10% Off Welcome Voucher' },
  'SCENT500': { flatDiscount: 500, description: 'Flat ₹500 off on orders above ₹3,000' }
};

export const calculateSizePrice = (basePrice, size) => {
  if (size === 30) return Math.round(basePrice * 0.45);
  if (size === 50) return Math.round(basePrice * 0.65);
  if (size === 70 || size === 75 || size === 80) return Math.round(basePrice * 0.85);
  if (size === 100) return basePrice;
  if (size === 125 || size === 150) return Math.round(basePrice * 1.3);
  if (size === 200) return Math.round(basePrice * 1.6);
  return basePrice;
};

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      if (!saved) return [];
      const parsed = JSON.parse(saved);
      if (!Array.isArray(parsed)) return [];
      return parsed.map((item) => {
        const latestProduct = productMap.get(item.productId || item.product?.id);
        return latestProduct ? { ...item, product: latestProduct } : item;
      });
    } catch {
      return [];
    }
  });

  const [appliedCoupon, setAppliedCoupon] = useState(() => {
    try {
      const saved = localStorage.getItem(COUPON_STORAGE_KEY);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);
  const toastTimerRef = useRef(null);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch (e) {
      console.error("Failed to persist cart", e);
    }
  }, [cartItems]);

  useEffect(() => {
    try {
      if (appliedCoupon) {
        localStorage.setItem(COUPON_STORAGE_KEY, JSON.stringify(appliedCoupon));
      } else {
        localStorage.removeItem(COUPON_STORAGE_KEY);
      }
    } catch (e) {
      console.error("Failed to persist coupon", e);
    }
  }, [appliedCoupon]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const showToast = useCallback((message, type = 'success') => {
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    setToastMessage({ message, type, id: Date.now() });
    toastTimerRef.current = setTimeout(() => {
      setToastMessage(null);
      toastTimerRef.current = null;
    }, 3000);
  }, []);

  const addToCart = useCallback((product, selectedSize = 100, quantity = 1, openDrawer = true) => {
    const itemPrice = calculateSizePrice(product.price, selectedSize);
    const itemKey = `${product.id}-${selectedSize}`;

    setCartItems(prev => {
      const existingIndex = prev.findIndex(item => item.itemKey === itemKey);
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + quantity
        };
        return updated;
      }
      return [
        ...prev,
        {
          itemKey,
          productId: product.id,
          product,
          size: selectedSize,
          price: itemPrice,
          originalPrice: calculateSizePrice(product.originalPrice, selectedSize),
          quantity
        }
      ];
    });

    showToast(`Added ${product.name} (${selectedSize}ml) to cart`);
    if (openDrawer) {
      setIsCartOpen(true);
    }
  }, [showToast]);

  const removeFromCart = useCallback((itemKey) => {
    setCartItems(prev => prev.filter(item => item.itemKey !== itemKey));
    showToast("Item removed from cart", "info");
  }, [showToast]);

  const updateQuantity = useCallback((itemKey, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(itemKey);
      return;
    }
    setCartItems(prev =>
      prev.map(item =>
        item.itemKey === itemKey ? { ...item, quantity: newQuantity } : item
      )
    );
  }, [removeFromCart]);

  const clearCart = useCallback(() => {
    setCartItems([]);
    setAppliedCoupon(null);
  }, []);

  const applyCoupon = useCallback((code) => {
    const cleanCode = code.trim().toUpperCase();
    if (VALID_COUPONS[cleanCode]) {
      setAppliedCoupon({
        code: cleanCode,
        ...VALID_COUPONS[cleanCode]
      });
      showToast(`Coupon '${cleanCode}' applied successfully!`);
      return { success: true, message: `Applied ${cleanCode}` };
    }
    showToast("Invalid coupon code. Try FRAGRANCE20 or WELCOME10", "error");
    return { success: false, message: "Invalid coupon code" };
  }, [showToast]);

  const removeCoupon = useCallback(() => {
    setAppliedCoupon(null);
    showToast("Coupon removed", "info");
  }, [showToast]);

  const { subtotal, couponDiscount, deliveryFee, total, totalItemCount } = useMemo(() => {
    const sub = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);

    let discount = 0;
    if (appliedCoupon && sub > 0) {
      if (appliedCoupon.discountPercent) {
        discount = Math.round((sub * appliedCoupon.discountPercent) / 100);
      } else if (appliedCoupon.flatDiscount && sub >= 3000) {
        discount = appliedCoupon.flatDiscount;
      }
    }

    const delivery = sub === 0 || sub >= 2500 ? 0 : 150;
    const grandTotal = Math.max(0, sub - discount + delivery);
    const count = cartItems.reduce((sum, item) => sum + item.quantity, 0);

    return {
      subtotal: sub,
      couponDiscount: discount,
      deliveryFee: delivery,
      total: grandTotal,
      totalItemCount: count
    };
  }, [cartItems, appliedCoupon]);

  const actionsValue = useMemo(() => ({
    setIsCartOpen,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    applyCoupon,
    removeCoupon,
    showToast,
    calculateSizePrice
  }), [addToCart, updateQuantity, removeFromCart, clearCart, applyCoupon, removeCoupon, showToast]);

  const cartValue = useMemo(() => ({
    cartItems,
    isCartOpen,
    setIsCartOpen,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    appliedCoupon,
    applyCoupon,
    removeCoupon,
    subtotal,
    couponDiscount,
    deliveryFee,
    total,
    totalItemCount,
    showToast,
    calculateSizePrice
  }), [
    cartItems,
    isCartOpen,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    appliedCoupon,
    applyCoupon,
    removeCoupon,
    subtotal,
    couponDiscount,
    deliveryFee,
    total,
    totalItemCount,
    showToast
  ]);

  return (
    <CartActionsContext.Provider value={actionsValue}>
      <CartContext.Provider value={cartValue}>
        <ToastContext.Provider value={toastMessage}>
          {children}
        </ToastContext.Provider>
      </CartContext.Provider>
    </CartActionsContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
};

export const useCartActions = () => {
  const context = useContext(CartActionsContext);
  if (!context) {
    throw new Error("useCartActions must be used within a CartProvider");
  }
  return context;
};

export const useToast = () => useContext(ToastContext);

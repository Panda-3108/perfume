import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

const CART_STORAGE_KEY = 'fragrance_hub_cart';
const COUPON_STORAGE_KEY = 'fragrance_hub_coupon';

export const VALID_COUPONS = {
  'FRAGRANCE20': { discountPercent: 20, description: '20% Off on entire luxury order' },
  'WELCOME10': { discountPercent: 10, description: '10% Off Welcome Voucher' },
  'SCENT500': { flatDiscount: 500, description: 'Flat ₹500 off on orders above ₹3,000' }
};

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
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

  const showToast = (message, type = 'success') => {
    setToastMessage({ message, type, id: Date.now() });
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  const calculateSizePrice = (basePrice, size) => {
    if (size === 30) return Math.round(basePrice * 0.45);
    if (size === 50) return Math.round(basePrice * 0.65);
    if (size === 70 || size === 75 || size === 80) return Math.round(basePrice * 0.85);
    if (size === 100) return basePrice;
    if (size === 125 || size === 150) return Math.round(basePrice * 1.3);
    if (size === 200) return Math.round(basePrice * 1.6);
    return basePrice;
  };

  const addToCart = (product, selectedSize = 100, quantity = 1, openDrawer = true) => {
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
      } else {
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
      }
    });

    showToast(`Added ${product.name} (${selectedSize}ml) to cart`);
    if (openDrawer) {
      setIsCartOpen(true);
    }
  };

  const updateQuantity = (itemKey, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(itemKey);
      return;
    }
    setCartItems(prev =>
      prev.map(item =>
        item.itemKey === itemKey ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const removeFromCart = (itemKey) => {
    setCartItems(prev => prev.filter(item => item.itemKey !== itemKey));
    showToast("Item removed from cart", "info");
  };

  const clearCart = () => {
    setCartItems([]);
    setAppliedCoupon(null);
  };

  const applyCoupon = (code) => {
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
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    showToast("Coupon removed", "info");
  };

  // Calculations
  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  
  let couponDiscount = 0;
  if (appliedCoupon && subtotal > 0) {
    if (appliedCoupon.discountPercent) {
      couponDiscount = Math.round((subtotal * appliedCoupon.discountPercent) / 100);
    } else if (appliedCoupon.flatDiscount && subtotal >= 3000) {
      couponDiscount = appliedCoupon.flatDiscount;
    }
  }

  // Free delivery above ₹2500, or 0 if cart empty
  const deliveryFee = subtotal === 0 || subtotal >= 2500 ? 0 : 150;
  const total = Math.max(0, subtotal - couponDiscount + deliveryFee);
  const totalItemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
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
        toastMessage,
        showToast,
        calculateSizePrice
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
};


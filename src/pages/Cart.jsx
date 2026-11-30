import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { Link, useNavigate } from 'react-router-dom';
import { Plus, Minus, Trash2, ShoppingBag, ArrowRight, Tag, Sparkles, ShieldCheck } from 'lucide-react';

export const Cart = () => {
  const {
    cartItems,
    updateQuantity,
    removeFromCart,
    clearCart,
    subtotal,
    couponDiscount,
    deliveryFee,
    total,
    appliedCoupon,
    applyCoupon,
    removeCoupon
  } = useCart();

  const [couponInput, setCouponInput] = useState('');
  const navigate = useNavigate();

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    if (couponInput.trim()) {
      applyCoupon(couponInput);
      setCouponInput('');
    }
  };

  const freeDeliveryThreshold = 2500;
  const progressPercent = Math.min(100, Math.round((subtotal / freeDeliveryThreshold) * 100));
  const amountNeeded = Math.max(0, freeDeliveryThreshold - subtotal);

  if (cartItems.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="py-20 px-6 text-center bg-white rounded-3xl border border-luxury-border shadow-sm max-w-xl mx-auto space-y-4">
          <div className="w-20 h-20 rounded-full bg-beige/40 flex items-center justify-center text-gold mx-auto">
            <ShoppingBag className="w-10 h-10 stroke-[1.5]" />
          </div>
          <div>
            <h2 className="font-serif text-3xl font-bold text-charcoal mb-2">Your Shopping Bag is Empty</h2>
            <p className="text-sm text-charcoal/60 max-w-md mx-auto">
              You haven't added any luxury perfumes to your bag yet. Explore iconic fragrances and Arabic private blends across our marketplace.
            </p>
          </div>
          <div className="pt-2">
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-charcoal text-ivory hover:bg-gold rounded-full text-xs uppercase tracking-widest font-semibold transition-all shadow-md"
            >
              <span>Explore All Perfumes</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-16">
      <div className="flex items-center justify-between pb-6 border-b border-luxury-border mb-8">
        <div>
          <span className="text-xs uppercase font-bold tracking-widest text-gold block mb-1">
            Shopping Bag
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-charcoal">
            Review Your Order ({cartItems.length} items)
          </h1>
        </div>
        <button
          onClick={clearCart}
          className="text-xs text-rose-600 hover:underline font-semibold"
        >
          Clear All Items
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Cart Items List Column */}
        <div className="lg:col-span-8 space-y-4">
          {/* Free Delivery Bar */}
          <div className="p-4 bg-beige/30 border border-luxury-border rounded-2xl text-xs">
            {subtotal >= freeDeliveryThreshold ? (
              <div className="flex items-center gap-2 text-emerald-800 font-semibold">
                <Sparkles className="w-4 h-4 text-emerald-600" />
                <span>You have unlocked <strong>FREE Luxury Delivery</strong> on this order!</span>
              </div>
            ) : (
              <div>
                <p className="text-charcoal/80 mb-2">
                  Add <strong>₹{amountNeeded.toLocaleString('en-IN')}</strong> more to unlock <strong>FREE Delivery</strong>
                </p>
                <div className="w-full h-2 bg-beige rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gold transition-all duration-300 rounded-full"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>
            )}
          </div>

          {/* Table / List of items */}
          <div className="space-y-3">
            {cartItems.map((item) => (
              <div
                key={item.itemKey}
                className="p-4 sm:p-5 bg-white rounded-2xl border border-luxury-border shadow-sm flex flex-col sm:flex-row items-center gap-4 sm:gap-6"
              >
                <img
                  src={item.product.image}
                  alt={item.product.name}
                  className="w-24 h-28 object-cover rounded-xl bg-ivory flex-shrink-0"
                />

                <div className="flex-1 text-center sm:text-left space-y-1">
                  <span className="text-[10px] uppercase font-bold tracking-widest text-gold">
                    {item.product.brand}
                  </span>
                  <Link
                    to={`/product/${item.product.id}`}
                    className="font-serif text-base font-bold text-charcoal hover:text-gold transition-colors block"
                  >
                    {item.product.name}
                  </Link>
                  <span className="text-xs text-charcoal/60 block">
                    Bottle Volume: <strong>{item.size}ml</strong> • Eau de Parfum
                  </span>
                  <span className="text-xs text-charcoal/50 block">
                    Unit Price: ₹{item.price.toLocaleString('en-IN')}
                  </span>
                </div>

                {/* Quantity and Line Total */}
                <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto pt-3 sm:pt-0 border-t sm:border-t-0 border-luxury-border">
                  <div className="flex items-center border border-luxury-border rounded-xl bg-ivory">
                    <button
                      onClick={() => updateQuantity(item.itemKey, item.quantity - 1)}
                      className="p-2 text-charcoal/70 hover:text-charcoal"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="px-3 text-xs font-bold text-charcoal">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.itemKey, item.quantity + 1)}
                      className="p-2 text-charcoal/70 hover:text-charcoal"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="text-right min-w-[90px]">
                    <span className="font-serif text-base sm:text-lg font-bold text-charcoal block">
                      ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                    </span>
                  </div>

                  <button
                    onClick={() => removeFromCart(item.itemKey)}
                    className="p-2 text-charcoal/40 hover:text-rose-600 transition-colors"
                    title="Remove item"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-2">
            <Link
              to="/shop"
              className="text-xs font-semibold uppercase tracking-wider text-charcoal hover:text-gold flex items-center gap-1"
            >
              <span>← Continue browsing more fragrances</span>
            </Link>
          </div>
        </div>

        {/* Order Summary Column */}
        <div className="lg:col-span-4 bg-white p-6 sm:p-8 rounded-3xl border border-luxury-border shadow-sm space-y-6 sticky top-28">
          <h3 className="font-serif text-xl font-bold text-charcoal pb-3 border-b border-luxury-border">
            Order Summary
          </h3>

          {/* Coupon Entry */}
          <div>
            <label className="text-xs uppercase font-bold tracking-wider text-charcoal block mb-2">
              Promo or Gift Voucher:
            </label>
            {appliedCoupon ? (
              <div className="flex items-center justify-between p-3 bg-gold/10 border border-gold/30 rounded-xl text-xs">
                <div className="flex items-center gap-2">
                  <Tag className="w-4 h-4 text-gold" />
                  <span><strong>{appliedCoupon.code}</strong> applied</span>
                </div>
                <button
                  onClick={removeCoupon}
                  className="text-xs text-rose-600 hover:underline font-semibold"
                >
                  Remove
                </button>
              </div>
            ) : (
              <form onSubmit={handleApplyCoupon} className="flex gap-2">
                <input
                  type="text"
                  placeholder="Code (e.g. FRAGRANCE20)"
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value)}
                  className="flex-1 px-3 py-2 text-xs border border-luxury-border rounded-xl focus:outline-none focus:border-gold uppercase"
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-charcoal text-ivory text-xs font-semibold rounded-xl hover:bg-gold transition-colors"
                >
                  Apply
                </button>
              </form>
            )}
            <span className="text-[11px] text-charcoal/50 block mt-1.5">
              Available promo codes: <strong>FRAGRANCE20</strong> (20% off), <strong>WELCOME10</strong> (10% off)
            </span>
          </div>

          {/* Price Breakdown */}
          <div className="space-y-2.5 text-xs text-charcoal/80 pt-2 border-t border-luxury-border">
            <div className="flex justify-between">
              <span>Subtotal ({cartItems.length} items)</span>
              <span className="font-semibold text-charcoal">₹{subtotal.toLocaleString('en-IN')}</span>
            </div>
            {couponDiscount > 0 && (
              <div className="flex justify-between text-emerald-700 font-semibold">
                <span>Voucher Savings</span>
                <span>-₹{couponDiscount.toLocaleString('en-IN')}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span>Delivery Charges</span>
              <span>
                {deliveryFee === 0 ? (
                  <span className="text-emerald-700 font-semibold uppercase">Free</span>
                ) : (
                  `₹${deliveryFee}`
                )}
              </span>
            </div>
            <div className="flex justify-between text-lg font-serif font-bold text-charcoal pt-3 border-t border-luxury-border">
              <span>Grand Total</span>
              <span className="font-sans font-bold text-charcoal">₹{total.toLocaleString('en-IN')}</span>
            </div>
          </div>

          {/* Proceed to Checkout */}
          <button
            onClick={() => navigate('/checkout')}
            className="w-full py-4 bg-charcoal hover:bg-gold text-ivory text-xs uppercase tracking-widest font-semibold rounded-2xl transition-all shadow-md flex items-center justify-center gap-2"
          >
            <span>Proceed to Checkout</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <div className="pt-2 flex items-center justify-center gap-2 text-xs text-charcoal/50">
            <ShieldCheck className="w-4 h-4 text-gold" />
            <span>Encrypted Demo Order Flow</span>
          </div>
        </div>
      </div>
    </div>
  );
};


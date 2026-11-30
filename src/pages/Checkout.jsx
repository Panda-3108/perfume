import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { Link, useNavigate } from 'react-router-dom';
import confetti from 'canvas-confetti';
import {
  ShieldCheck,
  CheckCircle2,
  CreditCard,
  Smartphone,
  Banknote,
  ArrowRight,
  Sparkles,
  ShoppingBag,
  ArrowLeft
} from 'lucide-react';

export const Checkout = () => {
  const { cartItems, subtotal, couponDiscount, deliveryFee, total, clearCart, appliedCoupon } = useCart();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    street: '',
    city: '',
    state: '',
    pincode: '',
    deliveryMethod: 'express',
    paymentMethod: 'upi',
    upiId: '',
    cardNumber: '',
    cardExpiry: '',
    cardCvv: '',
    notes: ''
  });

  const [orderSuccess, setOrderSuccess] = useState(false);
  const [placedOrder, setPlacedOrder] = useState(null);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required';
    if (!formData.email.trim() || !formData.email.includes('@')) newErrors.email = 'Valid email is required';
    if (!formData.phone.trim() || formData.phone.length < 10) newErrors.phone = 'Valid 10-digit phone number is required';
    if (!formData.street.trim()) newErrors.street = 'Street address is required';
    if (!formData.city.trim()) newErrors.city = 'City is required';
    if (!formData.pincode.trim() || formData.pincode.length < 6) newErrors.pincode = 'Valid 6-digit Pincode is required';
    return newErrors;
  };

  const handleSubmitOrder = (e) => {
    e.preventDefault();
    const formErrors = validateForm();
    if (Object.keys(formErrors).length > 0) {
      setErrors(formErrors);
      window.scrollTo({ top: 150, behavior: 'smooth' });
      return;
    }

    const orderNumber = `FH-${Math.floor(100000 + Math.random() * 900000)}`;
    const orderDetails = {
      orderNumber,
      date: new Date().toLocaleDateString('en-IN', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      }),
      customer: formData,
      items: [...cartItems],
      total,
      subtotal,
      couponDiscount,
      deliveryFee
    };

    setPlacedOrder(orderDetails);
    setOrderSuccess(true);
    clearCart();

    // Trigger celebration confetti
    try {
      confetti({
        particleCount: 120,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#C4A46A', '#171717', '#E8DDCB', '#FFD700']
      });
    } catch {
      // safe fallback
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (orderSuccess && placedOrder) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-luxury-border shadow-luxury text-center space-y-6">
          <div className="w-20 h-20 bg-emerald-50 border border-emerald-200 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-sm">
            <CheckCircle2 className="w-10 h-10 stroke-[2]" />
          </div>

          <div>
            <span className="text-xs uppercase font-bold tracking-widest text-gold block mb-1">
              Order Confirmed
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-charcoal">
              Thank You for Your Order!
            </h1>
            <p className="text-xs sm:text-sm text-charcoal/70 mt-2">
              Your demo luxury order <strong className="text-charcoal font-mono">{placedOrder.orderNumber}</strong> has been successfully registered.
            </p>
          </div>

          {/* Order Details Receipt Box */}
          <div className="p-6 bg-ivory rounded-2xl border border-luxury-border text-left space-y-4">
            <div className="flex justify-between items-center pb-3 border-b border-luxury-border text-xs">
              <span className="text-charcoal/60">Date: {placedOrder.date}</span>
              <span className="font-semibold text-charcoal">Payment Mode: {placedOrder.customer.paymentMethod.toUpperCase()}</span>
            </div>

            <div className="space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-charcoal">
                Ordered Fragrances:
              </h4>
              {placedOrder.items.map((item, idx) => (
                <div key={idx} className="flex justify-between items-center text-xs">
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-gold" />
                    <span className="font-medium text-charcoal">
                      {item.product.name} ({item.size}ml) × {item.quantity}
                    </span>
                  </div>
                  <span className="font-semibold text-charcoal">
                    ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-3 border-t border-luxury-border space-y-1.5 text-xs text-charcoal/70">
              <div className="flex justify-between">
                <span>Shipping Address:</span>
                <span className="text-charcoal font-medium text-right max-w-xs">
                  {placedOrder.customer.fullName}, {placedOrder.customer.street}, {placedOrder.customer.city} - {placedOrder.customer.pincode}
                </span>
              </div>
              <div className="flex justify-between text-base font-serif font-bold text-charcoal pt-2 border-t border-luxury-border/60">
                <span>Total Demo Amount:</span>
                <span className="font-sans font-bold">₹{placedOrder.total.toLocaleString('en-IN')}</span>
              </div>
            </div>
          </div>

          <div className="pt-4 flex flex-col sm:flex-row justify-center gap-3">
            <Link
              to="/shop"
              className="px-8 py-3.5 bg-charcoal text-ivory hover:bg-gold rounded-full text-xs uppercase tracking-widest font-semibold transition-all shadow-md"
            >
              Continue Exploring Fragrances
            </Link>
            <Link
              to="/"
              className="px-8 py-3.5 bg-ivory border border-luxury-border text-charcoal hover:border-gold rounded-full text-xs uppercase tracking-widest font-semibold transition-all"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center space-y-4">
        <h2 className="font-serif text-2xl font-bold text-charcoal">No Items to Checkout</h2>
        <p className="text-xs text-charcoal/60">Please add perfumes to your shopping bag before proceeding to checkout.</p>
        <Link to="/shop" className="inline-block px-6 py-2.5 bg-charcoal text-ivory text-xs rounded-full">
          Browse Shop
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-16">
      <div className="mb-8">
        <Link
          to="/cart"
          className="inline-flex items-center gap-1.5 text-xs uppercase font-semibold text-charcoal hover:text-gold mb-3 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Shopping Bag</span>
        </Link>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-charcoal">
          Express Luxury Checkout
        </h1>
        <p className="text-xs sm:text-sm text-charcoal/60 mt-1">
          Complete your delivery details below. Frontend demonstration mode — no actual payment transaction will be charged.
        </p>
      </div>

      <form onSubmit={handleSubmitOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left Columns: Delivery & Payment Details Form */}
        <div className="lg:col-span-8 space-y-8">
          
          {/* Section 1: Customer & Delivery Address */}
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-luxury-border shadow-sm space-y-5">
            <h3 className="font-serif text-xl font-bold text-charcoal pb-3 border-b border-luxury-border">
              1. Customer & Delivery Address
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs uppercase font-bold tracking-wider text-charcoal block mb-1.5">
                  Full Name *
                </label>
                <input
                  type="text"
                  name="fullName"
                  required
                  placeholder="e.g. Vikramaditya Rathore"
                  value={formData.fullName}
                  onChange={handleChange}
                  className={`w-full px-3.5 py-2.5 bg-ivory rounded-xl text-xs border ${
                    errors.fullName ? 'border-rose-500' : 'border-luxury-border'
                  } focus:outline-none focus:border-gold`}
                />
                {errors.fullName && <span className="text-[10px] text-rose-500 mt-1 block">{errors.fullName}</span>}
              </div>

              <div>
                <label className="text-xs uppercase font-bold tracking-wider text-charcoal block mb-1.5">
                  Email Address *
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="e.g. vikram@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  className={`w-full px-3.5 py-2.5 bg-ivory rounded-xl text-xs border ${
                    errors.email ? 'border-rose-500' : 'border-luxury-border'
                  } focus:outline-none focus:border-gold`}
                />
                {errors.email && <span className="text-[10px] text-rose-500 mt-1 block">{errors.email}</span>}
              </div>

              <div className="sm:col-span-2">
                <label className="text-xs uppercase font-bold tracking-wider text-charcoal block mb-1.5">
                  Phone Number (For Delivery Updates) *
                </label>
                <input
                  type="tel"
                  name="phone"
                  required
                  placeholder="e.g. 9876543210"
                  value={formData.phone}
                  onChange={handleChange}
                  className={`w-full px-3.5 py-2.5 bg-ivory rounded-xl text-xs border ${
                    errors.phone ? 'border-rose-500' : 'border-luxury-border'
                  } focus:outline-none focus:border-gold`}
                />
                {errors.phone && <span className="text-[10px] text-rose-500 mt-1 block">{errors.phone}</span>}
              </div>

              <div className="sm:col-span-2">
                <label className="text-xs uppercase font-bold tracking-wider text-charcoal block mb-1.5">
                  Street Address & Flat / House No. *
                </label>
                <input
                  type="text"
                  name="street"
                  required
                  placeholder="e.g. Penthouse 402, Royal Palms Avenue"
                  value={formData.street}
                  onChange={handleChange}
                  className={`w-full px-3.5 py-2.5 bg-ivory rounded-xl text-xs border ${
                    errors.street ? 'border-rose-500' : 'border-luxury-border'
                  } focus:outline-none focus:border-gold`}
                />
                {errors.street && <span className="text-[10px] text-rose-500 mt-1 block">{errors.street}</span>}
              </div>

              <div>
                <label className="text-xs uppercase font-bold tracking-wider text-charcoal block mb-1.5">
                  City *
                </label>
                <input
                  type="text"
                  name="city"
                  required
                  placeholder="e.g. Mumbai"
                  value={formData.city}
                  onChange={handleChange}
                  className={`w-full px-3.5 py-2.5 bg-ivory rounded-xl text-xs border ${
                    errors.city ? 'border-rose-500' : 'border-luxury-border'
                  } focus:outline-none focus:border-gold`}
                />
                {errors.city && <span className="text-[10px] text-rose-500 mt-1 block">{errors.city}</span>}
              </div>

              <div>
                <label className="text-xs uppercase font-bold tracking-wider text-charcoal block mb-1.5">
                  Pincode *
                </label>
                <input
                  type="text"
                  name="pincode"
                  required
                  placeholder="e.g. 400001"
                  value={formData.pincode}
                  onChange={handleChange}
                  className={`w-full px-3.5 py-2.5 bg-ivory rounded-xl text-xs border ${
                    errors.pincode ? 'border-rose-500' : 'border-luxury-border'
                  } focus:outline-none focus:border-gold`}
                />
                {errors.pincode && <span className="text-[10px] text-rose-500 mt-1 block">{errors.pincode}</span>}
              </div>
            </div>
          </div>

          {/* Section 2: Delivery Speed Option */}
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-luxury-border shadow-sm space-y-4">
            <h3 className="font-serif text-xl font-bold text-charcoal pb-3 border-b border-luxury-border">
              2. Delivery Selection
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label
                className={`p-4 rounded-2xl border cursor-pointer transition-all flex items-start gap-3 ${
                  formData.deliveryMethod === 'express'
                    ? 'border-gold bg-gold/10'
                    : 'border-luxury-border bg-ivory hover:border-gold/50'
                }`}
              >
                <input
                  type="radio"
                  name="deliveryMethod"
                  value="express"
                  checked={formData.deliveryMethod === 'express'}
                  onChange={handleChange}
                  className="mt-1 accent-gold"
                />
                <div>
                  <span className="font-semibold text-xs text-charcoal block">Express Insured Courier (1-2 Days)</span>
                  <span className="text-[11px] text-charcoal/60 mt-0.5 block">
                    Temperature-controlled luxury vehicle dispatch
                  </span>
                  <span className="text-xs font-bold text-emerald-800 mt-1 block">Free on orders above ₹2,500</span>
                </div>
              </label>

              <label
                className={`p-4 rounded-2xl border cursor-pointer transition-all flex items-start gap-3 ${
                  formData.deliveryMethod === 'standard'
                    ? 'border-gold bg-gold/10'
                    : 'border-luxury-border bg-ivory hover:border-gold/50'
                }`}
              >
                <input
                  type="radio"
                  name="deliveryMethod"
                  value="standard"
                  checked={formData.deliveryMethod === 'standard'}
                  onChange={handleChange}
                  className="mt-1 accent-gold"
                />
                <div>
                  <span className="font-semibold text-xs text-charcoal block">Standard Surface (3-5 Days)</span>
                  <span className="text-[11px] text-charcoal/60 mt-0.5 block">
                    Eco-packaged secured parcel
                  </span>
                  <span className="text-xs font-bold text-emerald-800 mt-1 block">Free</span>
                </div>
              </label>
            </div>
          </div>

          {/* Section 3: Payment Selection UI (Frontend only) */}
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-luxury-border shadow-sm space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-luxury-border">
              <h3 className="font-serif text-xl font-bold text-charcoal">
                3. Payment Selection UI
              </h3>
              <span className="text-[11px] text-gold font-semibold uppercase tracking-wider">
                Demo Simulation
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <button
                type="button"
                onClick={() => setFormData(prev => ({ ...prev, paymentMethod: 'upi' }))}
                className={`p-4 rounded-2xl border text-center transition-all flex flex-col items-center justify-center gap-2 ${
                  formData.paymentMethod === 'upi'
                    ? 'border-gold bg-charcoal text-ivory shadow-md'
                    : 'border-luxury-border bg-ivory hover:bg-beige/30 text-charcoal'
                }`}
              >
                <Smartphone className="w-5 h-5 text-gold" />
                <span className="text-xs font-bold uppercase tracking-wider">UPI / QR</span>
                <span className="text-[10px] opacity-70">GPay, PhonePe, Paytm</span>
              </button>

              <button
                type="button"
                onClick={() => setFormData(prev => ({ ...prev, paymentMethod: 'card' }))}
                className={`p-4 rounded-2xl border text-center transition-all flex flex-col items-center justify-center gap-2 ${
                  formData.paymentMethod === 'card'
                    ? 'border-gold bg-charcoal text-ivory shadow-md'
                    : 'border-luxury-border bg-ivory hover:bg-beige/30 text-charcoal'
                }`}
              >
                <CreditCard className="w-5 h-5 text-gold" />
                <span className="text-xs font-bold uppercase tracking-wider">Credit / Debit Card</span>
                <span className="text-[10px] opacity-70">Visa, MC, Amex</span>
              </button>

              <button
                type="button"
                onClick={() => setFormData(prev => ({ ...prev, paymentMethod: 'cod' }))}
                className={`p-4 rounded-2xl border text-center transition-all flex flex-col items-center justify-center gap-2 ${
                  formData.paymentMethod === 'cod'
                    ? 'border-gold bg-charcoal text-ivory shadow-md'
                    : 'border-luxury-border bg-ivory hover:bg-beige/30 text-charcoal'
                }`}
              >
                <Banknote className="w-5 h-5 text-gold" />
                <span className="text-xs font-bold uppercase tracking-wider">Cash on Delivery</span>
                <span className="text-[10px] opacity-70">Pay on doorstep</span>
              </button>
            </div>

            {/* Simulated Payment Sub-Inputs */}
            {formData.paymentMethod === 'upi' && (
              <div className="p-4 bg-ivory rounded-2xl border border-luxury-border space-y-2">
                <label className="text-xs font-bold text-charcoal block">Enter Virtual Payment Address (UPI ID):</label>
                <input
                  type="text"
                  name="upiId"
                  placeholder="e.g. mobile@okaxis or user@upi"
                  value={formData.upiId}
                  onChange={handleChange}
                  className="w-full px-3.5 py-2 bg-white rounded-xl text-xs border border-luxury-border focus:outline-none focus:border-gold"
                />
              </div>
            )}

            {formData.paymentMethod === 'card' && (
              <div className="p-4 bg-ivory rounded-2xl border border-luxury-border space-y-3">
                <div>
                  <label className="text-xs font-bold text-charcoal block mb-1">Card Number (Demo):</label>
                  <input
                    type="text"
                    name="cardNumber"
                    placeholder="4532 •••• •••• 8892"
                    value={formData.cardNumber}
                    onChange={handleChange}
                    className="w-full px-3.5 py-2 bg-white rounded-xl text-xs border border-luxury-border focus:outline-none focus:border-gold"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-bold text-charcoal block mb-1">Valid Thru:</label>
                    <input
                      type="text"
                      name="cardExpiry"
                      placeholder="MM/YY"
                      value={formData.cardExpiry}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2 bg-white rounded-xl text-xs border border-luxury-border focus:outline-none focus:border-gold"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-charcoal block mb-1">CVV:</label>
                    <input
                      type="password"
                      maxLength="4"
                      name="cardCvv"
                      placeholder="•••"
                      value={formData.cardCvv}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2 bg-white rounded-xl text-xs border border-luxury-border focus:outline-none focus:border-gold"
                    />
                  </div>
                </div>
              </div>
            )}

            {formData.paymentMethod === 'cod' && (
              <div className="p-4 bg-amber-50/60 rounded-2xl border border-amber-200 text-xs text-amber-900 leading-relaxed">
                ✓ Cash on delivery selected. Please keep exact cash or UPI QR scan ready at the time of doorstep handoff.
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Order Summary & Confirm Button */}
        <div className="lg:col-span-4 bg-white p-6 sm:p-8 rounded-3xl border border-luxury-border shadow-sm space-y-6 sticky top-28">
          <h3 className="font-serif text-xl font-bold text-charcoal pb-3 border-b border-luxury-border">
            Order Review
          </h3>

          {/* Items Preview */}
          <div className="space-y-3 max-h-56 overflow-y-auto pr-1">
            {cartItems.map((item) => (
              <div key={item.itemKey} className="flex gap-3 items-center text-xs">
                <img
                  src={item.product.image}
                  alt={item.product.name}
                  className="w-12 h-14 object-cover rounded-lg bg-ivory flex-shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <span className="text-[10px] uppercase font-bold tracking-wider text-gold block">
                    {item.product.brand}
                  </span>
                  <h5 className="font-medium text-charcoal truncate">{item.product.name}</h5>
                  <span className="text-[11px] text-charcoal/50">
                    {item.size}ml × {item.quantity}
                  </span>
                </div>
                <span className="font-semibold text-charcoal">
                  ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                </span>
              </div>
            ))}
          </div>

          {/* Pricing Totals */}
          <div className="space-y-2 text-xs text-charcoal/70 pt-3 border-t border-luxury-border">
            <div className="flex justify-between">
              <span>Items Subtotal</span>
              <span className="font-semibold text-charcoal">₹{subtotal.toLocaleString('en-IN')}</span>
            </div>
            {couponDiscount > 0 && (
              <div className="flex justify-between text-emerald-700 font-semibold">
                <span>Voucher Savings ({appliedCoupon?.code})</span>
                <span>-₹{couponDiscount.toLocaleString('en-IN')}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span>Delivery Cost</span>
              <span className="text-emerald-700 font-semibold uppercase">
                {deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}
              </span>
            </div>
            <div className="flex justify-between text-base font-serif font-bold text-charcoal pt-3 border-t border-luxury-border">
              <span>Total Payable:</span>
              <span className="font-sans font-bold">₹{total.toLocaleString('en-IN')}</span>
            </div>
          </div>

          {/* Place Order Button */}
          <button
            type="submit"
            className="w-full py-4 bg-charcoal hover:bg-gold text-ivory text-xs uppercase tracking-widest font-semibold rounded-2xl shadow-lg transition-all flex items-center justify-center gap-2"
          >
            <span>Confirm & Place Demo Order</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <p className="text-[11px] text-center text-charcoal/50 leading-relaxed">
            By placing this order you agree to our demo terms. No actual currency transaction occurs.
          </p>
        </div>
      </form>
    </div>
  );
};


import React, { useState, memo } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Mail, ShieldCheck, Truck, RotateCcw, ArrowRight } from 'lucide-react';
import { useCartActions } from '../context/CartContext';

const CURRENT_YEAR = new Date().getFullYear();

export const Footer = memo(() => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const { showToast } = useCartActions();

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      showToast('Thank you for subscribing to Fragrance Hub newsletter!');
      setEmail('');
    }
  };

  return (
    <footer className="bg-charcoal text-ivory pt-16 pb-24 md:pb-12 border-t border-charcoal-light">
      {/* Trust Badges */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 border-b border-charcoal-light">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-center sm:text-left">
          <div className="flex items-center gap-4 justify-center sm:justify-start">
            <div className="w-12 h-12 rounded-2xl bg-charcoal-light flex items-center justify-center text-gold flex-shrink-0">
              <ShieldCheck className="w-6 h-6 stroke-[1.5]" />
            </div>
            <div>
              <h4 className="text-sm font-semibold uppercase tracking-wider text-ivory">100% Authentic Scents</h4>
              <p className="text-xs text-ivory/60 mt-0.5">Sourced from certified global fragrance distributors</p>
            </div>
          </div>

          <div className="flex items-center gap-4 justify-center sm:justify-start">
            <div className="w-12 h-12 rounded-2xl bg-charcoal-light flex items-center justify-center text-gold flex-shrink-0">
              <Truck className="w-6 h-6 stroke-[1.5]" />
            </div>
            <div>
              <h4 className="text-sm font-semibold uppercase tracking-wider text-ivory">Complimentary Delivery</h4>
              <p className="text-xs text-ivory/60 mt-0.5">Free luxury shipping on all orders over ₹2,500</p>
            </div>
          </div>

          <div className="flex items-center gap-4 justify-center sm:justify-start">
            <div className="w-12 h-12 rounded-2xl bg-charcoal-light flex items-center justify-center text-gold flex-shrink-0">
              <RotateCcw className="w-6 h-6 stroke-[1.5]" />
            </div>
            <div>
              <h4 className="text-sm font-semibold uppercase tracking-wider text-ivory">Seamless 7-Day Returns</h4>
              <p className="text-xs text-ivory/60 mt-0.5">Hassle-free guarantee on sealed collector bottles</p>
            </div>
          </div>

          <div className="flex items-center gap-4 justify-center sm:justify-start">
            <div className="w-12 h-12 rounded-2xl bg-charcoal-light flex items-center justify-center text-gold flex-shrink-0">
              <Sparkles className="w-6 h-6 stroke-[1.5]" />
            </div>
            <div>
              <h4 className="text-sm font-semibold uppercase tracking-wider text-ivory">Olfactory Concierge</h4>
              <p className="text-xs text-ivory/60 mt-0.5">Expert guidance via our interactive Mood & Quiz tools</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand Info & Newsletter */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="inline-block">
              <span className="font-serif text-2xl font-bold tracking-tight text-ivory hover:text-gold transition-colors">
                Fragrance Hub
              </span>
              <span className="text-[10px] uppercase tracking-[0.25em] text-gold font-semibold block">
                Find Your Signature Scent
              </span>
            </Link>
            <p className="text-xs text-ivory/70 leading-relaxed max-w-sm">
              A multi-brand perfume marketplace where users can discover, compare, explore and shop iconic fragrances from the world's most loved perfume houses in one place.
            </p>

            {/* Newsletter */}
            <div className="pt-2">
              <h5 className="text-xs font-semibold uppercase tracking-widest text-gold mb-2">
                Join The Private Olfactory Club
              </h5>
              <p className="text-xs text-ivory/60 mb-3">
                Receive secret launches, fragrance layering guides, and 10% off your next purchase.
              </p>
              {subscribed ? (
                <div className="p-3 bg-gold/20 text-gold-light border border-gold/40 rounded-xl text-xs font-medium">
                  ✓ You are subscribed to Fragrance Hub updates. Welcome!
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex gap-2 max-w-md">
                  <div className="relative flex-1">
                    <Mail className="w-4 h-4 text-ivory/40 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email address..."
                      className="w-full pl-10 pr-4 py-2.5 bg-charcoal-light border border-charcoal-light rounded-xl text-xs text-ivory placeholder:text-ivory/40 focus:outline-none focus:border-gold"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-5 py-2.5 bg-gold hover:bg-gold-light text-charcoal font-semibold text-xs rounded-xl transition-colors flex items-center gap-1.5"
                  >
                    <span>Subscribe</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Scent Categories */}
          <div>
            <h5 className="text-xs font-bold uppercase tracking-widest text-gold mb-4">
              Explore Collections
            </h5>
            <ul className="space-y-2.5 text-xs text-ivory/70">
              <li>
                <Link to="/shop?gender=Men" className="hover:text-gold transition-colors">
                  Men's Perfumes
                </Link>
              </li>
              <li>
                <Link to="/shop?gender=Women" className="hover:text-gold transition-colors">
                  Women's Perfumes
                </Link>
              </li>
              <li>
                <Link to="/shop?gender=Unisex" className="hover:text-gold transition-colors">
                  Unisex Fragrances
                </Link>
              </li>
              <li>
                <Link to="/shop?category=Luxury" className="hover:text-gold transition-colors">
                  Luxury Private Blends
                </Link>
              </li>
              <li>
                <Link to="/shop?category=Arabic" className="hover:text-gold transition-colors">
                  Arabic & Oriental Oud
                </Link>
              </li>
              <li>
                <Link to="/shop?family=Fresh" className="hover:text-gold transition-colors">
                  Fresh Aquatic Scents
                </Link>
              </li>
            </ul>
          </div>

          {/* Fragrance Discovery Tools */}
          <div>
            <h5 className="text-xs font-bold uppercase tracking-widest text-gold mb-4">
              Discovery Tools
            </h5>
            <ul className="space-y-2.5 text-xs text-ivory/70">
              <li>
                <Link to="/mood-finder" className="hover:text-gold transition-colors flex items-center gap-1">
                  <span>Shop by Mood</span>
                  <span className="text-[9px] bg-gold/20 text-gold px-1.5 py-0.5 rounded">Signature</span>
                </Link>
              </li>
              <li>
                <Link to="/quiz" className="hover:text-gold transition-colors">
                  Fragrance Match Quiz
                </Link>
              </li>
              <li>
                <Link to="/brands" className="hover:text-gold transition-colors">
                  Iconic Brands Directory
                </Link>
              </li>
              <li>
                <Link to="/shop?special=bestseller" className="hover:text-gold transition-colors">
                  Trending & Best Sellers
                </Link>
              </li>
              <li>
                <Link to="/shop?special=newArrival" className="hover:text-gold transition-colors">
                  2026 New Launches
                </Link>
              </li>
              <li>
                <Link to="/wishlist" className="hover:text-gold transition-colors">
                  Your Saved Fragrances
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Care & About */}
          <div>
            <h5 className="text-xs font-bold uppercase tracking-widest text-gold mb-4">
              Customer Support
            </h5>
            <ul className="space-y-2.5 text-xs text-ivory/70">
              <li>
                <Link to="/about" className="hover:text-gold transition-colors">
                  About Fragrance Hub
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-gold transition-colors">
                  Contact & Concierge
                </Link>
              </li>
              <li>
                <Link to="/contact#faq" className="hover:text-gold transition-colors">
                  Shipping & Return FAQs
                </Link>
              </li>
              <li>
                <Link to="/cart" className="hover:text-gold transition-colors">
                  Shopping Bag
                </Link>
              </li>
              <li>
                <Link to="/checkout" className="hover:text-gold transition-colors">
                  Express Checkout
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Disclaimer & Legal Notice */}
        <div className="mt-12 pt-8 border-t border-charcoal-light/60 space-y-3">
          <p className="text-[11px] text-ivory/50 leading-relaxed">
            <strong>Trademark & Brand Notice:</strong> All brand names, perfume titles, trademarks, and associated imagery are the intellectual property of their respective creators and fashion houses (including Christian Dior, Chanel, Yves Saint Laurent, Tom Ford, Creed, Versace, Giorgio Armani, Paco Rabanne, Carolina Herrera, Burberry, Lattafa, Rasasi, Ajmal, and others). Fragrance Hub is an independent, non-affiliated multi-brand discovery marketplace platform. All prices and data presented are for demonstration and catalog exploration purposes.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-between text-[11px] text-ivory/40 gap-2 pt-2">
            <span>© {CURRENT_YEAR} Fragrance Hub. All rights reserved. Crafted with passion for fine perfumery.</span>
            <div className="flex items-center gap-4">
              <span>Privacy Policy</span>
              <span>•</span>
              <span>Terms of Service</span>
              <span>•</span>
              <span>Demo E-Commerce Experience</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
});

Footer.displayName = 'Footer';

import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';

import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { Toast } from './components/Toast';
import { ScrollToTop } from './components/ScrollToTop';
import SmoothScroll from './components/SmoothScroll';

import { Home } from './pages/Home';

const Shop = lazy(() => import('./pages/Shop').then((m) => ({ default: m.Shop })));
const Brands = lazy(() => import('./pages/Brands').then((m) => ({ default: m.Brands })));
const BrandDetails = lazy(() => import('./pages/BrandDetails').then((m) => ({ default: m.BrandDetails })));
const ProductDetails = lazy(() => import('./pages/ProductDetails').then((m) => ({ default: m.ProductDetails })));
const MoodFinder = lazy(() => import('./pages/MoodFinder').then((m) => ({ default: m.MoodFinder })));
const FragranceQuiz = lazy(() => import('./pages/FragranceQuiz').then((m) => ({ default: m.FragranceQuiz })));
const Wishlist = lazy(() => import('./pages/Wishlist').then((m) => ({ default: m.Wishlist })));
const Cart = lazy(() => import('./pages/Cart').then((m) => ({ default: m.Cart })));
const Checkout = lazy(() => import('./pages/Checkout').then((m) => ({ default: m.Checkout })));
const About = lazy(() => import('./pages/About').then((m) => ({ default: m.About })));
const Contact = lazy(() => import('./pages/Contact').then((m) => ({ default: m.Contact })));

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <SmoothScroll>
          <CartProvider>
            <WishlistProvider>
              <div className="min-h-screen flex flex-col bg-ivory text-charcoal font-sans antialiased">
                <ScrollToTop />
                <Navbar />

                <main className="flex-1">
                  <Suspense fallback={<div className="min-h-[75vh]" aria-hidden="true" />}>
                    <Routes>
                      <Route path="/" element={<Home />} />
                      <Route path="/shop" element={<Shop />} />
                      <Route path="/brands" element={<Brands />} />
                      <Route path="/brand/:brandId" element={<BrandDetails />} />
                      <Route path="/product/:productId" element={<ProductDetails />} />
                      <Route path="/mood-finder" element={<MoodFinder />} />
                      <Route path="/quiz" element={<FragranceQuiz />} />
                      <Route path="/wishlist" element={<Wishlist />} />
                      <Route path="/cart" element={<Cart />} />
                      <Route path="/checkout" element={<Checkout />} />
                      <Route path="/about" element={<About />} />
                      <Route path="/contact" element={<Contact />} />
                    </Routes>
                  </Suspense>
                </main>

                <Footer />
                <CartDrawer />
                <Toast />
              </div>
            </WishlistProvider>
          </CartProvider>
        </SmoothScroll>
      </BrowserRouter>
    </MotionConfig>
  );
}

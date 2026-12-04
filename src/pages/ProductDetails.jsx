import React, { useState, useEffect, useMemo } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { products } from '../data/products';
import { useCartActions } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useLenis } from '../context/LenisContext';
import { ProductCard } from '../components/ProductCard';
import { motion } from 'framer-motion';
import {
  Star,
  ShoppingBag,
  Heart,
  Truck,
  ShieldCheck,
  RotateCcw,
  ChevronRight,
  Plus,
  Minus,
  Zap
} from 'lucide-react';

const reveal = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06 } }
};

export const ProductDetails = () => {
  const { productId } = useParams();
  const navigate = useNavigate();
  const lenisRef = useLenis();
  const { addToCart, calculateSizePrice } = useCartActions();
  const { isInWishlist, toggleWishlist } = useWishlist();

  const product = useMemo(
    () => products.find(p => p.id === productId) || products[0],
    [productId]
  );

  const [prevProductId, setPrevProductId] = useState(product.id);
  const [selectedSize, setSelectedSize] = useState(product.sizes?.[0] || 100);
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(product.image);
  const [activeTab, setActiveTab] = useState('pyramid');

  if (prevProductId !== product.id) {
    setPrevProductId(product.id);
    setSelectedImage(product.image);
    setSelectedSize(product.sizes?.[0] || 100);
    setQuantity(1);
  }

  useEffect(() => {
    const lenis = lenisRef?.current;
    if (lenis) {
      lenis.scrollTo(0, { immediate: true, force: true });
    } else {
      window.scrollTo(0, 0);
    }
  }, [productId, lenisRef]);

  const currentPrice = calculateSizePrice(product.price, selectedSize);
  const currentOriginalPrice = calculateSizePrice(product.originalPrice, selectedSize);
  const discount = Math.round(((currentOriginalPrice - currentPrice) / currentOriginalPrice) * 100);
  const isWishlisted = isInWishlist(product.id);

  const handleAddToCart = () => {
    addToCart(product, selectedSize, quantity, true);
  };

  const handleBuyNow = () => {
    addToCart(product, selectedSize, quantity, false);
    navigate('/checkout');
  };

  const brandProducts = useMemo(() => (
    products
      .filter(p => p.id !== product.id && p.brand === product.brand)
      .slice(0, 4)
  ), [product.id, product.brand]);

  const similarProducts = useMemo(() => (
    products
      .filter(p => p.id !== product.id && p.brand !== product.brand && (p.fragranceFamily === product.fragranceFamily || p.gender === product.gender))
      .slice(0, 4)
  ), [product.id, product.brand, product.fragranceFamily, product.gender]);

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={stagger}
      className="space-y-16 pb-24 lg:pb-16 pt-4 sm:pt-8"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Breadcrumb Navigation */}
        <motion.nav variants={reveal} className="flex items-center gap-2 text-xs text-charcoal/50 mb-8 overflow-x-auto whitespace-nowrap pb-1">
          <Link to="/" className="hover:text-gold transition-colors">Home</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link to="/shop" className="hover:text-gold transition-colors">Shop</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link to={`/brand/${product.brandId}`} className="hover:text-gold transition-colors">{product.brand}</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-charcoal font-medium truncate max-w-xs">{product.name}</span>
        </motion.nav>

        {/* Product Master Showcase Grid */}
        <motion.div variants={stagger} className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">

          {/* Left Column: Image Gallery */}
          <motion.div variants={reveal} className="lg:col-span-6 space-y-4">
            <div className="relative aspect-[3/4] sm:aspect-square rounded-3xl overflow-hidden bg-white border border-luxury-border shadow-md flex items-center justify-center p-4">
              <motion.img
                initial={{ opacity: 0, scale: 1.02 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                key={selectedImage}
                src={selectedImage}
                alt={product.name}
                decoding="async"
                className="w-full h-full object-cover rounded-2xl transform-gpu hover:scale-105 transition-transform duration-500 ease-out"
              />
              {product.bestseller && (
                <span className="absolute top-4 left-4 px-3 py-1 bg-charcoal text-ivory text-xs uppercase font-bold tracking-wider rounded-full shadow-md">
                  Bestseller
                </span>
              )}
              {product.newArrival && (
                <span className="absolute top-4 left-4 px-3 py-1 bg-gold text-white text-xs uppercase font-bold tracking-wider rounded-full shadow-md">
                  New Arrival
                </span>
              )}
            </div>

            {/* Thumbnail Gallery */}
            {product.images && product.images.length > 1 && (
              <div className="flex gap-3 overflow-x-auto pb-2">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImage(img)}
                      className={`w-20 h-24 rounded-xl overflow-hidden border-2 transition-[transform,opacity,border-color] duration-200 flex-shrink-0 bg-white transform-gpu ${
                      selectedImage === img
                        ? 'border-gold shadow-md scale-[1.03]'
                        : 'border-luxury-border opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="" decoding="async" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}

            {/* Trust highlights */}
            <div className="grid grid-cols-3 gap-3 pt-4 border-t border-luxury-border text-center">
              <div className="p-3 bg-white rounded-xl border border-luxury-border">
                <ShieldCheck className="w-5 h-5 text-gold mx-auto mb-1 stroke-[1.8]" />
                <span className="text-[11px] font-semibold text-charcoal block">100% Authentic</span>
                <span className="text-[10px] text-charcoal/50">Factory Sealed</span>
              </div>
              <div className="p-3 bg-white rounded-xl border border-luxury-border">
                <Truck className="w-5 h-5 text-gold mx-auto mb-1 stroke-[1.8]" />
                <span className="text-[11px] font-semibold text-charcoal block">Luxury Shipping</span>
                <span className="text-[10px] text-charcoal/50">Insured Dispatch</span>
              </div>
              <div className="p-3 bg-white rounded-xl border border-luxury-border">
                <RotateCcw className="w-5 h-5 text-gold mx-auto mb-1 stroke-[1.8]" />
                <span className="text-[11px] font-semibold text-charcoal block">7-Day Guarantee</span>
                <span className="text-[10px] text-charcoal/50">Easy Exchange</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Product Info & Purchase Options */}
          <motion.div variants={reveal} className="lg:col-span-6 space-y-6">
            <div>
              <div className="flex items-center justify-between">
                <Link
                  to={`/brand/${product.brandId}`}
                  className="text-xs font-bold uppercase tracking-widest text-gold hover:text-charcoal transition-colors"
                >
                  {product.brand}
                </Link>
                <span className="text-xs px-3 py-1 bg-beige/50 text-charcoal rounded-full font-medium">
                  {product.gender} • {product.category}
                </span>
              </div>

              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-charcoal mt-2 leading-tight">
                {product.name}
              </h1>

              {/* Rating & Reviews */}
              <div className="flex items-center gap-3 mt-3">
                <div className="flex items-center gap-1 bg-amber-50 px-2.5 py-1 rounded-lg border border-amber-200">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-500" />
                  <span className="text-xs font-bold text-charcoal">{product.rating}</span>
                </div>
                <span className="text-xs text-charcoal/60">
                  Based on <strong>{product.reviews.toLocaleString()}</strong> verified fragrance enthusiast reviews
                </span>
              </div>
            </div>

            {/* Price Box */}
            <div className="p-5 bg-white rounded-2xl border border-luxury-border shadow-sm">
              <div className="flex items-baseline gap-3">
                <span className="font-serif text-3xl sm:text-4xl font-bold text-charcoal">
                  ₹{currentPrice.toLocaleString('en-IN')}
                </span>
                {currentOriginalPrice > currentPrice && (
                  <>
                    <span className="text-sm text-charcoal/40 line-through">
                      ₹{currentOriginalPrice.toLocaleString('en-IN')}
                    </span>
                    <span className="px-2 py-0.5 text-xs font-bold text-emerald-800 bg-emerald-50 rounded border border-emerald-200">
                      SAVE {discount}%
                    </span>
                  </>
                )}
              </div>
              <p className="text-[11px] text-charcoal/50 mt-1">
                Inclusive of all taxes. Free express luxury delivery eligible on this item.
              </p>
            </div>

            {/* Description */}
            <p className="text-sm text-charcoal/80 leading-relaxed font-light">
              {product.description}
            </p>

            {/* Size Selector */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs uppercase font-bold tracking-wider text-charcoal">
                  Select Size (Volume)
                </label>
                <span className="text-xs text-charcoal/60 font-medium">
                  Currently selected: <strong>{selectedSize}ml</strong>
                </span>
              </div>

              <div className="flex flex-wrap gap-2.5">
                {product.sizes?.map((size) => {
                  const sizePrice = calculateSizePrice(product.price, size);
                  const isSelected = selectedSize === size;
                  return (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-4 py-2.5 rounded-xl border text-left transition-colors duration-200 ${
                        isSelected
                          ? 'bg-charcoal text-ivory border-charcoal shadow-sm'
                          : 'bg-white hover:bg-ivory border-luxury-border text-charcoal hover:border-gold'
                      }`}
                    >
                      <span className="font-semibold text-xs block">{size} ml</span>
                      <span className="text-[10px] opacity-70 block">
                        ₹{sizePrice.toLocaleString('en-IN')}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity Selector */}
            <div className="flex items-center gap-4 pt-2">
              <span className="text-xs uppercase font-bold tracking-wider text-charcoal">
                Quantity:
              </span>
              <div className="flex items-center border border-luxury-border rounded-xl bg-white">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-2.5 text-charcoal/70 hover:text-charcoal transition-colors"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="px-4 text-xs font-bold text-charcoal">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="p-2.5 text-charcoal/70 hover:text-charcoal transition-colors"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Purchase Buttons */}
            <div className="space-y-3 pt-2">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  onClick={handleAddToCart}
                  className="w-full py-4 bg-charcoal hover:bg-gold text-ivory text-xs uppercase tracking-widest font-semibold rounded-2xl shadow-lg transition-colors duration-200 flex items-center justify-center gap-2 group"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Add to Bag</span>
                </button>

                <button
                  onClick={handleBuyNow}
                  className="w-full py-4 bg-gold hover:bg-gold-light text-charcoal text-xs uppercase tracking-widest font-semibold rounded-2xl shadow-md transition-colors duration-200 flex items-center justify-center gap-2"
                >
                  <Zap className="w-4 h-4 fill-charcoal" />
                  <span>Buy Now (Express)</span>
                </button>
              </div>

              <button
                onClick={() => toggleWishlist(product)}
                className={`w-full py-3 rounded-2xl border text-xs font-semibold uppercase tracking-wider transition-colors duration-200 flex items-center justify-center gap-2 ${
                  isWishlisted
                    ? 'border-rose-300 bg-rose-50 text-rose-600'
                    : 'border-luxury-border bg-white text-charcoal hover:border-gold'
                }`}
              >
                <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-rose-500 text-rose-500' : ''}`} />
                <span>{isWishlisted ? 'Saved in Wishlist' : 'Add to Wishlist'}</span>
              </button>
            </div>

            {/* Scent DNA Quick Indicators */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-4 border-t border-luxury-border text-center">
              <div className="p-3 bg-white rounded-xl border border-luxury-border">
                <span className="text-[10px] uppercase font-bold tracking-wider text-gold block">Family</span>
                <span className="text-xs font-semibold text-charcoal mt-0.5 block">{product.fragranceFamily}</span>
              </div>
              <div className="p-3 bg-white rounded-xl border border-luxury-border">
                <span className="text-[10px] uppercase font-bold tracking-wider text-gold block">Mood</span>
                <span className="text-xs font-semibold text-charcoal mt-0.5 block truncate">{product.mood}</span>
              </div>
              <div className="p-3 bg-white rounded-xl border border-luxury-border">
                <span className="text-[10px] uppercase font-bold tracking-wider text-gold block">Longevity</span>
                <span className="text-xs font-semibold text-charcoal mt-0.5 block">{product.longevity}</span>
              </div>
              <div className="p-3 bg-white rounded-xl border border-luxury-border">
                <span className="text-[10px] uppercase font-bold tracking-wider text-gold block">Sillage</span>
                <span className="text-xs font-semibold text-charcoal mt-0.5 block">{product.sillage}</span>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Detailed Tabbed Sections */}
        <motion.div variants={reveal} className="mt-16 sm:mt-24 bg-white rounded-3xl p-6 sm:p-10 border border-luxury-border shadow-sm">
          <div className="flex border-b border-luxury-border gap-6 sm:gap-8 mb-8 overflow-x-auto">
            <button
              onClick={() => setActiveTab('pyramid')}
              className={`pb-4 text-xs uppercase tracking-widest font-bold transition-colors relative ${
                activeTab === 'pyramid'
                  ? 'text-gold border-b-2 border-gold'
                  : 'text-charcoal/60 hover:text-charcoal'
              }`}
            >
              Olfactory Pyramid & Notes
            </button>
            <button
              onClick={() => setActiveTab('details')}
              className={`pb-4 text-xs uppercase tracking-widest font-bold transition-colors relative ${
                activeTab === 'details'
                  ? 'text-gold border-b-2 border-gold'
                  : 'text-charcoal/60 hover:text-charcoal'
              }`}
            >
              Occasions & Specifications
            </button>
            <button
              onClick={() => setActiveTab('reviews')}
              className={`pb-4 text-xs uppercase tracking-widest font-bold transition-colors relative ${
                activeTab === 'reviews'
                  ? 'text-gold border-b-2 border-gold'
                  : 'text-charcoal/60 hover:text-charcoal'
              }`}
            >
              Customer Reviews ({product.reviews})
            </button>
          </div>

          {activeTab === 'pyramid' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-6 bg-ivory rounded-2xl border border-luxury-border space-y-3">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-1 bg-emerald-100 text-emerald-800 text-[10px] font-bold uppercase tracking-wider rounded-md">
                    Top Notes
                  </span>
                  <span className="text-[10px] text-charcoal/50">0 - 30 Minutes</span>
                </div>
                <h4 className="font-serif text-lg font-bold text-charcoal">The First Impression</h4>
                <ul className="space-y-1.5 pt-1">
                  {product.topNotes?.map((note, idx) => (
                    <li key={idx} className="text-xs text-charcoal/80 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-gold" />
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-6 bg-ivory rounded-2xl border border-luxury-border space-y-3">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-1 bg-rose-100 text-rose-800 text-[10px] font-bold uppercase tracking-wider rounded-md">
                    Heart Notes
                  </span>
                  <span className="text-[10px] text-charcoal/50">1 - 4 Hours</span>
                </div>
                <h4 className="font-serif text-lg font-bold text-charcoal">The Central Character</h4>
                <ul className="space-y-1.5 pt-1">
                  {product.heartNotes?.map((note, idx) => (
                    <li key={idx} className="text-xs text-charcoal/80 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-gold" />
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-6 bg-ivory rounded-2xl border border-luxury-border space-y-3">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-1 bg-amber-100 text-amber-800 text-[10px] font-bold uppercase tracking-wider rounded-md">
                    Base Notes
                  </span>
                  <span className="text-[10px] text-charcoal/50">4 - 24+ Hours</span>
                </div>
                <h4 className="font-serif text-lg font-bold text-charcoal">The Lasting Foundation</h4>
                <ul className="space-y-1.5 pt-1">
                  {product.baseNotes?.map((note, idx) => (
                    <li key={idx} className="text-xs text-charcoal/80 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-gold" />
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {activeTab === 'details' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-xs">
              <div className="space-y-3">
                <div className="flex justify-between py-2 border-b border-luxury-border">
                  <span className="text-charcoal/60">Brand House</span>
                  <span className="font-semibold text-charcoal">{product.brand}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-luxury-border">
                  <span className="text-charcoal/60">Concentration</span>
                  <span className="font-semibold text-charcoal">Eau de Parfum (15-20% essence)</span>
                </div>
                <div className="flex justify-between py-2 border-b border-luxury-border">
                  <span className="text-charcoal/60">Best Occasions</span>
                  <span className="font-semibold text-charcoal">{product.occasion}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-luxury-border">
                  <span className="text-charcoal/60">Suitable Season</span>
                  <span className="font-semibold text-charcoal">{product.season || "All Seasons"}</span>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between py-2 border-b border-luxury-border">
                  <span className="text-charcoal/60">Longevity Rating</span>
                  <span className="font-semibold text-charcoal">{product.longevity}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-luxury-border">
                  <span className="text-charcoal/60">Sillage Projection</span>
                  <span className="font-semibold text-charcoal">{product.sillage}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-luxury-border">
                  <span className="text-charcoal/60">Available Sizes</span>
                  <span className="font-semibold text-charcoal">{product.sizes?.join('ml, ')}ml</span>
                </div>
                <div className="flex justify-between py-2 border-b border-luxury-border">
                  <span className="text-charcoal/60">Marketplace Verification</span>
                  <span className="font-semibold text-emerald-700">100% Quality Guaranteed</span>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'reviews' && (
            <div className="space-y-6">
              <div className="flex items-center gap-4 pb-6 border-b border-luxury-border">
                <div className="text-center">
                  <span className="font-serif text-4xl font-bold text-charcoal">{product.rating}</span>
                  <div className="flex text-amber-500 justify-center mt-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <span className="text-[11px] text-charcoal/50 block mt-1">{product.reviews} ratings</span>
                </div>
                <div className="border-l border-luxury-border pl-6 text-xs text-charcoal/70 leading-relaxed">
                  Over 96% of verified buyers recommend <strong>{product.name}</strong> for its exceptional performance, compliments, and signature bottle craftsmanship.
                </div>
              </div>

              <div className="space-y-4">
                <div className="p-4 bg-ivory rounded-xl border border-luxury-border/60 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="font-serif font-bold text-sm text-charcoal">Devansh K.</span>
                    <span className="text-[10px] text-charcoal/40">Verified Purchase</span>
                  </div>
                  <div className="flex text-amber-400 text-xs">★★★★★</div>
                  <p className="text-xs text-charcoal/80 leading-relaxed">
                    "Phenomenal projection and unmatched compliments. The opening is crisp and bright, but the drydown is where the true luxury shines. Lasts easily over 10 hours on my coat."
                  </p>
                </div>

                <div className="p-4 bg-ivory rounded-xl border border-luxury-border/60 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="font-serif font-bold text-sm text-charcoal">Meera S.</span>
                    <span className="text-[10px] text-charcoal/40">Verified Purchase</span>
                  </div>
                  <div className="flex text-amber-400 text-xs">★★★★★</div>
                  <p className="text-xs text-charcoal/80 leading-relaxed">
                    "Purchased as a gift after checking the notes breakdown. Fragrance Hub's notes pyramid made understanding the formulation so easy. Authentic and securely packaged."
                  </p>
                </div>
              </div>
            </div>
          )}
        </motion.div>

        {/* Related Perfumes from Same Brand */}
        {brandProducts.length > 0 && (
          <div className="mt-16 sm:mt-24 cv-auto">
            <div className="flex items-center justify-between mb-8">
              <div>
                <span className="text-xs uppercase font-bold tracking-widest text-gold block mb-1">
                  Brand Collection
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal">
                  More from {product.brand}
                </h3>
              </div>
              <Link
                to={`/brand/${product.brandId}`}
                className="text-xs font-semibold uppercase tracking-wider text-charcoal hover:text-gold transition-colors"
              >
                View Brand Catalog →
              </Link>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
              {brandProducts.map(p => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}

        {/* Similar Products from Other Brands */}
        {similarProducts.length > 0 && (
          <div className="mt-16 sm:mt-24 cv-auto">
            <div className="flex items-center justify-between mb-8">
              <div>
                <span className="text-xs uppercase font-bold tracking-widest text-gold block mb-1">
                  Olfactory Kinship
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal">
                  Similar Scents From Other Luxury Houses
                </h3>
              </div>
              <Link
                to={`/shop?family=${encodeURIComponent(product.fragranceFamily)}`}
                className="text-xs font-semibold uppercase tracking-wider text-charcoal hover:text-gold transition-colors"
              >
                Explore {product.fragranceFamily} Fragrances →
              </Link>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
              {similarProducts.map(p => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Sticky Bottom Purchase Bar on Mobile */}
      <div className="lg:hidden fixed bottom-14 inset-x-0 z-30 bg-white/[0.98] border-t border-luxury-border p-3 shadow-2xl flex items-center justify-between gap-3">
        <div>
          <span className="text-[10px] text-charcoal/50 block font-medium">Selected: {selectedSize}ml</span>
          <span className="font-serif text-lg font-bold text-charcoal">
            ₹{currentPrice.toLocaleString('en-IN')}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleAddToCart}
            className="px-4 py-2.5 bg-charcoal text-ivory text-xs font-semibold uppercase tracking-wider rounded-xl hover:bg-gold transition-colors flex items-center gap-1.5"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>Add</span>
          </button>
          <button
            onClick={handleBuyNow}
            className="px-4 py-2.5 bg-gold text-charcoal text-xs font-semibold uppercase tracking-wider rounded-xl hover:bg-gold-light transition-colors"
          >
            Buy Now
          </button>
        </div>
      </div>
    </motion.div>
  );
};

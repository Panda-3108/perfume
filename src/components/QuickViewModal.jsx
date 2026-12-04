import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Star, ShoppingBag, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCartActions } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

export const QuickViewModal = ({ product, isOpen, onClose }) => {
  const { addToCart, calculateSizePrice } = useCartActions();
  const { isInWishlist, toggleWishlist } = useWishlist();

  const [prevProductId, setPrevProductId] = useState(product?.id);
  const [selectedSize, setSelectedSize] = useState(product?.sizes?.[0] || 100);
  const [selectedImage, setSelectedImage] = useState(product?.image || '');

  if (product && product.id !== prevProductId) {
    setPrevProductId(product.id);
    setSelectedSize(product.sizes?.[0] || 100);
    setSelectedImage(product.image);
  }

  if (!product) return null;

  const price = calculateSizePrice(product.price, selectedSize);
  const originalPrice = calculateSizePrice(product.originalPrice, selectedSize);
  const discount = Math.round(((originalPrice - price) / originalPrice) * 100);
  const isWishlisted = isInWishlist(product.id);

  const handleAddToCart = () => {
    addToCart(product, selectedSize, 1, true);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 sm:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-charcoal/60"
          />

          <motion.div
            data-lenis-prevent
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-3xl bg-ivory rounded-2xl shadow-2xl overflow-hidden border border-luxury-border z-10 my-8 will-change-transform"
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-20 p-2 rounded-full bg-white/80 hover:bg-white text-charcoal shadow-sm transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-2">
              {/* Product Media */}
              <div className="p-6 bg-white flex flex-col justify-between border-b md:border-b-0 md:border-r border-luxury-border">
                <div className="relative aspect-square rounded-xl overflow-hidden bg-ivory flex items-center justify-center">
                  <img
                    src={selectedImage}
                    alt={product.name}
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                  {product.bestseller && (
                    <span className="absolute top-3 left-3 px-2.5 py-1 bg-gold text-white text-[11px] font-semibold tracking-wider uppercase rounded-full">
                      Bestseller
                    </span>
                  )}
                </div>

                {product.images && product.images.length > 1 && (
                  <div className="flex gap-2 mt-4">
                    {product.images.map((img, idx) => (
                      <button
                        key={idx}
                        onClick={() => setSelectedImage(img)}
                        className={`w-14 h-14 rounded-lg overflow-hidden border-2 transition-[transform,opacity,border-color] duration-200 ${
                          selectedImage === img ? 'border-gold scale-105' : 'border-transparent opacity-70'
                        }`}
                      >
                        <img src={img} alt="" decoding="async" className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Product Info */}
              <div className="p-6 md:p-8 flex flex-col justify-between space-y-5">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs uppercase tracking-widest text-gold font-bold">
                      {product.brand}
                    </span>
                    <span className="text-xs px-2.5 py-0.5 rounded-full bg-beige/60 text-charcoal font-medium">
                      {product.gender}
                    </span>
                  </div>

                  <h3 className="font-serif text-2xl font-semibold text-charcoal mt-1">
                    {product.name}
                  </h3>

                  {/* Rating */}
                  <div className="flex items-center gap-2 mt-2">
                    <div className="flex items-center gap-1 text-amber-500">
                      <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                      <span className="text-xs font-bold text-charcoal">{product.rating}</span>
                    </div>
                    <span className="text-xs text-charcoal/50">({product.reviews} customer reviews)</span>
                  </div>

                  {/* Pricing */}
                  <div className="flex items-baseline gap-3 mt-3">
                    <span className="text-2xl font-bold text-charcoal">
                      ₹{price.toLocaleString('en-IN')}
                    </span>
                    {originalPrice > price && (
                      <>
                        <span className="text-sm text-charcoal/50 line-through">
                          ₹{originalPrice.toLocaleString('en-IN')}
                        </span>
                        <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
                          {discount}% OFF
                        </span>
                      </>
                    )}
                  </div>

                  <p className="text-xs text-charcoal/70 mt-3 leading-relaxed line-clamp-3">
                    {product.description}
                  </p>
                </div>

                {/* Size Selector */}
                <div>
                  <label className="text-xs font-semibold text-charcoal block mb-2 uppercase tracking-wider">
                    Select Bottle Size:
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {product.sizes?.map((size) => (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors duration-200 ${
                          selectedSize === size
                            ? 'bg-charcoal text-ivory shadow-sm'
                            : 'bg-white border border-luxury-border text-charcoal hover:border-gold'
                        }`}
                      >
                        {size} ml
                      </button>
                    ))}
                  </div>
                </div>

                {/* Notes Preview */}
                <div className="p-3 bg-white rounded-xl border border-luxury-border space-y-1 text-xs">
                  <div className="text-charcoal/70">
                    <strong className="text-charcoal font-medium">Top Notes:</strong> {product.topNotes?.slice(0, 3).join(', ')}
                  </div>
                  <div className="text-charcoal/70">
                    <strong className="text-charcoal font-medium">Base Notes:</strong> {product.baseNotes?.slice(0, 3).join(', ')}
                  </div>
                </div>

                {/* Actions */}
                <div className="space-y-2.5 pt-2">
                  <div className="grid grid-cols-5 gap-2">
                    <button
                      onClick={handleAddToCart}
                      className="col-span-4 py-3 bg-charcoal hover:bg-gold text-ivory text-xs uppercase tracking-wider font-semibold rounded-xl transition-colors duration-200 shadow-md flex items-center justify-center gap-2"
                    >
                      <ShoppingBag className="w-4 h-4" />
                      <span>Add to Bag</span>
                    </button>

                    <button
                      onClick={() => toggleWishlist(product)}
                      className={`col-span-1 py-3 rounded-xl border transition-colors duration-200 flex items-center justify-center ${
                        isWishlisted
                          ? 'border-rose-300 bg-rose-50 text-rose-600'
                          : 'border-luxury-border bg-white text-charcoal hover:border-gold'
                      }`}
                      title={isWishlisted ? "In Wishlist" : "Add to Wishlist"}
                    >
                      <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-rose-500' : ''}`} />
                    </button>
                  </div>

                  <Link
                    to={`/product/${product.id}`}
                    onClick={onClose}
                    className="block text-center text-xs text-charcoal/70 hover:text-gold font-medium hover:underline pt-1"
                  >
                    View Full Olfactory Specifications & Details →
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

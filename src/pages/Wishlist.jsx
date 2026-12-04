import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useWishlist } from '../context/WishlistContext';
import { useCartActions } from '../context/CartContext';
import { Heart, ShoppingBag, Trash2, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const pageVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.26, staggerChildren: 0.035 },
  },
};

const revealUp = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.34, ease: [0.22, 1, 0.36, 1] },
  },
};

export const Wishlist = () => {
  const { wishlistItems, removeFromWishlist, moveToCart } = useWishlist();
  const { calculateSizePrice } = useCartActions();

  return (
    <motion.div
      variants={pageVariants}
      initial="hidden"
      animate="visible"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-16"
    >
      {/* Header */}
      <motion.div
        variants={revealUp}
        className="flex flex-col sm:flex-row sm:items-end justify-between pb-6 border-b border-luxury-border mb-8 sm:mb-12 gap-4"
      >
        <div>
          <span className="text-xs uppercase font-bold tracking-widest text-gold block mb-1">
            Personal Registry
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-charcoal">
            Your Saved Fragrances
          </h1>
          <p className="text-xs sm:text-sm text-charcoal/60 mt-1">
            {wishlistItems.length} perfumes saved to your private olfactory collection
          </p>
        </div>

        {wishlistItems.length > 0 && (
          <Link
            to="/shop"
            className="text-xs font-semibold uppercase tracking-wider text-charcoal hover:text-gold flex items-center gap-1 transition-colors"
          >
            <span>Continue Shopping</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        )}
      </motion.div>

      <AnimatePresence mode="wait" initial={false}>
        {wishlistItems.length === 0 ? (
          <motion.div
            key="empty-wishlist"
            variants={revealUp}
            initial="hidden"
            animate="visible"
            exit={{ opacity: 0, y: 10, transition: { duration: 0.18 } }}
            className="py-20 px-6 text-center bg-white rounded-3xl border border-luxury-border shadow-sm max-w-xl mx-auto my-8 space-y-4"
          >
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 200, damping: 18, delay: 0.08 }}
              className="w-20 h-20 rounded-full bg-rose-50 border border-rose-100 flex items-center justify-center text-rose-500 mx-auto"
            >
              <Heart className="w-10 h-10 stroke-[1.5]" />
            </motion.div>
            <div>
              <h3 className="font-serif text-2xl font-semibold text-charcoal mb-1">
                Your Wishlist is Empty
              </h3>
              <p className="text-sm text-charcoal/60 max-w-md mx-auto">
                Save your favorite fragrances by clicking the heart icon on any perfume card as you explore our marketplace.
              </p>
            </div>
            <div className="pt-2">
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 px-8 py-3.5 bg-charcoal text-ivory hover:bg-gold rounded-full text-xs uppercase tracking-widest font-semibold transition-colors shadow-md"
              >
                <span>Explore All Perfumes</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="wishlist-grid"
            variants={pageVariants}
            initial="hidden"
            animate="visible"
            exit={{ opacity: 0, transition: { duration: 0.15 } }}
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
          >
            <AnimatePresence initial={false}>
              {wishlistItems.map((product, index) => {
                const defaultSize = product.sizes ? product.sizes[0] : 100;
                const price = calculateSizePrice(product.price, defaultSize);

                return (
                  <motion.div
                    key={product.id}
                    layout="position"
                    variants={revealUp}
                    initial="hidden"
                    animate="visible"
                    exit={{
                      opacity: 0,
                      scale: 0.96,
                      y: 10,
                      transition: { duration: 0.2 },
                    }}
                    transition={{
                      layout: { duration: 0.25, ease: [0.22, 1, 0.36, 1] },
                    }}
                    className="relative bg-white rounded-2xl overflow-hidden border border-luxury-border shadow-sm flex flex-col justify-between group"
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 rounded-2xl shadow-luxury opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    />

                    {/* Image & Remove */}
                    <div className="relative aspect-[3/4] bg-ivory overflow-hidden">
                      <Link to={`/product/${product.id}`} className="block w-full h-full">
                        <img
                          src={product.image}
                          alt={product.name}
                          loading={index > 3 ? 'lazy' : 'eager'}
                          decoding="async"
                          className="w-full h-full object-cover transform-gpu group-hover:scale-[1.035] transition-transform duration-500 ease-out"
                        />
                      </Link>
                      <button
                        type="button"
                        onClick={() => removeFromWishlist(product.id)}
                        className="absolute top-3 right-3 p-2 bg-white/90 hover:bg-rose-50 rounded-full text-charcoal/60 hover:text-rose-600 transition-colors shadow-sm active:scale-90 transform-gpu"
                        title="Remove from wishlist"
                        aria-label={`Remove ${product.name} from wishlist`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Details */}
                    <div className="relative p-5 flex-1 flex flex-col justify-between space-y-3">
                      <div>
                        <span className="text-[10px] uppercase font-bold tracking-widest text-gold block">
                          {product.brand}
                        </span>
                        <Link
                          to={`/product/${product.id}`}
                          className="font-serif text-base font-bold text-charcoal hover:text-gold transition-colors line-clamp-1 mt-0.5"
                        >
                          {product.name}
                        </Link>
                        <span className="text-xs text-charcoal/50 block mt-1">
                          {product.fragranceFamily} • {defaultSize}ml
                        </span>
                      </div>

                      <div className="pt-2 border-t border-luxury-border flex items-center justify-between">
                        <span className="font-serif text-base font-bold text-charcoal">
                          ₹{price.toLocaleString('en-IN')}
                        </span>
                        <button
                          type="button"
                          onClick={() => moveToCart(product, defaultSize)}
                          className="px-3.5 py-2 bg-charcoal hover:bg-gold text-ivory text-xs font-semibold uppercase tracking-wider rounded-xl transition-colors flex items-center gap-1.5 active:scale-95 transform-gpu"
                        >
                          <ShoppingBag className="w-3.5 h-3.5" />
                          <span>Move to Bag</span>
                        </button>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

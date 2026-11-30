import React from 'react';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import { Heart, ShoppingBag, Trash2, ArrowRight, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Wishlist = () => {
  const { wishlistItems, removeFromWishlist, moveToCart } = useWishlist();
  const { calculateSizePrice } = useCart();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-16">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between pb-6 border-b border-luxury-border mb-8 sm:mb-12 gap-4">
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
            className="text-xs font-semibold uppercase tracking-wider text-charcoal hover:text-gold flex items-center gap-1"
          >
            <span>Continue Shopping</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        )}
      </div>

      {wishlistItems.length === 0 ? (
        <div className="py-20 px-6 text-center bg-white rounded-3xl border border-luxury-border shadow-sm max-w-xl mx-auto my-8 space-y-4">
          <div className="w-20 h-20 rounded-full bg-rose-50 border border-rose-100 flex items-center justify-center text-rose-500 mx-auto">
            <Heart className="w-10 h-10 stroke-[1.5]" />
          </div>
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
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-charcoal text-ivory hover:bg-gold rounded-full text-xs uppercase tracking-widest font-semibold transition-all shadow-md"
            >
              <span>Explore All Perfumes</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {wishlistItems.map((product) => {
            const defaultSize = product.sizes ? product.sizes[0] : 100;
            const price = calculateSizePrice(product.price, defaultSize);

            return (
              <div
                key={product.id}
                className="bg-white rounded-2xl overflow-hidden border border-luxury-border shadow-sm flex flex-col justify-between group hover:shadow-luxury transition-all"
              >
                {/* Image & Remove */}
                <div className="relative aspect-[3/4] bg-ivory overflow-hidden">
                  <Link to={`/product/${product.id}`} className="block w-full h-full">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </Link>
                  <button
                    onClick={() => removeFromWishlist(product.id)}
                    className="absolute top-3 right-3 p-2 bg-white/90 hover:bg-rose-50 rounded-full text-charcoal/60 hover:text-rose-600 transition-colors shadow-sm"
                    title="Remove from wishlist"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                {/* Details */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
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
                      onClick={() => moveToCart(product, defaultSize)}
                      className="px-3.5 py-2 bg-charcoal hover:bg-gold text-ivory text-xs font-semibold uppercase tracking-wider rounded-xl transition-colors flex items-center gap-1.5"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>Move to Bag</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};


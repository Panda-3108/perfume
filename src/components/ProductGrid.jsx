import React, { memo } from 'react';
import { ProductCard } from './ProductCard';
import { Sparkles, SlidersHorizontal } from 'lucide-react';

export const ProductGrid = memo(({
  products = [],
  emptyMessage = "No fragrances found matching your criteria.",
  onResetFilters = null
}) => {
  if (products.length === 0) {
    return (
      <div className="py-16 px-6 text-center bg-white rounded-2xl border border-luxury-border shadow-sm flex flex-col items-center justify-center max-w-xl mx-auto my-8">
        <div className="w-16 h-16 rounded-full bg-beige/40 flex items-center justify-center text-gold mb-4">
          <Sparkles className="w-8 h-8 stroke-[1.5]" />
        </div>
        <h3 className="font-serif text-2xl font-medium text-charcoal mb-2">No Fragrances Found</h3>
        <p className="text-sm text-charcoal/60 mb-6 max-w-md">
          {emptyMessage} Try adjusting your fragrance family, price range, or clearing your active filters.
        </p>
        {onResetFilters && (
          <button
            onClick={onResetFilters}
            className="px-6 py-2.5 bg-charcoal text-ivory text-xs uppercase tracking-wider font-semibold rounded-full hover:bg-gold transition-colors flex items-center gap-2"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>Reset All Filters</span>
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
});

ProductGrid.displayName = 'ProductGrid';

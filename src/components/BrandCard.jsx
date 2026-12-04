import React, { memo } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export const BrandCard = memo(({ brand }) => {
  return (
    <div className="group relative bg-white rounded-2xl overflow-hidden border border-luxury-border shadow-card hover:-translate-y-[5px] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] transform-gpu flex flex-col justify-between">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl shadow-luxury-hover opacity-0 group-hover:opacity-100 transition-opacity duration-300"
      />

      <div className="relative h-44 w-full overflow-hidden bg-charcoal">
        <img
          src={brand.image}
          alt={brand.name}
          width={600}
          height={400}
          className="w-full h-full object-cover opacity-80 transform-gpu group-hover:scale-[1.06] group-hover:opacity-90 transition-[transform,opacity] duration-700 ease-out"
          loading="lazy"
          decoding="async"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/40 to-transparent" />

        {/* Brand Name on Image */}
        <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between text-white">
          <div>
            <span className="text-[10px] tracking-widest uppercase text-gold font-semibold block">
              {brand.origin} • Est. {brand.founded}
            </span>
            <h3 className="font-serif text-2xl font-bold tracking-wide">
              {brand.name}
            </h3>
          </div>
          <div className="w-8 h-8 rounded-full bg-white/25 flex items-center justify-center group-hover:bg-gold transition-colors duration-200">
            <ArrowUpRight className="w-4 h-4 text-white" />
          </div>
        </div>
      </div>

      <div className="relative p-4 flex-1 flex flex-col justify-between space-y-3">
        <p className="text-xs text-charcoal/70 line-clamp-2 leading-relaxed italic">
          "{brand.tagline}"
        </p>

        <div className="pt-2 border-t border-luxury-border/60 flex items-center justify-between">
          <Link
            to={`/brand/${brand.id}`}
            className="text-xs font-semibold uppercase tracking-wider text-charcoal hover:text-gold transition-colors flex items-center gap-1"
          >
            <span>Explore Brand</span>
            <span>→</span>
          </Link>
          <Link
            to={`/shop?brand=${encodeURIComponent(brand.name)}`}
            className="text-[11px] text-charcoal/50 hover:text-gold transition-colors"
          >
            Shop Scent Line
          </Link>
        </div>
      </div>
    </div>
  );
});

BrandCard.displayName = 'BrandCard';

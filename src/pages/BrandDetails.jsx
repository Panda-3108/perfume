import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { brands } from '../data/brands';
import { products } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { ArrowLeft, Sparkles, MapPin, Calendar, Award } from 'lucide-react';

export const BrandDetails = () => {
  const { brandId } = useParams();
  const [selectedGender, setSelectedGender] = useState('All');

  const brand = brands.find(b => b.id === brandId) || brands[0];
  const brandProducts = products.filter(p => p.brandId === brand.id || p.brand.toLowerCase() === brand.name.toLowerCase());

  const displayedProducts = selectedGender === 'All'
    ? brandProducts
    : brandProducts.filter(p => p.gender.toLowerCase() === selectedGender.toLowerCase());

  return (
    <div className="space-y-12 pb-16">
      {/* Brand Hero Banner */}
      <div className="relative bg-charcoal text-white py-16 sm:py-24 overflow-hidden border-b border-charcoal-light">
        <div className="absolute inset-0 opacity-25">
          <img
            src={brand.image}
            alt={brand.name}
            className="w-full h-full object-cover object-center filter blur-xs"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/80 to-transparent" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/brands"
            className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider text-gold hover:text-white mb-6 font-semibold transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>All Perfume Houses</span>
          </Link>

          <div className="max-w-3xl space-y-4">
            <div className="flex flex-wrap items-center gap-4 text-xs text-gold font-semibold uppercase tracking-wider">
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5" />
                {brand.origin}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" />
                Est. {brand.founded}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Award className="w-3.5 h-3.5" />
                {brandProducts.length} Signature Creations
              </span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-ivory">
              {brand.name}
            </h1>

            <p className="text-base sm:text-lg font-serif italic text-gold-light">
              "{brand.tagline}"
            </p>

            <p className="text-xs sm:text-sm text-ivory/80 leading-relaxed font-light pt-2 max-w-2xl">
              {brand.description}
            </p>
          </div>
        </div>
      </div>

      {/* Brand Products Catalog */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-luxury-border gap-4 mb-8">
          <div>
            <h2 className="font-serif text-2xl font-bold text-charcoal">
              {brand.name} Fragrance Line
            </h2>
            <span className="text-xs text-charcoal/60">
              Showing {displayedProducts.length} perfumes
            </span>
          </div>

          {/* Gender Filter Tabs */}
          <div className="flex gap-2">
            {['All', 'Men', 'Women', 'Unisex'].map(g => (
              <button
                key={g}
                onClick={() => setSelectedGender(g)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all ${
                  selectedGender === g
                    ? 'bg-charcoal text-ivory shadow-sm'
                    : 'bg-white border border-luxury-border text-charcoal/70 hover:border-gold'
                }`}
              >
                {g}
              </button>
            ))}
          </div>
        </div>

        {displayedProducts.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {displayedProducts.map(p => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        ) : (
          <div className="py-12 text-center bg-white rounded-2xl border border-luxury-border p-6 max-w-md mx-auto">
            <p className="text-sm text-charcoal/70">
              No fragrances under category "{selectedGender}".
            </p>
            <button
              onClick={() => setSelectedGender('All')}
              className="mt-3 px-4 py-2 bg-charcoal text-ivory text-xs rounded-full"
            >
              Show All {brand.name} Perfumes
            </button>
          </div>
        )}
      </div>
    </div>
  );
};


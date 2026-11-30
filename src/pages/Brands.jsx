import React, { useState } from 'react';
import { brands } from '../data/brands';
import { BrandCard } from '../components/BrandCard';
import { Search, Sparkles, MapPin } from 'lucide-react';

export const Brands = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedOrigin, setSelectedOrigin] = useState('All');

  const origins = ['All', 'France', 'Italy', 'Middle East', 'USA', 'UK'];

  const filteredBrands = brands.filter((brand) => {
    const matchesSearch =
      brand.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      brand.tagline.toLowerCase().includes(searchTerm.toLowerCase()) ||
      brand.origin.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesOrigin =
      selectedOrigin === 'All' ||
      (selectedOrigin === 'Middle East' && (brand.origin.includes('Dubai') || brand.origin.includes('UAE'))) ||
      brand.origin.toLowerCase().includes(selectedOrigin.toLowerCase());

    return matchesSearch && matchesOrigin;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-16">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
        <span className="text-xs uppercase font-bold tracking-widest text-gold block mb-2">
          Master Perfumers & Houses
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-charcoal">
          Explore Iconic Fragrance Brands
        </h1>
        <p className="text-xs sm:text-sm text-charcoal/70 mt-3 leading-relaxed">
          From historic Parisian couture houses and Florentine romance to opulent Dubai royal agarwood crafters, discover the story behind each signature label.
        </p>
      </div>

      {/* Search & Origin Filter Bar */}
      <div className="bg-white p-4 sm:p-5 rounded-2xl border border-luxury-border shadow-sm mb-12 flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Brand Search */}
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-charcoal/40 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search brand by name or city..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-ivory rounded-xl text-xs text-charcoal border border-luxury-border focus:outline-none focus:border-gold"
          />
        </div>

        {/* Origin Filter Tabs */}
        <div className="flex flex-wrap items-center gap-1.5 w-full sm:w-auto justify-start sm:justify-end">
          <MapPin className="w-3.5 h-3.5 text-gold mr-1 hidden sm:inline" />
          {origins.map((origin) => (
            <button
              key={origin}
              onClick={() => setSelectedOrigin(origin)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all ${
                selectedOrigin === origin
                  ? 'bg-charcoal text-ivory shadow-sm'
                  : 'bg-ivory border border-luxury-border text-charcoal/70 hover:border-gold'
              }`}
            >
              {origin}
            </button>
          ))}
        </div>
      </div>

      {/* Brands Grid */}
      {filteredBrands.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredBrands.map((brand) => (
            <BrandCard key={brand.id} brand={brand} />
          ))}
        </div>
      ) : (
        <div className="py-16 text-center bg-white rounded-2xl border border-luxury-border p-8 max-w-md mx-auto">
          <h3 className="font-serif text-xl font-medium text-charcoal mb-2">No Brands Found</h3>
          <p className="text-xs text-charcoal/60 mb-4">
            No perfume house matches "{searchTerm}". Try clearing your search.
          </p>
          <button
            onClick={() => {
              setSearchTerm('');
              setSelectedOrigin('All');
            }}
            className="px-5 py-2 bg-charcoal text-ivory text-xs rounded-full hover:bg-gold transition-colors font-medium"
          >
            Reset Brand Search
          </button>
        </div>
      )}
    </div>
  );
};


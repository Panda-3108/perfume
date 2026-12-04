import React, { useState, useMemo, memo } from 'react';
import { X, RotateCcw, ChevronDown, ChevronUp, Star, Filter } from 'lucide-react';
import { brands } from '../data/brands';

const categoriesList = [
  "Men's Perfumes",
  "Women's Perfumes",
  "Unisex Fragrances",
  "Luxury Perfumes",
  "Arabic Perfumes",
  "Fresh Fragrances"
];

const familiesList = [
  "Fresh",
  "Woody",
  "Amber",
  "Floral",
  "Gourmand",
  "Aromatic",
  "Citrus"
];

const moodsList = [
  "Confident & Bold",
  "Romantic",
  "Relaxed & Calm",
  "Fresh & Energetic",
  "Mysterious",
  "Elegant",
  "Happy",
  "Cozy"
];

export const FilterSidebar = memo(({
  filters,
  onFilterChange,
  onResetFilters,
  totalResults = 0,
  isMobileDrawer = false,
  onCloseMobileDrawer = null
}) => {
  const [expandedSections, setExpandedSections] = useState({
    brands: true,
    gender: true,
    categories: true,
    families: true,
    moods: false,
    price: true,
    ratings: false
  });

  const [brandSearch, setBrandSearch] = useState('');

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const handleCategoryToggle = (cat) => {
    onFilterChange('category', filters.category === cat ? '' : cat);
  };

  const handleBrandToggle = (brandName) => {
    const current = filters.brands || [];
    if (current.includes(brandName)) {
      onFilterChange('brands', current.filter(b => b !== brandName));
    } else {
      onFilterChange('brands', [...current, brandName]);
    }
  };

  const handleFamilyToggle = (family) => {
    const current = filters.families || [];
    if (current.includes(family)) {
      onFilterChange('families', current.filter(f => f !== family));
    } else {
      onFilterChange('families', [...current, family]);
    }
  };

  const handleMoodToggle = (mood) => {
    onFilterChange('mood', filters.mood === mood ? '' : mood);
  };

  const handleRatingChange = (rating) => {
    onFilterChange('minRating', filters.minRating === rating ? 0 : rating);
  };

  const filteredBrandsList = useMemo(() => {
    const q = brandSearch.toLowerCase();
    return brands.filter(b => b.name.toLowerCase().includes(q));
  }, [brandSearch]);

  const content = (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex items-center justify-between pb-4 border-b border-luxury-border">
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-gold" />
          <h3 className="font-serif text-lg font-semibold text-charcoal">Filters</h3>
          <span className="text-xs px-2 py-0.5 rounded-full bg-beige/60 text-charcoal font-medium">
            {totalResults} Items
          </span>
        </div>

        <button
          onClick={onResetFilters}
          className="text-xs text-charcoal/60 hover:text-gold flex items-center gap-1 font-medium transition-colors"
        >
          <RotateCcw className="w-3 h-3" />
          <span>Reset</span>
        </button>
      </div>

      {/* Gender Filter */}
      <div className="border-b border-luxury-border pb-5">
        <button
          onClick={() => toggleSection('gender')}
          className="w-full flex items-center justify-between text-xs font-bold uppercase tracking-wider text-charcoal mb-3"
        >
          <span>Target Audience / Gender</span>
          {expandedSections.gender ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>
        {expandedSections.gender && (
          <div className="flex flex-wrap gap-2">
            {['All', 'Men', 'Women', 'Unisex'].map((g) => {
              const active = g === 'All' ? !filters.gender : filters.gender === g;
              return (
                <button
                  key={g}
                  onClick={() => onFilterChange('gender', g === 'All' ? '' : g)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors duration-200 ${
                    active
                      ? 'bg-charcoal text-ivory shadow-sm'
                      : 'bg-white border border-luxury-border text-charcoal/80 hover:border-gold'
                  }`}
                >
                  {g}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Categories Filter */}
      <div className="border-b border-luxury-border pb-5">
        <button
          onClick={() => toggleSection('categories')}
          className="w-full flex items-center justify-between text-xs font-bold uppercase tracking-wider text-charcoal mb-3"
        >
          <span>Category</span>
          {expandedSections.categories ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>
        {expandedSections.categories && (
          <div className="space-y-2">
            {categoriesList.map((cat) => {
              const checked = filters.category === cat;
              return (
                <label
                  key={cat}
                  className="flex items-center gap-2.5 text-xs text-charcoal/80 hover:text-charcoal cursor-pointer select-none"
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => handleCategoryToggle(cat)}
                    className="rounded border-luxury-border text-gold focus:ring-gold accent-gold w-4 h-4"
                  />
                  <span>{cat}</span>
                </label>
              );
            })}
          </div>
        )}
      </div>

      {/* Price Range Slider */}
      <div className="border-b border-luxury-border pb-5">
        <button
          onClick={() => toggleSection('price')}
          className="w-full flex items-center justify-between text-xs font-bold uppercase tracking-wider text-charcoal mb-3"
        >
          <span>Price Range</span>
          {expandedSections.price ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>
        {expandedSections.price && (
          <div className="space-y-3">
            <div className="flex justify-between text-xs font-semibold text-charcoal">
              <span>₹2,000</span>
              <span className="text-gold">Up to ₹{filters.maxPrice.toLocaleString('en-IN')}</span>
            </div>
            <input
              type="range"
              min="2000"
              max="40000"
              step="1000"
              value={filters.maxPrice}
              onChange={(e) => onFilterChange('maxPrice', Number(e.target.value))}
              className="w-full accent-gold h-1.5 bg-beige rounded-lg cursor-pointer"
            />
            <div className="flex gap-2 pt-1">
              {[5000, 10000, 20000, 40000].map((tier) => (
                <button
                  key={tier}
                  onClick={() => onFilterChange('maxPrice', tier)}
                  className={`text-[10px] flex-1 py-1 rounded border text-center font-medium transition-colors duration-200 ${
                    filters.maxPrice === tier
                      ? 'border-gold bg-gold/10 text-charcoal font-semibold'
                      : 'border-luxury-border text-charcoal/60 hover:border-gold'
                  }`}
                >
                  &lt; ₹{(tier / 1000)}k
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Brands Multi-Select */}
      <div className="border-b border-luxury-border pb-5">
        <button
          onClick={() => toggleSection('brands')}
          className="w-full flex items-center justify-between text-xs font-bold uppercase tracking-wider text-charcoal mb-3"
        >
          <span>Brands ({filters.brands?.length || 0})</span>
          {expandedSections.brands ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>
        {expandedSections.brands && (
          <div>
            <input
              type="text"
              placeholder="Search brand..."
              value={brandSearch}
              onChange={(e) => setBrandSearch(e.target.value)}
              className="w-full px-3 py-1.5 mb-2.5 text-xs bg-white border border-luxury-border rounded-lg focus:outline-none focus:border-gold"
            />
            <div className="max-h-48 overflow-y-auto space-y-2 pr-1">
              {filteredBrandsList.map((brand) => {
                const checked = filters.brands?.includes(brand.name);
                return (
                  <label
                    key={brand.id}
                    className="flex items-center gap-2.5 text-xs text-charcoal/80 hover:text-charcoal cursor-pointer select-none"
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => handleBrandToggle(brand.name)}
                      className="rounded border-luxury-border text-gold focus:ring-gold accent-gold w-4 h-4"
                    />
                    <span>{brand.name}</span>
                  </label>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Fragrance Families */}
      <div className="border-b border-luxury-border pb-5">
        <button
          onClick={() => toggleSection('families')}
          className="w-full flex items-center justify-between text-xs font-bold uppercase tracking-wider text-charcoal mb-3"
        >
          <span>Fragrance Family</span>
          {expandedSections.families ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>
        {expandedSections.families && (
          <div className="flex flex-wrap gap-1.5">
            {familiesList.map((family) => {
              const active = filters.families?.includes(family);
              return (
                <button
                  key={family}
                  onClick={() => handleFamilyToggle(family)}
                  className={`px-3 py-1 rounded-full text-xs transition-colors duration-200 ${
                    active
                      ? 'bg-charcoal text-ivory font-medium'
                      : 'bg-white border border-luxury-border text-charcoal/70 hover:border-gold'
                  }`}
                >
                  {family}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Mood Filters */}
      <div className="border-b border-luxury-border pb-5">
        <button
          onClick={() => toggleSection('moods')}
          className="w-full flex items-center justify-between text-xs font-bold uppercase tracking-wider text-charcoal mb-3"
        >
          <span>Mood & Aura</span>
          {expandedSections.moods ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>
        {expandedSections.moods && (
          <div className="space-y-1.5">
            {moodsList.map((mood) => {
              const checked = filters.mood === mood;
              return (
                <button
                  key={mood}
                  onClick={() => handleMoodToggle(mood)}
                  className={`w-full text-left px-3 py-1.5 rounded-lg text-xs transition-colors duration-200 flex items-center justify-between ${
                    checked
                      ? 'bg-gold/15 text-charcoal font-semibold border border-gold/40'
                      : 'hover:bg-white text-charcoal/70'
                  }`}
                >
                  <span>{mood}</span>
                  {checked && <span className="text-gold font-bold text-xs">✓</span>}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Minimum Rating */}
      <div className="pb-2">
        <button
          onClick={() => toggleSection('ratings')}
          className="w-full flex items-center justify-between text-xs font-bold uppercase tracking-wider text-charcoal mb-3"
        >
          <span>Customer Rating</span>
          {expandedSections.ratings ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>
        {expandedSections.ratings && (
          <div className="space-y-2">
            {[4.8, 4.7, 4.5].map((starVal) => (
              <label
                key={starVal}
                className="flex items-center gap-2 text-xs text-charcoal/80 cursor-pointer select-none"
              >
                <input
                  type="radio"
                  name="ratingFilter"
                  checked={filters.minRating === starVal}
                  onChange={() => handleRatingChange(starVal)}
                  className="accent-gold"
                />
                <span className="flex items-center gap-1 font-medium">
                  {starVal} <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" /> & above
                </span>
              </label>
            ))}
          </div>
        )}
      </div>
    </div>
  );

  if (isMobileDrawer) {
    return (
      <div className="fixed inset-0 z-50 overflow-hidden">
        <div
          onClick={onCloseMobileDrawer}
          className="absolute inset-0 bg-charcoal/60"
        />
        <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
          <div
            data-lenis-prevent
            className="w-screen max-w-xs bg-ivory p-6 overflow-y-auto shadow-2xl flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-luxury-border mb-4">
                <h3 className="font-serif text-lg font-semibold text-charcoal">Filter Fragrances</h3>
                <button
                  onClick={onCloseMobileDrawer}
                  className="p-1.5 rounded-full hover:bg-beige/40 text-charcoal transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              {content}
            </div>

            <div className="pt-6 mt-6 border-t border-luxury-border sticky bottom-0 bg-ivory">
              <button
                onClick={onCloseMobileDrawer}
                className="w-full py-3 bg-charcoal text-ivory text-xs uppercase tracking-wider font-semibold rounded-xl hover:bg-gold transition-colors"
              >
                Apply & View ({totalResults}) Fragrances
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <aside className="w-64 flex-shrink-0 bg-white/95 p-5 rounded-2xl border border-luxury-border shadow-sm sticky top-28 h-fit">
      {content}
    </aside>
  );
});

FilterSidebar.displayName = 'FilterSidebar';

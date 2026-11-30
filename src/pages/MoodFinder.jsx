import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { moods } from '../data/moods';
import { products } from '../data/products';
import { MoodCard } from '../components/MoodCard';
import { ProductCard } from '../components/ProductCard';
import { Sparkles, ArrowRight, Check, Heart, Shield, Zap, Moon, Crown, Sun, Coffee } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const MoodFinder = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialMoodId = searchParams.get('mood') || 'romantic';
  const initialMood = moods.find(m => m.id === initialMoodId) || moods[0];

  const [selectedMood, setSelectedMood] = useState(initialMood);

  useEffect(() => {
    const qMood = searchParams.get('mood');
    if (qMood) {
      const found = moods.find(m => m.id === qMood);
      if (found) setSelectedMood(found);
    }
  }, [searchParams]);

  const handleSelectMood = (mood) => {
    setSelectedMood(mood);
    setSearchParams({ mood: mood.id });
  };

  // Filter matching fragrances
  const matchingProducts = products.filter(p => {
    // Direct mood name match or family match
    const matchesMoodName = p.mood.toLowerCase() === selectedMood.name.toLowerCase();
    const matchesFamily = selectedMood.scentFamilies.some(f =>
      p.fragranceFamily.toLowerCase().includes(f.toLowerCase())
    );
    const matchesNotes = selectedMood.keyNotes.some(k =>
      p.topNotes.some(n => n.toLowerCase().includes(k.toLowerCase())) ||
      p.heartNotes.some(n => n.toLowerCase().includes(k.toLowerCase())) ||
      p.baseNotes.some(n => n.toLowerCase().includes(k.toLowerCase()))
    );

    return matchesMoodName || (matchesFamily && matchesNotes);
  });

  return (
    <div className="space-y-12 sm:space-y-16 pb-20 pt-4 sm:pt-8">
      {/* Header Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold/15 border border-gold/30 text-charcoal text-xs font-semibold uppercase tracking-widest mb-4">
          <Sparkles className="w-3.5 h-3.5 text-gold" />
          <span>Signature Olfactory Technology</span>
        </div>

        <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-charcoal tracking-tight">
          Shop According to Your Mood
        </h1>
        <p className="font-serif text-xl sm:text-2xl italic text-gold mt-2">
          "How are you feeling today?"
        </p>
        <p className="text-xs sm:text-sm text-charcoal/70 mt-3 max-w-xl mx-auto leading-relaxed">
          Fragrance is deeply tied to the limbic system, evoking immediate emotional shifts. Select your desired state of mind to discover scientifically aligned scent accords.
        </p>
      </div>

      {/* Mood Selector Grid (8 Moods) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
          {moods.map((mood) => (
            <MoodCard
              key={mood.id}
              mood={mood}
              isSelected={selectedMood.id === mood.id}
              onSelect={handleSelectMood}
            />
          ))}
        </div>
      </div>

      {/* Active Mood Deep-Dive Feature Box */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedMood.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="bg-white rounded-3xl p-6 sm:p-10 border border-luxury-border shadow-luxury overflow-hidden"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pb-8 border-b border-luxury-border">
              {/* Mood Image */}
              <div className="lg:col-span-4 aspect-[4/3] sm:aspect-video lg:aspect-square rounded-2xl overflow-hidden bg-ivory shadow-sm">
                <img
                  src={selectedMood.image}
                  alt={selectedMood.name}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Mood Description & Why It Matches */}
              <div className="lg:col-span-8 space-y-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-3 py-1 bg-charcoal text-ivory text-xs uppercase font-bold tracking-wider rounded-full">
                    Active Mood Aura
                  </span>
                  <span className="text-xs text-gold font-semibold uppercase tracking-wider">
                    {selectedMood.tagline}
                  </span>
                </div>

                <h2 className="font-serif text-3xl sm:text-4xl font-bold text-charcoal">
                  {selectedMood.name} Fragrance Profile
                </h2>

                <p className="text-sm sm:text-base text-charcoal/80 leading-relaxed font-light">
                  {selectedMood.description}
                </p>

                {/* Why It Matches Box */}
                <div className="p-4 bg-beige/30 rounded-2xl border border-luxury-border space-y-1.5">
                  <span className="text-xs font-bold uppercase tracking-wider text-charcoal block">
                    Why These Notes Match This Mood:
                  </span>
                  <p className="text-xs text-charcoal/80 leading-relaxed">
                    {selectedMood.whyItMatches}
                  </p>
                </div>

                {/* Key Essential Notes Pills */}
                <div>
                  <span className="text-xs uppercase font-bold tracking-wider text-charcoal/60 block mb-2">
                    Key Olfactory Notes in this Profile:
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {selectedMood.keyNotes.map((note, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1.5 bg-ivory border border-luxury-border rounded-xl text-xs font-medium text-charcoal flex items-center gap-1.5"
                      >
                        <Sparkles className="w-3 h-3 text-gold" />
                        <span>{note}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Matching Product Grid */}
            <div className="pt-8 sm:pt-10">
              <div className="flex items-center justify-between mb-6 sm:mb-8">
                <div>
                  <span className="text-xs uppercase font-bold tracking-widest text-gold block mb-1">
                    Verified Matches
                  </span>
                  <h3 className="font-serif text-2xl font-bold text-charcoal">
                    Recommended Perfumes for {selectedMood.name} ({matchingProducts.length})
                  </h3>
                </div>

                <Link
                  to={`/shop?mood=${encodeURIComponent(selectedMood.name)}`}
                  className="text-xs uppercase font-semibold tracking-wider text-charcoal hover:text-gold flex items-center gap-1"
                >
                  <span>Filter in Shop</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              {matchingProducts.length > 0 ? (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
                  {matchingProducts.map((p) => (
                    <ProductCard key={p.id} product={p} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <p className="text-sm text-charcoal/60">No direct products match. Browse our full catalog.</p>
                  <Link to="/shop" className="mt-3 inline-block px-5 py-2 bg-charcoal text-ivory text-xs rounded-full">
                    View Catalog
                  </Link>
                </div>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};


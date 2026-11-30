
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Sparkles,
  Star,
  ShieldCheck,
  HeartHandshake,
  Compass,
  Check,
  ChevronRight,
  ChevronLeft,
} from 'lucide-react';
import { Link } from 'react-router-dom';

import { products } from '../data/products';
import { brands } from '../data/brands';
import { categories } from '../data/categories';
import { moods } from '../data/moods';

import { ProductCard } from '../components/ProductCard';
import { BrandCard } from '../components/BrandCard';
import { CategoryCard } from '../components/CategoryCard';
import { MoodCard } from '../components/MoodCard';
import { NotesExplorer } from '../components/NotesExplorer';

export const Home = () => {
  const [selectedHomeMood, setSelectedHomeMood] = useState(moods[1]);

  // HERO SLIDER
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isSliderPaused, setIsSliderPaused] = useState(false);

  const heroImages = [
    {
      image:
        'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=1200&q=90',
      title: 'Discover Your Signature',
      subtitle: 'The Art of Fragrance',
    },
    {
      image:
        'https://images.unsplash.com/photo-1547887537-6158d64c35b3?auto=format&fit=crop&w=1200&q=90',
      title: 'Luxury in Every Drop',
      subtitle: 'Timeless Elegance',
    },
    {
      image:
        'https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=1200&q=90',
      title: 'A Scent to Remember',
      subtitle: 'Your Personal Collection',
    },
    {
      image:
        'https://images.unsplash.com/photo-1615634260167-c8cd5d6a5f4b?auto=format&fit=crop&w=1200&q=90',
      title: 'Make Every Moment',
      subtitle: 'Beautifully Fragrant',
    },
  ];

  // AUTO SLIDE
  useEffect(() => {
    if (isSliderPaused) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [isSliderPaused, heroImages.length]);

  // NEXT SLIDE
  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroImages.length);
  };

  // PREVIOUS SLIDE
  const prevSlide = () => {
    setCurrentSlide((prev) =>
      prev === 0 ? heroImages.length - 1 : prev - 1
    );
  };

  // Trending Products
  const trendingProducts = products
    .filter((p) => p.featured || p.bestseller)
    .slice(0, 8);

  // Best Sellers
  const bestsellerProducts = products
    .filter((p) => p.bestseller)
    .slice(0, 4);

  // Luxury Collection
  const luxuryProducts = products
    .filter(
      (p) => p.category === 'Luxury Perfumes' || p.price > 15000
    )
    .slice(0, 4);

  // Arabic Perfumes Collection
  const arabicProducts = products
    .filter((p) => p.category === 'Arabic Perfumes')
    .slice(0, 4);

  // Budget-Friendly Fragrances
  const budgetProducts = products
    .filter((p) => p.price < 4000)
    .slice(0, 4);

  // Mood Matching Products
  const moodMatchingProducts = products.filter((p) => {
    return selectedHomeMood.scentFamilies.some(
      (f) =>
        p.fragranceFamily.toLowerCase().includes(f.toLowerCase()) ||
        p.mood.toLowerCase().includes(selectedHomeMood.name.toLowerCase())
    );
  }).slice(0, 4);

  return (
    <div className="space-y-16 sm:space-y-24 overflow-hidden">

      {/* ================================================= */}
      {/* 1. HERO SECTION WITH LUXURY IMAGE SLIDER */}
      {/* ================================================= */}

      <section className="relative min-h-[85vh] lg:min-h-[90vh] flex items-center bg-gradient-to-b from-beige/30 via-ivory to-ivory py-12 lg:py-20">

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">

            {/* LEFT CONTENT */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="lg:col-span-7 space-y-6 text-center lg:text-left z-10"
            >

              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold/15 border border-gold/30 text-charcoal text-xs font-semibold uppercase tracking-widest">
                <Sparkles className="w-3.5 h-3.5 text-gold" />
                <span>The Premier Multi-Brand Fragrance Sanctuary</span>
              </div>

              {/* Heading */}
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-charcoal tracking-tight leading-[1.12]">
                Discover Fragrances <br className="hidden sm:inline" />
                <span className="italic font-normal text-gold">
                  That Define You.
                </span>
              </h1>

              {/* Description */}
              <p className="text-base sm:text-lg text-charcoal/70 max-w-xl mx-auto lg:mx-0 leading-relaxed font-normal">
                Explore iconic perfumes, timeless classics and new scents
                from the world's most loved fragrance brands. Discover
                your signature scent from Paris, Milan, London, and Dubai.
              </p>

              {/* Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">

                <Link
                  to="/shop"
                  className="w-full sm:w-auto px-8 py-4 bg-charcoal text-ivory hover:bg-gold text-xs uppercase tracking-widest font-semibold rounded-full shadow-lg hover:shadow-luxury-hover transition-all duration-300 flex items-center justify-center gap-2 group"
                >
                  <span>Shop All Perfumes</span>

                  <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                </Link>

                <Link
                  to="/quiz"
                  className="w-full sm:w-auto px-8 py-4 bg-white hover:bg-beige/40 text-charcoal border border-luxury-border text-xs uppercase tracking-widest font-semibold rounded-full shadow-sm hover:border-gold transition-all duration-300 flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-4 h-4 text-gold" />
                  <span>Find Your Perfect Scent</span>
                </Link>

              </div>

              {/* Hero Stats */}
              <div className="pt-8 border-t border-luxury-border/60 grid grid-cols-3 gap-6 max-w-md mx-auto lg:mx-0 text-center lg:text-left">

                <div>
                  <span className="font-serif text-2xl sm:text-3xl font-bold text-charcoal block">
                    15+
                  </span>
                  <span className="text-[11px] uppercase tracking-wider text-charcoal/60">
                    Iconic Houses
                  </span>
                </div>

                <div>
                  <span className="font-serif text-2xl sm:text-3xl font-bold text-charcoal block">
                    100%
                  </span>
                  <span className="text-[11px] uppercase tracking-wider text-charcoal/60">
                    Authentic Demo
                  </span>
                </div>

                <div>
                  <span className="font-serif text-2xl sm:text-3xl font-bold text-charcoal block">
                    4.9★
                  </span>
                  <span className="text-[11px] uppercase tracking-wider text-charcoal/60">
                    Curated Quality
                  </span>
                </div>

              </div>
            </motion.div>

            {/* ================================================= */}
            {/* RIGHT SIDE - LUXURY SLIDING IMAGE */}
            {/* ================================================= */}

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.2 }}
              className="lg:col-span-5 relative"
            >

              <div className="relative mx-auto max-w-md lg:max-w-none">

                {/* Decorative Frame */}
                <div className="absolute inset-0 rounded-[2rem] border border-gold/50 rotate-3 scale-[1.03]" />

                {/* Main Frame */}
                <div
                  className="relative rounded-[2rem] overflow-hidden border-[8px] border-white shadow-2xl bg-ivory"
                  onMouseEnter={() => setIsSliderPaused(true)}
                  onMouseLeave={() => setIsSliderPaused(false)}
                >

                  {/* IMAGE SLIDER */}
                  <div className="relative aspect-[4/5] overflow-hidden">

                    {/* Sliding Track */}
                    <motion.div
                      className="flex h-full"
                      animate={{
                        x: `-${currentSlide * 100}%`,
                      }}
                      transition={{
                        duration: 0.8,
                        ease: [0.25, 0.1, 0.25, 1],
                      }}
                      style={{ width: `${heroImages.length * 100}%` }}
                    >

                      {heroImages.map((slide, index) => (
                        <div
                          key={index}
                          className="relative h-full flex-shrink-0"
                          style={{ width: `${100 / heroImages.length}%` }}
                        >

                          <img
                            src={slide.image}
                            alt={slide.title}
                            className="w-full h-full object-cover"
                          />

                          {/* Image Overlay */}
                          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/10" />

                          {/* Slide Text */}
                          <div className="absolute bottom-16 left-6 right-6 text-white">

                            <p className="text-[10px] sm:text-xs uppercase tracking-[0.3em] text-gold mb-2">
                              {slide.subtitle}
                            </p>

                            <h3 className="font-serif text-2xl sm:text-3xl font-bold">
                              {slide.title}
                            </h3>

                          </div>

                        </div>
                      ))}

                    </motion.div>

                    {/* PREVIOUS BUTTON */}
                    <button
                      onClick={prevSlide}
                      aria-label="Previous image"
                      className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/80 backdrop-blur-md hover:bg-gold text-charcoal flex items-center justify-center transition-all duration-300 shadow-lg"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>

                    {/* NEXT BUTTON */}
                    <button
                      onClick={nextSlide}
                      aria-label="Next image"
                      className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/80 backdrop-blur-md hover:bg-gold text-charcoal flex items-center justify-center transition-all duration-300 shadow-lg"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>

                    {/* SLIDER DOTS */}
                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">

                      {heroImages.map((_, index) => (
                        <button
                          key={index}
                          onClick={() => setCurrentSlide(index)}
                          aria-label={`Go to slide ${index + 1}`}
                          className={`h-2 rounded-full transition-all duration-300 ${
                            currentSlide === index
                              ? 'w-7 bg-gold'
                              : 'w-2 bg-white/70 hover:bg-white'
                          }`}
                        />
                      ))}

                    </div>

                  </div>
                </div>

                {/* FLOATING RATING CARD */}
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5, duration: 0.6 }}
                  className="absolute -bottom-6 -left-4 sm:-left-8 bg-white/95 backdrop-blur-md p-4 rounded-2xl shadow-xl border border-luxury-border max-w-[210px] hidden sm:block z-30"
                >

                  <div className="flex items-center gap-1.5 text-amber-500 mb-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-3.5 h-3.5 fill-amber-400 text-amber-400"
                      />
                    ))}
                  </div>

                  <h5 className="font-serif text-xs font-bold text-charcoal">
                    Curated Olfactory Art
                  </h5>

                  <p className="text-[10px] text-charcoal/60 mt-0.5">
                    Dior, Chanel, Tom Ford & niche Arabian houses.
                  </p>

                </motion.div>

                {/* FLOATING MOOD CARD */}
                <motion.div
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6, duration: 0.6 }}
                  className="absolute -top-4 -right-4 sm:-right-6 bg-charcoal text-ivory py-2.5 px-4 rounded-2xl shadow-xl border border-gold/40 flex items-center gap-2 z-30"
                >

                  <Sparkles className="w-4 h-4 text-gold" />

                  <div>
                    <span className="text-[10px] uppercase font-bold tracking-widest text-gold block">
                      Mood Match
                    </span>

                    <span className="text-xs font-medium text-white">
                      Find Your Scent
                    </span>
                  </div>

                </motion.div>

              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* ================================================= */}
      {/* 2. SHOP BY CATEGORY */}
      {/* ================================================= */}

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-12">

          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-gold block mb-2">
              Curated Universes
            </span>

            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-charcoal">
              Shop by Category
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-charcoal/60 max-w-md mt-2 md:mt-0">
            From majestic oriental ouds to crisp Mediterranean waters,
            explore bespoke collections structured for every personality.
          </p>

        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">

          {categories.map((category) => (
            <CategoryCard
              key={category.id}
              category={category}
            />
          ))}

        </div>
      </section>

      {/* ================================================= */}
      {/* 3. POPULAR PERFUME BRANDS */}
      {/* ================================================= */}

      <section className="bg-charcoal text-ivory py-16 sm:py-24">

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">

            <span className="text-xs font-bold uppercase tracking-widest text-gold block mb-2">
              World-Renowned Houses
            </span>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-ivory">
              Shop Iconic Brands
            </h2>

            <p className="text-sm text-ivory/70 mt-3">
              Explore masterpieces crafted by French haute couture houses,
              Italian style icons, British legacies, and royal Middle Eastern masters.
            </p>

          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5">

            {brands.map((brand) => (
              <Link
                key={brand.id}
                to={`/brand/${brand.id}`}
                className="group p-5 bg-charcoal-light hover:bg-gold/15 rounded-2xl border border-charcoal-light hover:border-gold/50 transition-all duration-300 text-center flex flex-col justify-center items-center space-y-2"
              >

                <span className="font-serif text-lg sm:text-xl font-bold tracking-wide text-ivory group-hover:text-gold transition-colors">
                  {brand.name}
                </span>

                <span className="text-[10px] uppercase tracking-wider text-ivory/50">
                  {brand.origin}
                </span>

              </Link>
            ))}

          </div>

          <div className="text-center mt-12">

            <Link
              to="/brands"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-ivory text-charcoal hover:bg-gold hover:text-white rounded-full text-xs uppercase tracking-widest font-semibold transition-all shadow-md"
            >
              <span>Explore All Brand Showcases</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

          </div>

        </div>
      </section>

      {/* ================================================= */}
      {/* 4. TRENDING PERFUMES */}
      {/* ================================================= */}

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 sm:mb-12">

          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-gold block mb-2">
              Most Coveted Fragrances
            </span>

            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-charcoal">
              Trending & Most Loved
            </h2>
          </div>

          <Link
            to="/shop"
            className="mt-3 sm:mt-0 inline-flex items-center gap-1.5 text-xs uppercase tracking-widest font-semibold text-charcoal hover:text-gold transition-colors"
          >
            <span>View All ({products.length}) Scents</span>
            <ArrowRight className="w-4 h-4" />
          </Link>

        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">

          {trendingProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}

        </div>
      </section>

      {/* ================================================= */}
      {/* 5. MOOD BASED FRAGRANCE FINDER */}
      {/* ================================================= */}

      <section className="bg-gradient-to-b from-beige/20 via-ivory to-beige/20 py-16 sm:py-24 border-y border-luxury-border">

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">

            <span className="text-xs font-bold uppercase tracking-widest text-gold block mb-2">
              Signature Olfactory Innovation
            </span>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-charcoal">
              Shop According to Your Mood
            </h2>

            <p className="text-base sm:text-lg font-serif italic text-charcoal/70 mt-2">
              "How are you feeling today?"
            </p>

          </div>

          {/* Mood Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-12">

            {moods.map((mood) => (
              <MoodCard
                key={mood.id}
                mood={mood}
                isSelected={selectedHomeMood.id === mood.id}
                onSelect={(m) => setSelectedHomeMood(m)}
              />
            ))}

          </div>

          {/* Mood Recommendation */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-luxury-border shadow-luxury">

            <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 mb-8 border-b border-luxury-border gap-4">

              <div>
                <span className="text-xs uppercase font-bold tracking-wider text-gold block">
                  Olfactory Mood Analysis
                </span>

                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal">
                  Matching Scents for: {selectedHomeMood.name}
                </h3>

                <p className="text-xs sm:text-sm text-charcoal/70 mt-1 max-w-xl">
                  {selectedHomeMood.whyItMatches}
                </p>
              </div>

              <Link
                to={`/mood-finder?mood=${selectedHomeMood.id}`}
                className="px-6 py-3 bg-charcoal text-ivory hover:bg-gold rounded-full text-xs uppercase tracking-wider font-semibold transition-colors flex items-center justify-center gap-2 flex-shrink-0"
              >
                <span>Full Mood Suite</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

            </div>

            {/* Matching Products */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">

              {moodMatchingProducts.map((p) => (
                <ProductCard
                  key={p.id}
                  product={p}
                />
              ))}

            </div>

          </div>
        </div>
      </section>

      {/* ================================================= */}
      {/* 6. FRAGRANCE MATCH QUIZ */}
      {/* ================================================= */}

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="relative rounded-3xl overflow-hidden bg-charcoal text-white p-8 sm:p-12 lg:p-16 border border-gold/30 shadow-2xl">

          <div className="relative z-10 max-w-2xl space-y-5">

            <span className="inline-flex items-center gap-1.5 text-xs uppercase font-bold tracking-widest text-gold bg-gold/15 px-3 py-1 rounded-full border border-gold/30">
              <Sparkles className="w-3.5 h-3.5 text-gold" />
              <span>Interactive Diagnostic Tool</span>
            </span>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
              Can't Decide? <br />
              <span className="text-gold italic font-normal">
                Take The Scent Match Quiz
              </span>
            </h2>

            <p className="text-sm sm:text-base text-ivory/80 leading-relaxed font-light">
              Answer 7 curated questions about your scent family taste,
              occasion, intensity, and budget to receive a personalized
              fragrance profile and bespoke product recommendations.
            </p>

            <div className="pt-2">

              <Link
                to="/quiz"
                className="inline-flex items-center gap-2 px-8 py-4 bg-gold hover:bg-gold-light text-charcoal font-semibold text-xs uppercase tracking-widest rounded-full shadow-lg transition-all"
              >
                <span>Start The 2-Minute Scent Quiz</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

            </div>
          </div>

          {/* Decorative Background */}
          <div className="absolute right-0 top-0 bottom-0 w-1/2 opacity-25 hidden md:block">

            <img
              src="https://images.unsplash.com/photo-1547887537-6158d64c35b3?auto=format&fit=crop&w=800&q=80"
              alt="Perfume Art"
              className="w-full h-full object-cover object-center"
            />

          </div>

        </div>
      </section>

      {/* ================================================= */}
      {/* 7. FRAGRANCE NOTES EXPLORER */}
      {/* ================================================= */}

      <NotesExplorer />

      {/* ================================================= */}
      {/* 8. BEST SELLERS */}
      {/* ================================================= */}

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="flex items-center justify-between mb-8 sm:mb-12">

          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-gold block mb-2">
              Hall of Fame
            </span>

            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-charcoal">
              All-Time Best Sellers
            </h2>
          </div>

          <Link
            to="/shop?special=bestseller"
            className="text-xs uppercase tracking-widest font-semibold text-charcoal hover:text-gold flex items-center gap-1"
          >
            <span>View All</span>
            <ArrowRight className="w-4 h-4" />
          </Link>

        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">

          {bestsellerProducts.map((p) => (
            <ProductCard
              key={p.id}
              product={p}
            />
          ))}

        </div>
      </section>

      {/* ================================================= */}
      {/* 9. LUXURY & ARABIC COLLECTION */}
      {/* ================================================= */}

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

          {/* Luxury Collection */}
          <div className="p-6 sm:p-8 rounded-3xl bg-white border border-luxury-border shadow-sm flex flex-col justify-between">

            <div className="mb-6">

              <span className="text-xs uppercase font-bold tracking-widest text-gold block mb-1">
                Haute Parfumerie
              </span>

              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal">
                Luxury Private Blends
              </h3>

              <p className="text-xs sm:text-sm text-charcoal/70 mt-1">
                Creed, Tom Ford Private Blend, and French Haute Couture
                creations crafted with rare harvests.
              </p>

            </div>

            <div className="grid grid-cols-2 gap-3 mb-6">

              {luxuryProducts.slice(0, 2).map((p) => (
                <ProductCard
                  key={p.id}
                  product={p}
                />
              ))}

            </div>

            <Link
              to="/shop?category=Luxury"
              className="w-full py-3 bg-charcoal hover:bg-gold text-ivory text-xs uppercase tracking-wider font-semibold rounded-xl text-center transition-colors"
            >
              Explore Luxury Private Collection
            </Link>

          </div>

          {/* Arabic Collection */}
          <div className="p-6 sm:p-8 rounded-3xl bg-white border border-luxury-border shadow-sm flex flex-col justify-between">

            <div className="mb-6">

              <span className="text-xs uppercase font-bold tracking-widest text-gold block mb-1">
                Middle Eastern Splendor
              </span>

              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal">
                Arabic & Oriental Perfumes
              </h3>

              <p className="text-xs sm:text-sm text-charcoal/70 mt-1">
                Lattafa, Rasasi, and Ajmal fragrances famous for
                rich oud, warm amber, and sweet praline.
              </p>

            </div>

            <div className="grid grid-cols-2 gap-3 mb-6">

              {arabicProducts.slice(0, 2).map((p) => (
                <ProductCard
                  key={p.id}
                  product={p}
                />
              ))}

            </div>

            <Link
              to="/shop?category=Arabic"
              className="w-full py-3 bg-charcoal hover:bg-gold text-ivory text-xs uppercase tracking-wider font-semibold rounded-xl text-center transition-colors"
            >
              Explore Royal Arabic Collection
            </Link>

          </div>

        </div>
      </section>

      {/* ================================================= */}
      {/* 10. BUDGET FRIENDLY PERFUMES */}
      {/* ================================================= */}

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="flex items-center justify-between mb-8">

          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-gold block mb-2">
              Accessible Luxury
            </span>

            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-charcoal">
              Under ₹4,000 Everyday Gems
            </h2>
          </div>

          <Link
            to="/shop?maxPrice=4000"
            className="text-xs uppercase tracking-widest font-semibold text-charcoal hover:text-gold flex items-center gap-1"
          >
            <span>View All</span>
            <ArrowRight className="w-4 h-4" />
          </Link>

        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">

          {budgetProducts.map((p) => (
            <ProductCard
              key={p.id}
              product={p}
            />
          ))}

        </div>
      </section>

      {/* ================================================= */}
      {/* 11. CUSTOMER REVIEWS */}
      {/* ================================================= */}

      <section className="bg-beige/25 py-16 sm:py-20 border-y border-luxury-border">

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center max-w-xl mx-auto mb-12">

            <span className="text-xs font-bold uppercase tracking-widest text-gold block mb-2">
              Real Experiences
            </span>

            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-charcoal">
              Customer Reviews
            </h2>

          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

            {/* Review 1 */}
            <div className="p-6 bg-white rounded-2xl border border-luxury-border shadow-sm flex flex-col justify-between">

              <div>

                <div className="flex text-amber-500 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-amber-400 text-amber-400"
                    />
                  ))}
                </div>

                <p className="text-xs sm:text-sm text-charcoal/80 italic leading-relaxed">
                  "Fragrance Hub makes comparing Dior and Lattafa perfumes
                  side by side completely effortless. The Mood Finder
                  recommended Khamrah for cozy winter nights, and it is sheer magic!"
                </p>

              </div>

              <div className="mt-6 pt-4 border-t border-luxury-border/50">

                <h5 className="font-serif font-bold text-charcoal text-sm">
                  Aarav Malhotra
                </h5>

                <span className="text-[11px] text-charcoal/50">
                  Verified Buyer • Mumbai
                </span>

              </div>
            </div>

            {/* Review 2 */}
            <div className="p-6 bg-white rounded-2xl border border-luxury-border shadow-sm flex flex-col justify-between">

              <div>

                <div className="flex text-amber-500 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-amber-400 text-amber-400"
                    />
                  ))}
                </div>

                <p className="text-xs sm:text-sm text-charcoal/80 italic leading-relaxed">
                  "I took the Scent Match Quiz hoping to find something
                  distinct from my usual sweet florals. It pointed me to
                  Baccarat Rouge and Burberry Goddess. The curated notes
                  breakdown is phenomenal!"
                </p>

              </div>

              <div className="mt-6 pt-4 border-t border-luxury-border/50">

                <h5 className="font-serif font-bold text-charcoal text-sm">
                  Priya Sengupta
                </h5>

                <span className="text-[11px] text-charcoal/50">
                  Verified Buyer • Bangalore
                </span>

              </div>
            </div>

            {/* Review 3 */}
            <div className="p-6 bg-white rounded-2xl border border-luxury-border shadow-sm flex flex-col justify-between">

              <div>

                <div className="flex text-amber-500 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-amber-400 text-amber-400"
                    />
                  ))}
                </div>

                <p className="text-xs sm:text-sm text-charcoal/80 italic leading-relaxed">
                  "Finally, a true multi-brand marketplace that respects
                  the art of perfumery. The bottle size selector and note
                  pyramids gave me total clarity before purchasing."
                </p>

              </div>

              <div className="mt-6 pt-4 border-t border-luxury-border/50">

                <h5 className="font-serif font-bold text-charcoal text-sm">
                  Rohan Varma
                </h5>

                <span className="text-[11px] text-charcoal/50">
                  Verified Buyer • New Delhi
                </span>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ================================================= */}
      {/* 12. PERFUME DISCOVERY GUIDE */}
      {/* ================================================= */}

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-luxury-border shadow-sm">

          <div className="max-w-3xl mx-auto text-center space-y-4">

            <span className="text-xs font-bold uppercase tracking-widest text-gold block">
              The Perfumer's Wisdom
            </span>

            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-charcoal">
              Perfume Discovery Guide & Longevity Tips
            </h2>

            <p className="text-xs sm:text-sm text-charcoal/70 leading-relaxed">
              How to maximize sillage, store fine fragrances, and layer
              contrasting accords like a master nose.
            </p>

          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">

            {/* Tip 1 */}
            <div className="p-5 rounded-2xl bg-ivory border border-luxury-border/70 space-y-2">

              <span className="text-xs font-bold text-gold uppercase tracking-wider">
                Tip 01
              </span>

              <h4 className="font-serif text-lg font-bold text-charcoal">
                Hydrate Pulse Points
              </h4>

              <p className="text-xs text-charcoal/70 leading-relaxed">
                Fragrance molecules bond to lipids. Apply an unscented
                lotion or jojoba oil to wrists and neck before spraying
                to help fragrance last longer.
              </p>

            </div>

            {/* Tip 2 */}
            <div className="p-5 rounded-2xl bg-ivory border border-luxury-border/70 space-y-2">

              <span className="text-xs font-bold text-gold uppercase tracking-wider">
                Tip 02
              </span>

              <h4 className="font-serif text-lg font-bold text-charcoal">
                Never Rub Wrists
              </h4>

              <p className="text-xs text-charcoal/70 leading-relaxed">
                Friction creates heat that may alter delicate top notes
                such as citrus and bergamot. Let the fragrance dry naturally.
              </p>

            </div>

            {/* Tip 3 */}
            <div className="p-5 rounded-2xl bg-ivory border border-luxury-border/70 space-y-2">

              <span className="text-xs font-bold text-gold uppercase tracking-wider">
                Tip 03
              </span>

              <h4 className="font-serif text-lg font-bold text-charcoal">
                Store Away from Sunlight
              </h4>

              <p className="text-xs text-charcoal/70 leading-relaxed">
                UV rays and fluctuating humidity can affect fragrances.
                Keep your signature bottles in a cool, dark drawer or wardrobe.
              </p>

            </div>

          </div>
        </div>
      </section>

    </div>
  );
};

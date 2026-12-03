import React from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  ShieldCheck,
  Compass,
  ArrowRight,
  Layers
} from 'lucide-react';
import { motion } from 'framer-motion';

const reveal = {
  hidden: {
    opacity: 0,
    y: 20
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: [0.22, 1, 0.36, 1]
    }
  }
};

const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

const cardReveal = {
  hidden: {
    opacity: 0,
    y: 24
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1]
    }
  }
};

export const About = () => {
  return (
    <div className="space-y-16 sm:space-y-24 pb-20">
      {/* HERO SECTION */}
      <motion.section
        className="bg-charcoal text-ivory py-16 sm:py-24 border-b border-charcoal-light"
        initial="hidden"
        animate="visible"
        variants={stagger}
      >
        <motion.div
          className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6"
          variants={stagger}
        >
          <motion.span
            variants={reveal}
            className="inline-flex items-center gap-1.5 px-3 py-1 bg-gold/15 text-gold border border-gold/30 rounded-full text-xs font-semibold uppercase tracking-widest"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Our Philosophy</span>
          </motion.span>

          <motion.h1
            variants={reveal}
            className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-tight"
          >
            The Multi-Brand Fragrance Sanctuary
          </motion.h1>

          <motion.p
            variants={reveal}
            className="font-serif text-xl sm:text-2xl text-gold-light italic max-w-2xl mx-auto font-normal"
          >
            "Fragrance Hub brings together iconic fragrance brands and timeless scents in one destination, making it easier for everyone to discover their signature fragrance."
          </motion.p>

          <motion.p
            variants={reveal}
            className="text-xs sm:text-sm text-ivory/70 max-w-2xl mx-auto leading-relaxed font-light"
          >
            We are not a single perfume manufacturer. We are an elevated multi-brand marketplace dedicated to the appreciation of olfactory art, allowing fragrance lovers to explore, compare, and collect scents from the world's most distinguished fragrance houses without bias.
          </motion.p>
        </motion.div>
      </motion.section>

      {/* WHY FRAGRANCE HUB */}
      <motion.section
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        variants={stagger}
      >
        <motion.div
          className="text-center max-w-2xl mx-auto mb-12 sm:mb-16"
          variants={reveal}
        >
          <span className="text-xs uppercase font-bold tracking-widest text-gold block mb-1">
            Built for Fragrance Lovers
          </span>

          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-charcoal">
            Why Shop at Fragrance Hub?
          </h2>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          variants={stagger}
        >
          {/* CARD 1 */}
          <motion.div
            variants={cardReveal}
            whileHover={{ y: -8 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="group relative bg-white p-8 rounded-3xl border border-luxury-border shadow-sm space-y-4 transform-gpu"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-3xl shadow-luxury opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            />
            <div className="relative w-12 h-12 rounded-2xl bg-gold/15 text-gold flex items-center justify-center">
              <Layers className="w-6 h-6 stroke-[1.8]" />
            </div>

            <h3 className="relative font-serif text-xl font-bold text-charcoal">
              Multi-Brand Neutrality
            </h3>

            <p className="relative text-xs sm:text-sm text-charcoal/70 leading-relaxed font-light">
              Unlike single-brand boutiques, Fragrance Hub offers completely unbiased comparisons. Compare Dior's fresh bergamot against Lattafa's smoky oud and Tom Ford's rare woods side-by-side.
            </p>
          </motion.div>

          {/* CARD 2 */}
          <motion.div
            variants={cardReveal}
            whileHover={{ y: -8 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="group relative bg-white p-8 rounded-3xl border border-luxury-border shadow-sm space-y-4 transform-gpu"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-3xl shadow-luxury opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            />
            <div className="relative w-12 h-12 rounded-2xl bg-gold/15 text-gold flex items-center justify-center">
              <Compass className="w-6 h-6 stroke-[1.8]" />
            </div>

            <h3 className="relative font-serif text-xl font-bold text-charcoal">
              Mood & Olfactory Diagnostics
            </h3>

            <p className="relative text-xs sm:text-sm text-charcoal/70 leading-relaxed font-light">
              We decode the mystery of perfume shopping online. Our signature Mood Finder and 7-stage Fragrance Match Quiz translate personal emotions and occasions into precise note pyramids.
            </p>
          </motion.div>

          {/* CARD 3 */}
          <motion.div
            variants={cardReveal}
            whileHover={{ y: -8 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="group relative bg-white p-8 rounded-3xl border border-luxury-border shadow-sm space-y-4 transform-gpu"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-3xl shadow-luxury opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            />
            <div className="relative w-12 h-12 rounded-2xl bg-gold/15 text-gold flex items-center justify-center">
              <ShieldCheck className="w-6 h-6 stroke-[1.8]" />
            </div>

            <h3 className="relative font-serif text-xl font-bold text-charcoal">
              Strict Authenticity Standards
            </h3>

            <p className="relative text-xs sm:text-sm text-charcoal/70 leading-relaxed font-light">
              Every bottle listed in our demonstration catalog mirrors authorized distributor stock, verified batch codes, and authentic luxury flacons direct from Paris, London, and Dubai.
            </p>
          </motion.div>
        </motion.div>
      </motion.section>

      {/* SCENT UNIVERSE SECTION */}
      <motion.section
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
      >
        <div className="bg-white rounded-3xl p-8 sm:p-14 border border-luxury-border shadow-sm grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          {/* LEFT CONTENT */}
          <motion.div variants={reveal} className="space-y-5">
            <span className="text-xs uppercase font-bold tracking-widest text-gold block">
              Bridging Eastern & Western Perfumery
            </span>

            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-charcoal leading-snug">
              From Parisian Couture to Arabian Bakhoor
            </h2>

            <p className="text-xs sm:text-sm text-charcoal/70 leading-relaxed font-light">
              Traditional department stores separate French designer scents from oriental agarwoods. Fragrance Hub unites them under one intuitive roof. Whether your heart yearns for Chanel's sparkling aldehydes or Rasasi's dark smoky leather, your journey begins here.
            </p>

            <div className="pt-2">
              <Link
                to="/shop"
                className="group inline-flex items-center gap-2 px-8 py-3.5 bg-charcoal text-ivory hover:bg-gold rounded-full text-xs uppercase tracking-widest font-semibold transition-colors shadow-md"
              >
                <span>Explore The Complete Catalog</span>
                <ArrowRight className="w-4 h-4 transform-gpu group-hover:translate-x-1 transition-transform duration-200" />
              </Link>
            </div>
          </motion.div>

          {/* RIGHT IMAGE */}
          <motion.div
            variants={{
              hidden: {
                opacity: 0,
                x: 32,
                scale: 0.97
              },
              visible: {
                opacity: 1,
                x: 0,
                scale: 1,
                transition: {
                  duration: 0.7,
                  ease: [0.22, 1, 0.36, 1]
                }
              }
            }}
            className="aspect-[4/3] rounded-2xl overflow-hidden bg-ivory shadow-md"
          >
            <img
              src="https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=800&q=80"
              alt="Fragrance Hub Collection"
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover transform-gpu hover:scale-105 transition-transform duration-700 ease-out"
            />
          </motion.div>
        </div>
      </motion.section>
    </div>
  );
};

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export const CategoryCard = ({ category }) => {
  const getFilterUrl = () => {
    if (category.type === 'gender') {
      return `/shop?gender=${category.filterParam}`;
    }
    if (category.type === 'category') {
      return `/shop?category=${encodeURIComponent(category.filterParam)}`;
    }
    if (category.type === 'family') {
      return `/shop?family=${encodeURIComponent(category.filterParam)}`;
    }
    if (category.type === 'special') {
      return `/shop?special=${category.filterParam}`;
    }
    return '/shop';
  };

  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ duration: 0.3 }}
      className="group relative bg-white rounded-2xl overflow-hidden border border-luxury-border shadow-card hover:shadow-luxury-hover transition-all duration-300 flex flex-col justify-between"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-ivory">
        <img
          src={category.image}
          alt={category.title}
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/20 to-transparent" />
        
        <div className="absolute top-3 right-3">
          <span className="px-2.5 py-1 text-[10px] uppercase font-bold tracking-wider bg-white/90 backdrop-blur-sm text-charcoal rounded-full">
            {category.itemCount}
          </span>
        </div>

        <div className="absolute bottom-3 left-4 right-4">
          <h3 className="font-serif text-xl sm:text-2xl font-bold text-white drop-shadow-sm">
            {category.title}
          </h3>
        </div>
      </div>

      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-3">
        <p className="text-xs text-charcoal/70 line-clamp-2 leading-relaxed">
          {category.description}
        </p>

        <Link
          to={getFilterUrl()}
          className="pt-2 flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-charcoal group-hover:text-gold transition-colors border-t border-luxury-border/60"
        >
          <span>Explore Collection</span>
          <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </motion.div>
  );
};


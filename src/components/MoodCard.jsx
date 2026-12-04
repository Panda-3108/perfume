import React, { memo } from 'react';
import { Sparkles, Heart, Shield, Zap, Moon, Crown, Sun, Coffee, Check } from 'lucide-react';

const iconMap = {
  Sparkles: Sparkles,
  Heart: Heart,
  Shield: Shield,
  Zap: Zap,
  Moon: Moon,
  Crown: Crown,
  Sun: Sun,
  Coffee: Coffee
};

export const MoodCard = memo(({ mood, isSelected, onSelect }) => {
  const IconComponent = iconMap[mood.icon] || Sparkles;

  return (
    <button
      type="button"
      onClick={() => onSelect(mood)}
      className={`text-left w-full relative rounded-2xl overflow-hidden transition-[transform,background-color,border-color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:scale-[1.015] active:scale-[0.98] p-4 sm:p-5 flex flex-col justify-between border transform-gpu ${
        isSelected
          ? 'bg-charcoal text-ivory border-gold ring-2 ring-gold/40 shadow-xl'
          : 'bg-white hover:bg-ivory text-charcoal border-luxury-border shadow-card hover:border-gold/40'
      }`}
    >
      {/* Background Subtle Ambience */}
      <div className="flex items-start justify-between w-full mb-3">
        <div
          className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors duration-200 ${
            isSelected
              ? 'bg-gold text-charcoal'
              : 'bg-beige/40 text-gold'
          }`}
        >
          <IconComponent className="w-5 h-5 stroke-[2]" />
        </div>

        {isSelected && (
          <span className="flex items-center gap-1 text-[11px] font-semibold text-gold bg-gold/10 border border-gold/30 px-2 py-0.5 rounded-full">
            <Check className="w-3 h-3" />
            <span>Active</span>
          </span>
        )}
      </div>

      <div>
        <h4 className="font-serif text-lg font-bold tracking-wide mb-1">
          {mood.name}
        </h4>
        <p
          className={`text-xs line-clamp-2 leading-relaxed ${
            isSelected ? 'text-ivory/80' : 'text-charcoal/60'
          }`}
        >
          {mood.description}
        </p>

        {/* Key Notes Pills */}
        <div className="flex flex-wrap gap-1.5 mt-3 pt-3 border-t border-luxury-border/30">
          {mood.keyNotes.slice(0, 3).map((note, idx) => (
            <span
              key={idx}
              className={`text-[10px] px-2 py-0.5 rounded-md font-medium ${
                isSelected
                  ? 'bg-ivory/10 text-gold-light'
                  : 'bg-ivory text-charcoal/70 border border-luxury-border'
              }`}
            >
              {note}
            </span>
          ))}
        </div>
      </div>
    </button>
  );
});

MoodCard.displayName = 'MoodCard';

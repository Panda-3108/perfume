import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';
import { useCart } from '../context/CartContext';

export const Toast = () => {
  const { toastMessage } = useCart();

  if (!toastMessage) return null;

  const icons = {
    success: <CheckCircle2 className="w-5 h-5 text-gold flex-shrink-0" />,
    error: <AlertCircle className="w-5 h-5 text-rose-500 flex-shrink-0" />,
    info: <Info className="w-5 h-5 text-charcoal-light flex-shrink-0" />
  };

  return (
    <AnimatePresence>
      <motion.div
        key={toastMessage.id}
        initial={{ opacity: 0, y: 50, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.95 }}
        transition={{ duration: 0.2 }}
        className="fixed bottom-20 md:bottom-8 right-4 md:right-8 z-50 flex items-center gap-3 px-5 py-3.5 bg-charcoal text-ivory rounded-xl shadow-2xl border border-gold/30 max-w-md"
      >
        {icons[toastMessage.type] || icons.success}
        <p className="text-sm font-medium tracking-wide leading-snug">{toastMessage.message}</p>
      </motion.div>
    </AnimatePresence>
  );
};


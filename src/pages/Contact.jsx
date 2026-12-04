import React, { useState } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  ChevronDown,
  Send,
  CheckCircle2
} from 'lucide-react';
import { useCartActions } from '../context/CartContext';
import { motion, AnimatePresence } from 'framer-motion';

const fadeUp = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.38, ease: [0.22, 1, 0.36, 1] }
  }
};

const stagger = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.04 }
  }
};

const reveal = {
  initial: { opacity: 0, y: 14 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.04 },
  transition: { duration: 0.38, ease: [0.22, 1, 0.36, 1] }
};

const faqs = [
  {
    q: "Are all perfumes featured on Fragrance Hub authentic?",
    a: "Yes. All fragrances featured in our catalog represent genuine international and Middle Eastern brand formulations with authentic batch and safety specifications."
  },
  {
    q: "How does the Mood-Based Fragrance Finder work?",
    a: "Our signature Mood Finder utilizes emotional scent-mapping science. Certain aromatic compounds (e.g. lavender for relaxation, citrus for vitality, oud for confidence) stimulate neurological response pathways. We pair those exact botanical and resin notes with matching perfumes."
  },
  {
    q: "How are different bottle sizes priced?",
    a: "When you select sizes like 30ml, 50ml, or 100ml, our demo engine dynamically computes scaled pricing based on standard luxury millilitre volume ratios."
  },
  {
    q: "What is your shipping and return policy?",
    a: "All orders above ₹2,500 receive complimentary express insured courier delivery. Unopened, factory-sealed flacons are eligible for a 7-day hassle-free return or exchange."
  },
  {
    q: "Do you manufacture your own fragrances?",
    a: "No. Fragrance Hub is strictly a multi-brand discovery marketplace showcasing iconic independent fashion houses and master perfumers from across the globe."
  }
];

export const Contact = () => {
  const { showToast } = useCartActions();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = {};

    if (!formData.name.trim())
      newErrors.name = 'Please provide your name';

    if (!formData.email.trim() || !formData.email.includes('@'))
      newErrors.email = 'Valid email is required';

    if (!formData.subject.trim())
      newErrors.subject = 'Subject is required';

    if (!formData.message.trim() || formData.message.length < 10)
      newErrors.message = 'Message must be at least 10 characters';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setSubmitted(true);

    showToast(
      'Your message has been received! Our concierge will respond shortly.'
    );
  };

  const inputClass = (field) =>
    `w-full px-3.5 py-2.5 bg-ivory rounded-xl text-xs border ${
      errors[field] ? 'border-rose-500' : 'border-luxury-border'
    } focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/10 transition-[border-color,box-shadow] duration-200`;

  const labelClass =
    'text-xs uppercase font-bold tracking-wider text-charcoal block mb-1.5';

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={stagger}
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-16 space-y-16"
    >
      {/* PAGE HEADER */}
      <motion.div
        variants={fadeUp}
        className="text-center max-w-2xl mx-auto"
      >
        <span className="text-xs uppercase font-bold tracking-widest text-gold block mb-2">
          Concierge & Support
        </span>

        <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-charcoal">
          Get in Touch With Us
        </h1>

        <p className="text-xs sm:text-sm text-charcoal/70 mt-3 leading-relaxed">
          Need personalized advice picking a signature perfume, tracking an
          order, or inquiring about brand collections? Our olfactory advisors
          are here to help.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* CONTACT FORM */}
        <motion.div
          {...reveal}
          className="lg:col-span-7 bg-white p-6 sm:p-10 rounded-3xl border border-luxury-border shadow-sm"
        >
          <h2 className="font-serif text-2xl font-bold text-charcoal mb-6">
            Send a Concierge Inquiry
          </h2>

          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.96, y: 14 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3 }}
                className="p-8 bg-emerald-50 border border-emerald-200 rounded-2xl text-center space-y-3"
              >
                <motion.div
                  initial={{ scale: 0, rotate: -30 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{
                    type: 'spring',
                    stiffness: 200,
                    damping: 14
                  }}
                >
                  <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                </motion.div>

                <h4 className="font-serif text-xl font-bold text-charcoal">
                  Message Delivered
                </h4>

                <p className="text-xs text-charcoal/70 max-w-sm mx-auto">
                  Thank you, {formData.name}. Your inquiry regarding "
                  {formData.subject}" has been delivered. We typically respond
                  within 2 to 4 business hours.
                </p>

                <motion.button
                  whileHover={{ scale: 1.03, y: -2 }}
                  whileTap={{ scale: 0.96 }}
                  transition={{ duration: 0.16 }}
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({
                      name: '',
                      email: '',
                      subject: '',
                      message: ''
                    });
                    setErrors({});
                  }}
                  className="mt-4 px-6 py-2 bg-charcoal text-ivory text-xs rounded-full hover:bg-gold transition-colors transform-gpu"
                >
                  Send Another Message
                </motion.button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                onSubmit={handleSubmit}
                className="space-y-4"
              >
                {/* NAME AND EMAIL */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    {
                      name: 'name',
                      label: 'Your Name *',
                      placeholder: 'e.g. Alisha Mehta',
                      type: 'text'
                    },
                    {
                      name: 'email',
                      label: 'Email Address *',
                      placeholder: 'e.g. alisha@example.com',
                      type: 'email'
                    }
                  ].map((field) => (
                    <div key={field.name}>
                      <label className={labelClass}>
                        {field.label}
                      </label>

                      <input
                        type={field.type}
                        name={field.name}
                        value={formData[field.name]}
                        onChange={handleChange}
                        placeholder={field.placeholder}
                        className={inputClass(field.name)}
                      />

                      <AnimatePresence>
                        {errors[field.name] && (
                          <motion.span
                            initial={{ opacity: 0, y: -4 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -4 }}
                            transition={{ duration: 0.18 }}
                            className="text-[10px] text-rose-500 mt-1 block"
                          >
                            {errors[field.name]}
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </div>
                  ))}
                </div>

                {/* SUBJECT */}
                <div>
                  <label className={labelClass}>
                    Subject *
                  </label>

                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="e.g. Recommendation for evening wedding fragrance"
                    className={inputClass('subject')}
                  />

                  <AnimatePresence>
                    {errors.subject && (
                      <motion.span
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.18 }}
                        className="text-[10px] text-rose-500 mt-1 block"
                      >
                        {errors.subject}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </div>

                {/* MESSAGE */}
                <div>
                  <label className={labelClass}>
                    Message Details *
                  </label>

                  <textarea
                    rows="5"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us what you're looking for, or any questions about specific notes or brands..."
                    className={`${inputClass('message')} resize-y`}
                  />

                  <AnimatePresence>
                    {errors.message && (
                      <motion.span
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.18 }}
                        className="text-[10px] text-rose-500 mt-1 block"
                      >
                        {errors.message}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </div>

                {/* SUBMIT */}
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ duration: 0.16 }}
                  className="w-full sm:w-auto px-8 py-3.5 bg-charcoal hover:bg-gold text-ivory text-xs uppercase tracking-widest font-semibold rounded-2xl transition-colors shadow-md flex items-center justify-center gap-2 transform-gpu"
                >
                  <span>Send Message</span>
                  <Send className="w-3.5 h-3.5" />
                </motion.button>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>

        {/* RIGHT SIDE */}
        <motion.div
          {...reveal}
          transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 space-y-6"
        >
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-luxury-border shadow-sm space-y-6">
            <h3 className="font-serif text-xl font-bold text-charcoal pb-3 border-b border-luxury-border">
              Customer Support Center
            </h3>

            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="space-y-4"
            >
              {[
                {
                  icon: Mail,
                  title: 'Email Concierge',
                  content: 'concierge@fragrancehub.luxury',
                  href: 'mailto:concierge@fragrancehub.luxury'
                },
                {
                  icon: Phone,
                  title: 'Telephone Inquiries',
                  content: '+91 (022) 8000-SCENT'
                },
                {
                  icon: Clock,
                  title: 'Advisory Hours',
                  content: 'Monday – Saturday: 10:00 AM – 8:00 PM IST'
                },
                {
                  icon: MapPin,
                  title: 'Fragrance Hub Marketplace',
                  content: 'Bandra Kurla Complex, Mumbai, Maharashtra 400051'
                }
              ].map((item) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.title}
                    variants={fadeUp}
                    className="flex items-start gap-3 text-xs group"
                  >
                    <div className="p-2.5 rounded-xl bg-beige/40 text-gold flex-shrink-0 transform-gpu group-hover:scale-105 transition-transform duration-200">
                      <Icon className="w-4 h-4" />
                    </div>

                    <div>
                      <span className="font-bold text-charcoal block">
                        {item.title}
                      </span>

                      {item.href ? (
                        <a
                          href={item.href}
                          className="text-charcoal/70 hover:text-gold transition-colors"
                        >
                          {item.content}
                        </a>
                      ) : (
                        <span className="text-charcoal/70">
                          {item.content}
                        </span>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>

            {/* SOCIAL LINKS */}
            <div className="pt-4 border-t border-luxury-border">
              <span className="text-xs uppercase font-bold tracking-wider text-charcoal block mb-3">
                Follow Our Olfactory Journal:
              </span>

              <div className="flex items-center flex-wrap gap-3 text-xs text-charcoal/70">
                {['Instagram', 'Pinterest', 'YouTube'].map((social) => (
                  <motion.span
                    key={social}
                    whileHover={{ y: -2, scale: 1.03 }}
                    whileTap={{ scale: 0.96 }}
                    transition={{ duration: 0.16 }}
                    className="px-3 py-1.5 rounded-lg bg-ivory border border-luxury-border hover:border-gold cursor-pointer transition-colors transform-gpu"
                  >
                    {social}
                  </motion.span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* FAQ SECTION */}
      <motion.div
        {...reveal}
        id="faq"
        className="max-w-4xl mx-auto pt-8"
      >
        <div className="text-center mb-8">
          <span className="text-xs uppercase font-bold tracking-widest text-gold block mb-1">
            Answers & Clarifications
          </span>

          <h2 className="font-serif text-3xl font-bold text-charcoal">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openFaq === idx;

            return (
              <div
                key={idx}
                className="bg-white rounded-2xl border border-luxury-border overflow-hidden shadow-sm"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 text-sm font-semibold text-charcoal"
                >
                  <span className="font-serif">
                    {faq.q}
                  </span>

                  <span
                    className={`flex-shrink-0 transform-gpu transition-transform duration-200 ease-out ${
                      isOpen ? 'rotate-180' : 'rotate-0'
                    }`}
                  >
                    <ChevronDown
                      className={`w-4 h-4 ${
                        isOpen ? 'text-gold' : 'text-charcoal/40'
                      }`}
                    />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{
                        height: { duration: 0.25, ease: [0.22, 1, 0.36, 1] },
                        opacity: { duration: 0.2 }
                      }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-5 text-xs text-charcoal/70 leading-relaxed border-t border-luxury-border/40 pt-3">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </motion.div>
    </motion.div>
  );
};

import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { Truck, RotateCcw, ShieldCheck, FileText, ArrowRight, HelpCircle } from 'lucide-react';
import { CONTACT_INFO } from '../data/siteConfig';

const SUPPORT_SECTIONS = {
  shipping: {
    eyebrow: 'Delivery & Dispatch',
    title: 'Shipping Information',
    subtitle: 'Insured luxury courier delivery crafted to protect delicate glass flacons from our sanctuary to your doorstep.',
    icon: Truck,
    items: [
      {
        heading: 'Complimentary Express Delivery',
        body: 'All orders above ₹2,500 qualify for complimentary insured express shipping across major metropolitan and regional pin codes.',
      },
      {
        heading: 'Protective Luxury Packaging',
        body: 'Every perfume flacon is cushioned in custom shock-absorbent wrapping and temperature-conscious outer cartons to preserve fragrance integrity.',
      },
      {
        heading: 'Dispatch & Transit Timelines',
        body: 'Orders are curated and dispatched within 24–48 business hours. Metro deliveries typically arrive within 2–4 business days; other regions within 4–7 business days.',
      },
      {
        heading: 'Order Tracking & Concierge Support',
        body: `Once dispatched, tracking details are shared automatically. For urgent delivery requests, write to ${CONTACT_INFO.email}.`,
      },
    ],
  },
  returns: {
    eyebrow: 'Peace of Mind',
    title: 'Returns & Refunds',
    subtitle: 'A transparent 7-day return and exchange standard designed around authenticity and collector confidence.',
    icon: RotateCcw,
    items: [
      {
        heading: '7-Day Sealed Bottle Guarantee',
        body: 'Unopened, factory-sealed flacons in their original pristine cellophane and outer presentation box are eligible for return or exchange within 7 days of delivery.',
      },
      {
        heading: 'Damaged or Incorrect Items',
        body: 'If a bottle arrives damaged in transit or differs from your order, notify our concierge within 48 hours with photos for an immediate replacement or full refund.',
      },
      {
        heading: 'Hygiene & Authenticity Standard',
        body: 'To guarantee every guest receives untouched, authentic fragrances, opened or sprayed bottles cannot be restocked unless defective upon arrival.',
      },
      {
        heading: 'Refund Processing',
        body: 'Approved refunds are initiated within 3–5 business days after quality inspection and credited back to your original payment method.',
      },
    ],
  },
  privacy: {
    eyebrow: 'Data & Trust',
    title: 'Privacy Policy',
    subtitle: 'How Fragrance Hub respects, safeguards, and handles your personal preferences and account details.',
    icon: ShieldCheck,
    items: [
      {
        heading: 'Information We Collect',
        body: 'We only collect details you voluntarily provide—such as your name, email address, saved wishlist scents, bag items, and concierge inquiries.',
      },
      {
        heading: 'How Your Preferences Are Used',
        body: 'Your quiz selections, saved favorites, and account details are used strictly to personalize your olfactory discovery experience and fulfill orders.',
      },
      {
        heading: 'Local Storage & Session Convenience',
        body: 'Shopping bag, wishlist, and sign-in preferences are stored securely in your browser so your curated collection remains intact across visits.',
      },
      {
        heading: 'Your Rights & Contact',
        body: `You may request updates or deletion of any stored inquiry details at any time by contacting ${CONTACT_INFO.email}.`,
      },
    ],
  },
  terms: {
    eyebrow: 'Marketplace Standards',
    title: 'Terms & Conditions',
    subtitle: 'Guidelines governing your browsing, discovery, and shopping experience on Fragrance Hub.',
    icon: FileText,
    items: [
      {
        heading: 'Multi-Brand Marketplace Role',
        body: 'Fragrance Hub is an independent, curated multi-brand fragrance marketplace. All designer and niche house trademarks remain the property of their respective owners.',
      },
      {
        heading: 'Pricing & Product Descriptions',
        body: 'Bottle sizes, note pyramids, and listed prices are presented with care. Demonstration checkout flows are provided for catalog and portfolio exploration.',
      },
      {
        heading: 'Fair Use & Intellectual Property',
        body: 'Editorial copy, curated mood mappings, and site design assets may not be reproduced or redistributed commercially without prior permission.',
      },
      {
        heading: 'Customer Care Resolution',
        body: `Questions regarding orders, policies, or terms can be directed to our concierge team during ${CONTACT_INFO.hours}.`,
      },
    ],
  },
};

const POLICY_TABS = [
  { key: 'shipping', label: 'Shipping Info', to: '/shipping' },
  { key: 'returns', label: 'Returns & Refunds', to: '/returns' },
  { key: 'privacy', label: 'Privacy Policy', to: '/privacy-policy' },
  { key: 'terms', label: 'Terms & Conditions', to: '/terms' },
];

export const SupportInfo = ({ section = 'shipping' }) => {
  const shouldReduceMotion = useReducedMotion();
  const data = SUPPORT_SECTIONS[section] || SUPPORT_SECTIONS.shipping;
  const Icon = data.icon;

  return (
    <div className="bg-ivory min-h-[75vh] py-12 sm:py-16 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: shouldReduceMotion ? 0.15 : 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="text-center space-y-4"
        >
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-gold/15 border border-gold/30 text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-dark">
            <Icon className="w-3.5 h-3.5 text-gold" />
            <span>{data.eyebrow}</span>
          </span>

          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-charcoal">
            {data.title}
          </h1>

          <p className="text-xs sm:text-sm text-charcoal/70 max-w-2xl mx-auto leading-relaxed font-light">
            {data.subtitle}
          </p>
        </motion.div>

        {/* Quick Policy Switcher */}
        <nav
          aria-label="Customer support policies"
          className="flex flex-wrap items-center justify-center gap-2"
        >
          {POLICY_TABS.map((tab) => {
            const active = tab.key === section;
            return (
              <Link
                key={tab.key}
                to={tab.to}
                className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wider uppercase transition-colors duration-200 border ${
                  active
                    ? 'bg-charcoal text-ivory border-charcoal shadow-sm'
                    : 'bg-white text-charcoal/75 border-luxury-border hover:border-gold hover:text-charcoal'
                }`}
              >
                {tab.label}
              </Link>
            );
          })}
        </nav>

        {/* Policy Details Card */}
        <motion.div
          key={section}
          initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: shouldReduceMotion ? 0.15 : 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="bg-white rounded-3xl p-6 sm:p-10 border border-luxury-border shadow-card space-y-6"
        >
          {data.items.map((item, idx) => (
            <div
              key={item.heading}
              className={idx !== 0 ? 'pt-6 border-t border-luxury-border/70' : ''}
            >
              <h2 className="font-serif text-lg sm:text-xl font-bold text-charcoal mb-2">
                {item.heading}
              </h2>
              <p className="text-xs sm:text-sm text-charcoal/75 leading-relaxed font-light">
                {item.body}
              </p>
            </div>
          ))}
        </motion.div>

        {/* Concierge Action Bar */}
        <div className="bg-beige/40 border border-gold/30 rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-center sm:text-left">
            <div className="w-10 h-10 rounded-full bg-gold/15 text-gold-dark hidden sm:flex items-center justify-center shrink-0">
              <HelpCircle className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif text-lg font-bold text-charcoal">
                Still have questions?
              </h3>
              <p className="text-xs text-charcoal/70">
                Our fragrance concierge is available {CONTACT_INFO.hours}.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-charcoal hover:bg-gold text-ivory hover:text-charcoal text-xs uppercase tracking-widest font-semibold transition-colors duration-200"
            >
              <span>Contact Concierge</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

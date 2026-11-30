import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, MessageSquare, ChevronDown, ChevronUp, Send, CheckCircle2 } from 'lucide-react';
import { useCart } from '../context/CartContext';

export const Contact = () => {
  const { showToast } = useCart();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const [openFaq, setOpenFaq] = useState(0);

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

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Please provide your name';
    if (!formData.email.trim() || !formData.email.includes('@')) newErrors.email = 'Valid email is required';
    if (!formData.subject.trim()) newErrors.subject = 'Subject is required';
    if (!formData.message.trim() || formData.message.length < 10) newErrors.message = 'Message must be at least 10 characters';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setSubmitted(true);
    showToast('Your message has been received! Our concierge will respond shortly.');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-16 space-y-16">
      {/* Page Header */}
      <div className="text-center max-w-2xl mx-auto">
        <span className="text-xs uppercase font-bold tracking-widest text-gold block mb-2">
          Concierge & Support
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-charcoal">
          Get in Touch With Us
        </h1>
        <p className="text-xs sm:text-sm text-charcoal/70 mt-3 leading-relaxed">
          Need personalized advice picking a signature perfume, tracking an order, or inquiring about brand collections? Our olfactory advisors are here to help.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left Column: Contact Form */}
        <div className="lg:col-span-7 bg-white p-6 sm:p-10 rounded-3xl border border-luxury-border shadow-sm">
          <h2 className="font-serif text-2xl font-bold text-charcoal mb-6">
            Send a Concierge Inquiry
          </h2>

          {submitted ? (
            <div className="p-8 bg-emerald-50 border border-emerald-200 rounded-2xl text-center space-y-3">
              <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
              <h4 className="font-serif text-xl font-bold text-charcoal">Message Delivered</h4>
              <p className="text-xs text-charcoal/70 max-w-sm mx-auto">
                Thank you, {formData.name}. Your inquiry regarding "{formData.subject}" has been delivered. We typically respond within 2 to 4 business hours.
              </p>
              <button
                onClick={() => {
                  setSubmitted(false);
                  setFormData({ name: '', email: '', subject: '', message: '' });
                }}
                className="mt-4 px-6 py-2 bg-charcoal text-ivory text-xs rounded-full hover:bg-gold transition-colors"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs uppercase font-bold tracking-wider text-charcoal block mb-1.5">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g. Alisha Mehta"
                    className={`w-full px-3.5 py-2.5 bg-ivory rounded-xl text-xs border ${
                      errors.name ? 'border-rose-500' : 'border-luxury-border'
                    } focus:outline-none focus:border-gold`}
                  />
                  {errors.name && <span className="text-[10px] text-rose-500 mt-1 block">{errors.name}</span>}
                </div>

                <div>
                  <label className="text-xs uppercase font-bold tracking-wider text-charcoal block mb-1.5">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="e.g. alisha@example.com"
                    className={`w-full px-3.5 py-2.5 bg-ivory rounded-xl text-xs border ${
                      errors.email ? 'border-rose-500' : 'border-luxury-border'
                    } focus:outline-none focus:border-gold`}
                  />
                  {errors.email && <span className="text-[10px] text-rose-500 mt-1 block">{errors.email}</span>}
                </div>
              </div>

              <div>
                <label className="text-xs uppercase font-bold tracking-wider text-charcoal block mb-1.5">
                  Subject *
                </label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="e.g. Recommendation for evening wedding fragrance"
                  className={`w-full px-3.5 py-2.5 bg-ivory rounded-xl text-xs border ${
                    errors.subject ? 'border-rose-500' : 'border-luxury-border'
                  } focus:outline-none focus:border-gold`}
                />
                {errors.subject && <span className="text-[10px] text-rose-500 mt-1 block">{errors.subject}</span>}
              </div>

              <div>
                <label className="text-xs uppercase font-bold tracking-wider text-charcoal block mb-1.5">
                  Message Details *
                </label>
                <textarea
                  rows="5"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us what you're looking for, or any questions about specific notes or brands..."
                  className={`w-full px-3.5 py-2.5 bg-ivory rounded-xl text-xs border ${
                    errors.message ? 'border-rose-500' : 'border-luxury-border'
                  } focus:outline-none focus:border-gold`}
                />
                {errors.message && <span className="text-[10px] text-rose-500 mt-1 block">{errors.message}</span>}
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto px-8 py-3.5 bg-charcoal hover:bg-gold text-ivory text-xs uppercase tracking-widest font-semibold rounded-2xl transition-all shadow-md flex items-center justify-center gap-2"
              >
                <span>Send Message</span>
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          )}
        </div>

        {/* Right Column: Contact Cards & Social Info */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-luxury-border shadow-sm space-y-6">
            <h3 className="font-serif text-xl font-bold text-charcoal pb-3 border-b border-luxury-border">
              Customer Support Center
            </h3>

            <div className="space-y-4">
              <div className="flex items-start gap-3 text-xs">
                <div className="p-2.5 rounded-xl bg-beige/40 text-gold flex-shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <span className="font-bold text-charcoal block">Email Concierge</span>
                  <a href="mailto:concierge@fragrancehub.luxury" className="text-charcoal/70 hover:text-gold">
                    concierge@fragrancehub.luxury
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 text-xs">
                <div className="p-2.5 rounded-xl bg-beige/40 text-gold flex-shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <span className="font-bold text-charcoal block">Telephone Inquiries</span>
                  <span className="text-charcoal/70">+91 (022) 8000-SCENT</span>
                </div>
              </div>

              <div className="flex items-start gap-3 text-xs">
                <div className="p-2.5 rounded-xl bg-beige/40 text-gold flex-shrink-0">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <span className="font-bold text-charcoal block">Advisory Hours</span>
                  <span className="text-charcoal/70">Monday – Saturday: 10:00 AM – 8:00 PM IST</span>
                </div>
              </div>

              <div className="flex items-start gap-3 text-xs">
                <div className="p-2.5 rounded-xl bg-beige/40 text-gold flex-shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <span className="font-bold text-charcoal block">Fragrance Hub Marketplace</span>
                  <span className="text-charcoal/70">Bandra Kurla Complex, Mumbai, Maharashtra 400051</span>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="pt-4 border-t border-luxury-border">
              <span className="text-xs uppercase font-bold tracking-wider text-charcoal block mb-3">
                Follow Our Olfactory Journal:
              </span>
              <div className="flex items-center gap-3 text-xs text-charcoal/70">
                <span className="px-3 py-1.5 rounded-lg bg-ivory border border-luxury-border hover:border-gold cursor-pointer transition-colors">
                  Instagram
                </span>
                <span className="px-3 py-1.5 rounded-lg bg-ivory border border-luxury-border hover:border-gold cursor-pointer transition-colors">
                  Pinterest
                </span>
                <span className="px-3 py-1.5 rounded-lg bg-ivory border border-luxury-border hover:border-gold cursor-pointer transition-colors">
                  YouTube
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Frequently Asked Questions Accordion */}
      <div id="faq" className="max-w-4xl mx-auto pt-8">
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
                className="bg-white rounded-2xl border border-luxury-border overflow-hidden transition-all shadow-sm"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  className="w-full p-5 text-left flex items-center justify-between text-sm font-semibold text-charcoal"
                >
                  <span className="font-serif">{faq.q}</span>
                  {isOpen ? <ChevronUp className="w-4 h-4 text-gold flex-shrink-0" /> : <ChevronDown className="w-4 h-4 text-charcoal/40 flex-shrink-0" />}
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 text-xs text-charcoal/70 leading-relaxed border-t border-luxury-border/40 pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};


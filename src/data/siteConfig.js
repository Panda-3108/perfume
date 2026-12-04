/**
 * Central site contact details and configurable social media URLs.
 * Replace the placeholder social URLs with your official brand profiles when ready.
 */
export const CONTACT_INFO = {
  email: 'concierge@fragrancehub.luxury',
  phoneDisplay: '+91 (022) 8000-SCENT',
  phoneHref: 'tel:+912280007236',
  location: 'Bandra Kurla Complex, Mumbai, Maharashtra 400051',
  hours: 'Mon – Sat: 10:00 AM – 8:00 PM IST',
};

export const SOCIAL_LINKS = [
  {
    id: 'instagram',
    name: 'Instagram',
    href: 'https://www.instagram.com/',
    ariaLabel: 'Visit Fragrance Hub on Instagram (opens in a new tab)',
    external: true,
  },
  {
    id: 'facebook',
    name: 'Facebook',
    href: 'https://www.facebook.com/',
    ariaLabel: 'Visit Fragrance Hub on Facebook (opens in a new tab)',
    external: true,
  },
  {
    id: 'whatsapp',
    name: 'WhatsApp',
    href: 'https://wa.me/912280007236',
    ariaLabel: 'Chat with Fragrance Hub on WhatsApp (opens in a new tab)',
    external: true,
  },
  {
    id: 'youtube',
    name: 'YouTube',
    href: 'https://www.youtube.com/',
    ariaLabel: 'Watch Fragrance Hub on YouTube (opens in a new tab)',
    external: true,
  },
  {
    id: 'pinterest',
    name: 'Pinterest',
    href: 'https://www.pinterest.com/',
    ariaLabel: 'Explore Fragrance Hub on Pinterest (opens in a new tab)',
    external: true,
  },
  {
    id: 'email',
    name: 'Email',
    href: `mailto:${CONTACT_INFO.email}`,
    ariaLabel: `Email Fragrance Hub at ${CONTACT_INFO.email}`,
    external: false,
  },
];

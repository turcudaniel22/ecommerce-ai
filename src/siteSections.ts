export type SupportSection = 'overview' | 'shipping' | 'returns' | 'faq' | 'track-order'

export type GuideTopic = 'guide' | 'application' | 'layering' | 'care'

export interface GuideTopicContent {
  eyebrow: string
  title: string
  lede: string
  highlights: string[]
  cta: string
  cards: { title: string; copy: string }[]
}

export const GUIDE_TOPIC_LABELS: Record<GuideTopic, string> = {
  guide: 'The Basics',
  application: 'Application',
  layering: 'The Art of Layering',
  care: 'Conservation'
}

export const GUIDE_TOPIC_CONTENT: Record<GuideTopic, GuideTopicContent> = {
  guide: {
    eyebrow: 'The Artisanal Guide',
    title: 'The Fundamentals of Scent',
    lede: 'Understanding the structure, concentration, and evolution of our extraits.',
    highlights: [
      'Top, Heart, and Base note evolution',
      'The difference between Eau de Parfum and Extrait',
      'How natural ingredients react to skin chemistry'
    ],
    cta: 'Discover your signature',
    cards: [
      { title: 'The Pyramid', copy: 'Fragrances are built in three acts. The top notes provide the first impression, while the base notes linger for days.' },
      { title: 'Concentration', copy: 'Our compositions are high-concentration elixirs, containing 25-40% rare essential oils.' }
    ]
  },
  application: {
    eyebrow: 'The Ritual',
    title: 'Precision Application',
    lede: 'How to mist, pulse, and wear your composition for maximum resonance.',
    highlights: [
      'Ideal pulse points for projection',
      'The "mist and walk" technique',
      'Why you should never rub your wrists'
    ],
    cta: 'Enhance your presence',
    cards: [
      { title: 'Heat Points', copy: 'Apply to areas where the blood vessels are closest to the skin: wrists, neck, and behind the knees.' },
      { title: 'Hair & Fabric', copy: 'Mist lightly on hair or natural fabrics like wool and silk for a longer-lasting, subtle trail.' }
    ]
  },
  layering: {
    eyebrow: 'Bespoke Olfaction',
    title: 'The Art of Layering',
    lede: 'Compose your own unique scent profile by combining complementary rare essences.',
    highlights: [
      'Matching base weights',
      'The "Heavy to Light" rule',
      'Creating seasonal variations'
    ],
    cta: 'Start composing',
    cards: [
      { title: 'Foundation', copy: 'Start with a heavier, woody or ambery base before layering lighter floral or citrus notes on top.' },
      { title: 'Balance', copy: 'Aim for contrast. A spicy base can be beautifully elevated by a crisp, green top note.' }
    ]
  },
  care: {
    eyebrow: 'Longevity',
    title: 'Conservation & Care',
    lede: 'Preserve the integrity of your rare extraits through proper storage and handling.',
    highlights: [
      'The enemies of scent: Light, Heat, Humidity',
      'Optimal storage temperatures',
      'Recognizing oxidation'
    ],
    cta: 'Protect your investment',
    cards: [
      { title: 'Darkness', copy: 'Keep your bottles in their original boxes or a dark drawer. UV rays break down delicate molecules.' },
      { title: 'Stability', copy: 'Avoid the bathroom. Constant temperature fluctuations from showers can damage the fragrance structure.' }
    ]
  }
}

export type PolicyTab = 'shipping' | 'returns' | 'privacy' | 'terms'

export interface PolicyContent {
  eyebrow: string
  title: string
  lede: string
  sections: { title: string; copy: string }[]
}

export const POLICY_TAB_LABELS: Record<PolicyTab, string> = {
  shipping: 'Shipping',
  returns: 'Returns',
  privacy: 'Privacy',
  terms: 'Terms'
}

export const POLICY_TAB_CONTENT: Record<PolicyTab, PolicyContent> = {
  shipping: {
    eyebrow: 'Logistics',
    title: 'Shipping & Delivery',
    lede: 'Global fulfillment from our artisanal centers.',
    sections: [
      { title: 'Complimentary Delivery', copy: 'Standard shipping is complimentary on all orders over €150.' },
      { title: 'Dispatch Timeline', copy: 'Orders are processed within 24-48 business hours. Each bottle is hand-inspected before sealing.' }
    ]
  },
  returns: {
    eyebrow: 'Satisfaction',
    title: 'Returns & Exchanges',
    lede: 'Our policy regarding artisanal compositions.',
    sections: [
      { title: '14-Day Window', copy: 'Unopened and sealed products may be returned within 14 days of delivery.' },
      { title: 'Sample Sets', copy: 'Due to the nature of sample vials, discovery sets are final sale and non-returnable.' }
    ]
  },
  privacy: {
    eyebrow: 'Security',
    title: 'Privacy Policy',
    lede: 'How we protect your personal and olfactory data.',
    sections: [
      { title: 'Data Protection', copy: 'We use industry-standard encryption to protect your payment and contact information.' },
      { title: 'Third Parties', copy: 'Your data is never sold. We only share necessary info with our verified logistics partners.' }
    ]
  },
  terms: {
    eyebrow: 'Legal',
    title: 'Terms of Service',
    lede: 'The agreement between the Maison and the Client.',
    sections: [
      { title: 'Usage', copy: 'By accessing this site, you agree to our terms of conduct and intellectual property usage.' },
      { title: 'Intellectual Property', copy: 'All fragrance names, descriptions, and visual media are the property of Scentia Atelier.' }
    ]
  }
}

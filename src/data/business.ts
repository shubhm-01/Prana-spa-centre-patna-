export const BUSINESS = {
  brandName: 'Prana Spa Centre, Patna',
  shortName: 'PRANA',
  subtitle: 'SPA CENTRE · PATNA',
  tagline: 'A quieter moment in Sri Krishna Puri, Patna',
  address: 'Boring Road Crossing, Beside Karlo Automobiles, Sri Krishna Puri, Patna, Bihar 800001',
  mapsQuery:
    'Prana Spa Centre, Boring Road Crossing, Beside Karlo Automobiles, Sri Krishna Puri, Patna, Bihar 800001',
  phoneDisplay: '08210 976669',
  telHref: 'tel:+918210976669',
  whatsappBase: 'https://wa.me/918210976669?text=',
  hoursSummary: 'Sunday – Friday: 07:00 AM – 02:30 AM',
  saturdayStatus: 'Saturday: Closed',
  priceRange: '₹449 – ₹1,999',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=' +
    encodeURIComponent(
      'Prana Spa Centre, Boring Road Crossing, Beside Karlo Automobiles, Sri Krishna Puri, Patna, Bihar 800001'
    ),
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=' +
    encodeURIComponent(
      'Prana Spa Centre, Boring Road Crossing, Beside Karlo Automobiles, Sri Krishna Puri, Patna, Bihar 800001'
    ) +
    '&t=&z=16&ie=UTF8&iwloc=&output=embed',
  googleReviewsUrl:
    'https://www.google.com/search?q=' +
    encodeURIComponent('Prana Spa Centre Sri Krishna Puri Patna reviews'),
} as const;

export type MediaKey =
  | 'heroSuite'
  | 'aromatherapyOils'
  | 'hotStone'
  | 'bodyMassage'
  | 'facialBotanicals'
  | 'loungeTea';

export interface TrustPillar {
  id: string;
  title: string;
  detail: string;
  icon: 'shield' | 'award' | 'lock' | 'clock';
}

export const TRUST_PILLARS: TrustPillar[] = [
  {
    id: 'hygiene',
    title: '100% Hygienic & Fresh Linens',
    detail: 'Freshly laundered, sanitized cotton linens and towels prepared before every single guest.',
    icon: 'shield',
  },
  {
    id: 'therapists',
    title: 'Certified & Courteous Therapists',
    detail: 'Trained wellness practitioners focused on attentive pressure control and respectful care.',
    icon: 'award',
  },
  {
    id: 'suites',
    title: 'Private, Safe AC Therapy Suites',
    detail: 'Quiet, climate-controlled individual suites welcoming families and working professionals.',
    icon: 'lock',
  },
  {
    id: 'hours',
    title: 'Open Late Until 02:30 AM',
    detail: 'Extended Sun–Fri hours designed for unhurried evening and post-work recovery.',
    icon: 'clock',
  },
];

export interface GalleryFrame {
  id: string;
  mediaKey: MediaKey;
  title: string;
  caption: string;
  spanClass?: string;
}

export const GALLERY_FRAMES: GalleryFrame[] = [
  {
    id: 'suite-candlelight',
    mediaKey: 'heroSuite',
    title: 'Private Candlelit Therapy Suite',
    caption: 'Quiet natural-linen sanctuary designed for calm, uninterrupted rest in Sri Krishna Puri.',
    spanClass: 'md:col-span-2 md:row-span-2',
  },
  {
    id: 'aromatic-oils',
    mediaKey: 'aromatherapyOils',
    title: 'Warm Aromatic Oils & Botanicals',
    caption: 'Small-batch eucalyptus, lavender, and rosemary infusions blended to your mood.',
  },
  {
    id: 'basalt-stones',
    mediaKey: 'hotStone',
    title: 'Heated Basalt Stone Ritual',
    caption: 'Smooth volcanic stones warmed evenly to ease lingering muscular stiffness.',
  },
  {
    id: 'sanitized-linen',
    mediaKey: 'bodyMassage',
    title: 'Freshly Prepared AC Therapy Suite',
    caption: 'Crisp sanitized cotton linens, ambient amber lighting, and serene acoustics.',
  },
  {
    id: 'botanical-facial',
    mediaKey: 'facialBotanicals',
    title: 'Botanical Clay & Facial Preparation',
    caption: 'Gentle herbal pastes, warm cotton compresses, and natural stone rollers.',
  },
  {
    id: 'calm-lounge',
    mediaKey: 'loungeTea',
    title: 'Calm Lounge Atmosphere',
    caption: 'Unhurried arrival and post-session stillness over warm herbal infusion.',
  },
];

export interface GuestReview {
  id: string;
  name: string;
  context: string;
  treatment: string;
  rating: number;
  quote: string;
}

export const GUEST_REVIEWS: GuestReview[] = [
  {
    id: 'r1',
    name: 'Ananya Sinha',
    context: 'Boring Road, Patna',
    treatment: 'Aromatherapy Massage',
    rating: 5,
    quote:
      'Spotless rooms, fresh linens, and genuinely calm therapists. Having a peaceful, completely professional spa right near Boring Road Crossing makes unwinding after clinic hours effortless.',
  },
  {
    id: 'r2',
    name: 'Rajeshwar Prasad',
    context: 'Sri Krishna Puri, Patna',
    treatment: 'Deep Tissue Therapy',
    rating: 5,
    quote:
      'My therapist asked about my shoulder tension before starting and adjusted pressure throughout the hour. Walked out feeling noticeably lighter without any rushed handover.',
  },
  {
    id: 'r3',
    name: 'Megha Verma',
    context: 'Patliputra Colony, Patna',
    treatment: 'Full Body Relaxation Massage',
    rating: 5,
    quote:
      'Booked an evening session around 9:30 PM after work. The reception felt safe, courteous, and orderly, and the ₹449 introductory full-body session exceeded every expectation.',
  },
  {
    id: 'r4',
    name: 'Dr. Vivek Kumar',
    context: 'Kankarbagh, Patna',
    treatment: 'Hot Stone Massage',
    rating: 5,
    quote:
      'Open late until 02:30 AM is a rare blessing for hospital schedules. Clean AC rooms, quiet ambiance, and genuine warm basalt therapy that helped me sleep deeply the same night.',
  },
  {
    id: 'r5',
    name: 'Shruti & Aditya Jha',
    context: 'Bailey Road, Patna',
    treatment: 'Couples Relaxation Ritual',
    rating: 5,
    quote:
      'Very dignified, serene environment for families and couples. Everything from the warm towels to the unhurried pace felt thoughtfully maintained.',
  },
  {
    id: 'r6',
    name: 'Rohan Malhotra',
    context: 'Fraser Road, Patna',
    treatment: 'Thai Stretch Massage',
    rating: 5,
    quote:
      'Easy to locate right beside Karlo Automobiles on Boring Road. The guided stretching relieved weeks of lower-back stiffness from driving and desk work.',
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'advance-booking',
    question: 'Do I need an advance appointment, or are walk-ins welcome?',
    answer:
      'Walk-in guests are always welcome subject to suite availability. However, because evening and late-night hours fill quickly, we recommend messaging us on WhatsApp or calling 08210 976669 at least 30 minutes ahead so your private AC suite is warmed and ready upon arrival.',
  },
  {
    id: 'late-night-safety',
    question: 'Is the centre safe and hygienic for late-evening appointments up to 02:30 AM?',
    answer:
      'Yes. Prana Spa Centre maintains strict hospitality and hygiene protocols throughout all operating hours (Sunday to Friday, 07:00 AM to 02:30 AM). Every suite is private, well-maintained, and reset with freshly sanitized linens between guests, with courteous, professionally trained staff on duty at reception for families and working professionals alike.',
  },
  {
    id: 'payment-methods',
    question: 'What payment methods are accepted (UPI, Cash, Cards)?',
    answer:
      'We accept all major UPI apps (Google Pay, PhonePe, Paytm), Cash, and Debit/Credit cards at reception. Pricing is transparent and confirmed with you before your session begins.',
  },
  {
    id: 'parking',
    question: 'Is parking available near Boring Road Crossing / Karlo Automobiles?',
    answer:
      'Yes, convenient two-wheeler and car parking is accessible directly along Boring Road Crossing beside Karlo Automobiles in Sri Krishna Puri. If you need assistance finding the entrance, simply call 08210 976669 as you arrive.',
  },
  {
    id: 'introductory-rate',
    question: 'Are introductory rates like ₹449 inclusive of fresh linens and private room access?',
    answer:
      'Absolutely. Our ₹449 Introductory Offer for the 60-minute Full Body Relaxation Massage includes full access to a private air-conditioned therapy suite, freshly laundered linens, warm towel refresh, and a brief pre-session consultation with your therapist.',
  },
  {
    id: 'custom-pressure',
    question: 'Can I request a specific massage pressure or essential oil before starting?',
    answer:
      'Yes. Every appointment begins with a quiet two-minute consultation where you choose your preferred pressure level (Gentle, Medium, or Firm), highlight sensitive or tense zones like the neck or lower back, and select an aromatic oil or unscented carrier oil.',
  },
];

export const STORY_STEPS = [
  {
    number: '01',
    title: 'Calm Consultation',
    description:
      'Before entering your suite, share your comfort preferences, target areas, pressure level, and preferred botanical oil.',
  },
  {
    number: '02',
    title: 'Unhurried Therapy in Private Suites',
    description:
      'Settle into a quiet, air-conditioned suite with freshly sanitized cotton linens and attentive, rhythmic bodywork.',
  },
  {
    number: '03',
    title: 'Post-Session Relaxation',
    description:
      'Take an unhurried moment after your treatment with a warm towel refresh and herbal tea before stepping back into Patna.',
  },
] as const;

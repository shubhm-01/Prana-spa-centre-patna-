import type { MediaKey } from './business';

export type TreatmentCategoryId =
  | 'relaxation'
  | 'pain-relief'
  | 'aroma-body'
  | 'face-head-foot';

export type FilterTabId = 'featured' | TreatmentCategoryId;

export type PressureLevel = 'Gentle' | 'Medium' | 'Firm' | 'Customisable';

export interface Treatment {
  id: string;
  number: string;
  name: string;
  category: TreatmentCategoryId;
  duration: string;
  durationOptions: string[];
  price: number;
  featured: boolean;
  badge?: 'Introductory Offer' | 'Most Popular';
  shortDescription: string;
  fullDescription: string;
  pressure: PressureLevel;
  idealFor: string;
  benefits: string[];
  mediaKey: MediaKey;
}

export interface CategoryMeta {
  id: TreatmentCategoryId;
  shortLabel: string;
  fullLabel: string;
  subtitle: string;
}

export const CATEGORIES: CategoryMeta[] = [
  {
    id: 'relaxation',
    shortLabel: 'Relaxation',
    fullLabel: 'Relaxation & Signature Massages',
    subtitle: 'Unhurried full-body rituals tailored to quiet the nervous system and restore ease.',
  },
  {
    id: 'pain-relief',
    shortLabel: 'Pain Relief',
    fullLabel: 'Pain Relief & Deep Therapies',
    subtitle: 'Structured, targeted bodywork to release muscular knots, desk fatigue, and stiffness.',
  },
  {
    id: 'aroma-body',
    shortLabel: 'Aroma & Body',
    fullLabel: 'Aroma & Body Rituals',
    subtitle: 'Botanical oil blends, warm herbal compresses, and skin-renewing exfoliation ceremonies.',
  },
  {
    id: 'face-head-foot',
    shortLabel: 'Face & Foot Care',
    fullLabel: 'Face, Head & Foot Care',
    subtitle: 'Restorative scalp, facial, and reflexology treatments for an effortless glow and light step.',
  },
];

export const TREATMENTS: Treatment[] = [
  // =========================================================================
  // 1. RELAXATION & SIGNATURE MASSAGES (6 treatments)
  // =========================================================================
  {
    id: 'full-body-relaxation',
    number: '01',
    name: 'Full Body Relaxation Massage',
    category: 'relaxation',
    duration: '60 min',
    durationOptions: ['60 min · ₹449', '90 min · ₹699'],
    price: 449,
    featured: true,
    badge: 'Introductory Offer',
    shortDescription:
      'A calm, flowing full-body massage designed around comfort, warm oil, and an unhurried pace.',
    fullDescription:
      'Our signature welcome experience at Prana Spa Centre. Long, rhythmic palm strokes glide smoothly across the back, shoulders, arms, and legs to quiet everyday fatigue and leave you feeling completely rested.',
    pressure: 'Gentle',
    idealFor: 'First-time guests, evening decompression, and gentle full-body calm.',
    benefits: [
      'Eases daily physical and mental fatigue',
      'Includes private AC suite & fresh sanitized linens',
      'Customisable pressure with warm botanical carrier oil',
    ],
    mediaKey: 'bodyMassage',
  },
  {
    id: 'swedish-massage',
    number: '02',
    name: 'Swedish Massage',
    category: 'relaxation',
    duration: '60 min',
    durationOptions: ['60 min · ₹599', '90 min · ₹849'],
    price: 599,
    featured: true,
    shortDescription:
      'Classic European-style flowing strokes with a balanced, soothing rhythm to improve circulation.',
    fullDescription:
      'Combining gliding effleurage, gentle kneading, and balanced rhythmic movements, our Swedish Massage relieves mild muscular tension while promoting deep, restorative calm.',
    pressure: 'Medium',
    idealFor: 'Balanced relaxation, improved circulation, and stress-free evenings.',
    benefits: [
      'Encourages healthy blood flow and gentle lymphatic movement',
      'Calms restless muscles without intense deep pressure',
      'Supports deeper, more restful sleep',
    ],
    mediaKey: 'heroSuite',
  },
  {
    id: 'balinese-inspired-massage',
    number: '03',
    name: 'Balinese-Inspired Massage',
    category: 'relaxation',
    duration: '60 min',
    durationOptions: ['60 min · ₹699', '90 min · ₹999'],
    price: 699,
    featured: false,
    shortDescription:
      'A serene ritual blending long palm strokes, gentle stretching, and soothing acupressure.',
    fullDescription:
      'Inspired by island wellness traditions, this enveloping treatment pairs aromatic warm oil with unhurried rolling strokes and subtle pressure points to harmonise mind and body.',
    pressure: 'Medium',
    idealFor: 'Guests seeking a deeply immersive, rhythmic spa ritual.',
    benefits: [
      'Balances gentle stretching with continuous rhythmic oil work',
      'Softens shoulder and lower-back stiffness',
      'Restores calm focus after travel or long workweeks',
    ],
    mediaKey: 'bodyMassage',
  },
  {
    id: 'ayurvedic-oil-massage',
    number: '04',
    name: 'Ayurvedic Oil Massage',
    category: 'relaxation',
    duration: '60 min',
    durationOptions: ['60 min · ₹599', '90 min · ₹849'],
    price: 599,
    featured: false,
    shortDescription:
      'A traditional warm herbal oil ritual centred on grounding warmth, nourishment, and stillness.',
    fullDescription:
      'Rooted in Indian wellness heritage, warm botanical oil is worked systematically from shoulders to toes with synchronised strokes that nourish dry skin and soothe tired joints.',
    pressure: 'Medium',
    idealFor: 'Grounding warmth, dry skin nourishment, and traditional comfort.',
    benefits: [
      'Uses gently warmed herbal-infused oil',
      'Nourishes skin and eases joint tiredness',
      'Promotes a deeply grounded, tranquil state',
    ],
    mediaKey: 'aromatherapyOils',
  },
  {
    id: 'couples-relaxation-ritual',
    number: '05',
    name: 'Couples Relaxation Ritual',
    category: 'relaxation',
    duration: '90 min',
    durationOptions: ['90 min · ₹1,099 (for two)'],
    price: 1099,
    featured: false,
    shortDescription:
      'An unhurried shared relaxation session for two in a serene private setting with warm herbal tea.',
    fullDescription:
      'Designed for partners or family members wishing to unwind together. Enjoy synchronised full-body massages tailored individually to each guest’s pressure preference, concluding with warm botanical tea.',
    pressure: 'Customisable',
    idealFor: 'Couples, anniversaries, and peaceful weekend quality time.',
    benefits: [
      'Individually tailored pressure and oil selection for each guest',
      'Extended 90-minute unhurried private suite experience',
      'Complimentary warm herbal infusion post-session',
    ],
    mediaKey: 'heroSuite',
  },
  {
    id: 'express-body-massage',
    number: '06',
    name: 'Express Body Massage',
    category: 'relaxation',
    duration: '30 min',
    durationOptions: ['30 min · ₹299', '45 min · ₹399'],
    price: 299,
    featured: false,
    shortDescription:
      'A focused 30-minute reset crafted for busy schedules when you need immediate calm.',
    fullDescription:
      'Short on time yet craving a quiet break? This concentrated half-hour session focuses smoothly on the back, neck, shoulders, and arms so you return to your day refreshed.',
    pressure: 'Customisable',
    idealFor: 'Midday office breaks, pre-event refresh, and tight schedules.',
    benefits: [
      'High-impact calm in just 30 minutes',
      'Targets upper-body stress points efficiently',
      'Zero grogginess—return to work clear-headed',
    ],
    mediaKey: 'loungeTea',
  },

  // =========================================================================
  // 2. PAIN RELIEF & DEEP THERAPIES (7 treatments)
  // =========================================================================
  {
    id: 'deep-tissue-therapy',
    number: '07',
    name: 'Deep Tissue Therapy',
    category: 'pain-relief',
    duration: '60 min',
    durationOptions: ['60 min · ₹699', '90 min · ₹999'],
    price: 699,
    featured: true,
    badge: 'Most Popular',
    shortDescription:
      'Slow, structured firmer-pressure bodywork dedicated to releasing chronic muscular tightness.',
    fullDescription:
      'Our most requested recovery session. Therapists work methodically across deeper muscle layers in the upper back, lumbar spine, and legs using deliberate forearm and thumb techniques—always calibrated to your comfort.',
    pressure: 'Firm',
    idealFor: 'Persistent back knots, long desk hours, and deep muscular relief.',
    benefits: [
      'Releases stubborn knots across shoulders and lower back',
      'Improves posture ease and range of motion',
      'Graduated pressure checked throughout the session',
    ],
    mediaKey: 'hotStone',
  },
  {
    id: 'hot-stone-massage',
    number: '08',
    name: 'Hot Stone Massage',
    category: 'pain-relief',
    duration: '60 min',
    durationOptions: ['60 min · ₹699', '90 min · ₹999'],
    price: 699,
    featured: true,
    shortDescription:
      'Smooth heated basalt stones glide gently along the spine to melt deep-seated tension effortlessly.',
    fullDescription:
      'Radiant warmth from polished volcanic basalt stones penetrates stiff muscles without requiring aggressive pressure. Ideal for late-evening relaxation and deep winter or AC-induced stiffness.',
    pressure: 'Medium',
    idealFor: 'Deep muscle warmth, stress relief, and restorative night sleep.',
    benefits: [
      'Gentle penetrating heat softens tight fascia naturally',
      'Soothes cold or fatigued muscles without soreness',
      'Leaves the nervous system deeply calm',
    ],
    mediaKey: 'hotStone',
  },
  {
    id: 'thai-stretch-massage',
    number: '09',
    name: 'Thai Stretch Massage',
    category: 'pain-relief',
    duration: '60 min',
    durationOptions: ['60 min · ₹699', '90 min · ₹999'],
    price: 699,
    featured: true,
    shortDescription:
      'An invigorating stretch-led session combining guided mobility work and rhythmic acupressure.',
    fullDescription:
      'Performed with minimal oil or over comfortable loose spa attire, this traditional Thai-inspired sequence pairs rhythmic compression with assisted yoga-like stretches to unlock tight hips, hamstrings, and shoulders.',
    pressure: 'Firm',
    idealFor: 'Desk stiffness, improved flexibility, and energetic recovery.',
    benefits: [
      'Decompresses spine, hips, and tight hamstrings',
      'Boosts joint mobility and natural energy flow',
      'Ideal for guests who prefer dry stretch-based therapy',
    ],
    mediaKey: 'loungeTea',
  },
  {
    id: 'back-shoulder-release',
    number: '10',
    name: 'Back & Shoulder Release',
    category: 'pain-relief',
    duration: '30 min',
    durationOptions: ['30 min · ₹299', '45 min · ₹449'],
    price: 299,
    featured: false,
    shortDescription:
      'Targeted upper-body bodywork focusing intently on shoulder blades, traps, and lumbar fatigue.',
    fullDescription:
      'Crafted for Patna professionals spending hours at laptops or commuting along Boring Road. Dedicated kneading and slow trigger-point easing unwind tightness where stress accumulates most.',
    pressure: 'Firm',
    idealFor: 'Computer posture fatigue, driving strain, and shoulder knots.',
    benefits: [
      'Concentrates 100% of time on back and shoulder tension',
      'Eases stiff shoulder blades and upper-back heaviness',
      'Easy to fit into an evening after work',
    ],
    mediaKey: 'bodyMassage',
  },
  {
    id: 'neck-shoulder-reset',
    number: '11',
    name: 'Neck & Shoulder Reset',
    category: 'pain-relief',
    duration: '30 min',
    durationOptions: ['30 min · ₹299'],
    price: 299,
    featured: false,
    shortDescription:
      'Gentle, meticulous easing for cervical stiffness, tight trapezius muscles, and screen fatigue.',
    fullDescription:
      'Slow, attentive myofascial strokes around the base of the skull, neck, and collarbone restore comfortable head rotation and relieve tension-related heaviness.',
    pressure: 'Medium',
    idealFor: 'Mobile and laptop strain, cervical tightness, and mental clarity.',
    benefits: [
      'Relieves heaviness around the neck and upper shoulders',
      'Gentle stretching to restore effortless movement',
      'Pairs seamlessly with a Head & Scalp Ritual',
    ],
    mediaKey: 'bodyMassage',
  },
  {
    id: 'sports-recovery-massage',
    number: '12',
    name: 'Sports Recovery Massage',
    category: 'pain-relief',
    duration: '45 min',
    durationOptions: ['45 min · ₹599', '60 min · ₹749'],
    price: 599,
    featured: false,
    shortDescription:
      'Active recovery therapy focusing on fatigued calves, quads, hamstrings, and core musculature.',
    fullDescription:
      'Designed for gym-goers, runners, and active guests. Brisk warm-up strokes followed by focused deep compression and passive stretching help flush post-workout tightness.',
    pressure: 'Firm',
    idealFor: 'Post-workout soreness, running recovery, and active lifestyles.',
    benefits: [
      'Targets overworked lower-body and back muscle groups',
      'Reduces post-training stiffness and heaviness',
      'Restores athletic readiness and comfort',
    ],
    mediaKey: 'hotStone',
  },
  {
    id: 'leg-foot-recovery',
    number: '13',
    name: 'Leg & Foot Recovery',
    category: 'pain-relief',
    duration: '45 min',
    durationOptions: ['45 min · ₹399'],
    price: 399,
    featured: false,
    shortDescription:
      'An unhurried lower-body therapy easing tired calves, ankles, arches, and standing fatigue.',
    fullDescription:
      'Warm herbal oil and sweeping upward strokes across the thighs, calves, and soles encourage circulation and relieve the heavy ache of long days on your feet.',
    pressure: 'Medium',
    idealFor: 'Long standing shifts, travel fatigue, and sore calves.',
    benefits: [
      'Alleviates calf tightness and heel discomfort',
      'Promotes light, refreshed legs after travel or work',
      'Includes warm steamed towel wrap finish',
    ],
    mediaKey: 'loungeTea',
  },

  // =========================================================================
  // 3. AROMA & BODY RITUALS (7 treatments)
  // =========================================================================
  {
    id: 'aromatherapy-massage',
    number: '14',
    name: 'Aromatherapy Massage',
    category: 'aroma-body',
    duration: '60 min',
    durationOptions: ['60 min · ₹599', '90 min · ₹849'],
    price: 599,
    featured: true,
    badge: 'Most Popular',
    shortDescription:
      'Sensory full-body massage infused with pure lavender, eucalyptus, or rosemary essential oils.',
    fullDescription:
      'Choose your signature botanical oil blend during consultation. Soft-to-medium rhythmic strokes paired with subtle natural aromatics calm racing thoughts and leave skin velvety smooth.',
    pressure: 'Gentle',
    idealFor: 'Deep sleep support, anxiety relief, and sensory luxury.',
    benefits: [
      'Personalised choice of calming lavender, eucalyptus, or floral oil',
      'Soothes nervous tension through gentle rhythmic touch',
      'Deeply hydrating finish without heavy residue',
    ],
    mediaKey: 'aromatherapyOils',
  },
  {
    id: 'herbal-compress-massage',
    number: '15',
    name: 'Herbal Compress Massage',
    category: 'aroma-body',
    duration: '60 min',
    durationOptions: ['60 min · ₹699'],
    price: 699,
    featured: false,
    shortDescription:
      'Steamed muslin bundles filled with aromatic herbs pressed rhythmically along tired muscles.',
    fullDescription:
      'Warm steamed botanical poultices release comforting aromatic vapour as they are pressed and rolled along the spine and limbs, followed by soothing oil strokes for deep comfort.',
    pressure: 'Medium',
    idealFor: 'Seasonal fatigue, joint comfort, and warming botanical care.',
    benefits: [
      'Combines moist herbal heat with gentle massage flow',
      'Releases soothing natural aromas of lemongrass and botanicals',
      'Eases stiffness while deeply relaxing the senses',
    ],
    mediaKey: 'aromatherapyOils',
  },
  {
    id: 'body-polish',
    number: '16',
    name: 'Body Polish & Exfoliation',
    category: 'aroma-body',
    duration: '45 min',
    durationOptions: ['45 min · ₹399'],
    price: 399,
    featured: false,
    shortDescription:
      'Gentle full-body mineral exfoliation followed by a silky botanical moisturising finish.',
    fullDescription:
      'Buff away city dullness and dry surface texture using fine aromatic polish granules, rinsed clean with warm towels and sealed with nourishing botanical body lotion.',
    pressure: 'Gentle',
    idealFor: 'Pre-occasion radiance, dry skin renewal, and silky softness.',
    benefits: [
      'Reveals smoother, brighter-looking skin tone',
      'Clears urban dust and dry skin buildup gently',
      'Finishes with hydrating botanical balm',
    ],
    mediaKey: 'facialBotanicals',
  },
  {
    id: 'back-exfoliation',
    number: '17',
    name: 'Back Exfoliation Ritual',
    category: 'aroma-body',
    duration: '30 min',
    durationOptions: ['30 min · ₹299'],
    price: 299,
    featured: false,
    shortDescription:
      'A clarifying scrub, warm steamed towel compress, and soothing moisturiser for the entire back.',
    fullDescription:
      'Dedicated skin care for the hard-to-reach back and shoulders. Gentle botanical exfoliation clears congestion and leaves the skin calm, smooth, and deeply hydrated.',
    pressure: 'Gentle',
    idealFor: 'Clear, smooth back skin and seasonal skin refresh.',
    benefits: [
      'Deeply cleanses and polishes the back and shoulders',
      'Warm steamed compress relaxes surface tension',
      'Ideal standalone or add-on before a relaxation massage',
    ],
    mediaKey: 'facialBotanicals',
  },
  {
    id: 'warm-botanical-oil-wrap',
    number: '18',
    name: 'Warm Botanical Oil Wrap',
    category: 'aroma-body',
    duration: '60 min',
    durationOptions: ['60 min · ₹799'],
    price: 799,
    featured: false,
    shortDescription:
      'A cocooning nourishment ceremony layering warm botanical oils with serene stillness.',
    fullDescription:
      'Rich, warmed botanical oils are smoothed generously over the body before wrapping you in soft heated linens while a gentle scalp massage quiets your mind.',
    pressure: 'Gentle',
    idealFor: 'Intensive skin hydration, winter nourishment, and deep rest.',
    benefits: [
      'Deeply replenishes parched, dehydrated skin',
      'Includes a soothing scalp massage while cocooned',
      'Leaves skin luminous and supple',
    ],
    mediaKey: 'aromatherapyOils',
  },
  {
    id: 'sandalwood-saffron-ritual',
    number: '19',
    name: 'Sandalwood & Saffron Body Ritual',
    category: 'aroma-body',
    duration: '60 min',
    durationOptions: ['60 min · ₹849'],
    price: 849,
    featured: false,
    shortDescription:
      'A signature Indian botanical ceremony using cooling sandalwood paste and saffron-infused oil.',
    fullDescription:
      'Inspired by timeless royal bath traditions, this tranquil ritual pairs a finely milled sandalwood-botanical polish with a slow saffron-infused oil massage for serene glow and calm.',
    pressure: 'Gentle',
    idealFor: 'Festive occasions, bridal prep, and indulgent self-care.',
    benefits: [
      'Soothes skin with classic sandalwood and saffron aromatics',
      'Enhances natural luminosity and softness',
      'Unhurried full-body luxury ritual',
    ],
    mediaKey: 'facialBotanicals',
  },
  {
    id: 'detox-salt-glow',
    number: '20',
    name: 'Detoxifying Salt Glow Ritual',
    category: 'aroma-body',
    duration: '45 min',
    durationOptions: ['45 min · ₹499'],
    price: 499,
    featured: false,
    shortDescription:
      'Crisp mineral sea salt blended with eucalyptus oil to invigorate circulation and smooth skin.',
    fullDescription:
      'A brisk, revitalising exfoliation ritual that awakens sluggish circulation and lifts away surface dryness, finishing with cool refreshing towels and light botanical emulsion.',
    pressure: 'Medium',
    idealFor: 'Revitalising tired skin and uplifting low energy.',
    benefits: [
      'Invigorates circulation with fine mineral sea salt',
      'Crisp eucalyptus aroma clears mental sluggishness',
      'Leaves skin refreshed, smooth, and revitalised',
    ],
    mediaKey: 'aromatherapyOils',
  },

  // =========================================================================
  // 4. FACE, HEAD & FOOT CARE (6 treatments)
  // =========================================================================
  {
    id: 'head-scalp-ritual',
    number: '21',
    name: 'Head & Scalp Ritual',
    category: 'face-head-foot',
    duration: '30 min',
    durationOptions: ['30 min · ₹249'],
    price: 249,
    featured: false,
    shortDescription:
      'Slow, comforting scalp, temple, and crown massage with optional warm herbal hair oil.',
    fullDescription:
      'Melt away mental clutter and eye fatigue with gentle rhythmic fingertip pressure across the scalp, temples, and base of the neck—available dry or with lightly warmed botanical oil.',
    pressure: 'Gentle',
    idealFor: 'Headache relief, mental overwork, and restful sleep.',
    benefits: [
      'Quiets a racing mind in 30 soothing minutes',
      'Choice of warm botanical oil or oil-free scalp work',
      'Eases tension across temples and jawline',
    ],
    mediaKey: 'loungeTea',
  },
  {
    id: 'face-relaxation-massage',
    number: '22',
    name: 'Face Relaxation Massage',
    category: 'face-head-foot',
    duration: '25 min',
    durationOptions: ['25 min · ₹249'],
    price: 249,
    featured: false,
    shortDescription:
      'Feather-light lymphatic facial strokes to soften jaw tension and refresh tired features.',
    fullDescription:
      'Delicate upward sweeps across the cheekbones, temples, and brow bone release hidden facial tightness, brighten tired skin, and leave your expression noticeably rested.',
    pressure: 'Gentle',
    idealFor: 'Jaw clenching relief, eye strain, and a quick fresh glow.',
    benefits: [
      'Softens tightness around the jaw, brow, and temples',
      'Encourages gentle facial circulation and radiance',
      'Ideal companion to any full-body massage',
    ],
    mediaKey: 'facialBotanicals',
  },
  {
    id: 'glow-facial-ritual',
    number: '23',
    name: 'Glow Facial Ritual',
    category: 'face-head-foot',
    duration: '45 min',
    durationOptions: ['45 min · ₹399'],
    price: 399,
    featured: false,
    shortDescription:
      'A gentle botanical cleanse, steam towel infusion, facial massage, and brightening clay mask.',
    fullDescription:
      'Restore natural clarity after busy city days. Includes double cleansing, mild exfoliation, warm aromatic towels, a calming facial massage, and a soothing botanical glow mask.',
    pressure: 'Gentle',
    idealFor: 'Dull city skin, upcoming gatherings, and fresh luminosity.',
    benefits: [
      'Clears urban impurities without harsh abrasion',
      'Combines skin care with deep facial relaxation',
      'Finishes with lightweight nourishing hydration',
    ],
    mediaKey: 'facialBotanicals',
  },
  {
    id: 'hydrating-facial',
    number: '24',
    name: 'Hydrating Facial',
    category: 'face-head-foot',
    duration: '45 min',
    durationOptions: ['45 min · ₹449'],
    price: 449,
    featured: false,
    shortDescription:
      'Moisture-rich botanical facial therapy designed to soothe dry, AC-fatigued, or sensitive skin.',
    fullDescription:
      'Layers gentle botanical hydration, cool stone rolling, and a calming moisture mask to replenish skin comfort and leave your complexion supple and balanced.',
    pressure: 'Gentle',
    idealFor: 'Dry or air-conditioned skin needing calm moisture.',
    benefits: [
      'Restores bounce and comfort to dehydrated skin',
      'Cool stone roller calms puffiness around the eyes',
      'Gentle formulations suited to sensitive skin',
    ],
    mediaKey: 'facialBotanicals',
  },
  {
    id: 'foot-reflexology',
    number: '25',
    name: 'Foot Reflexology Session',
    category: 'face-head-foot',
    duration: '40 min',
    durationOptions: ['40 min · ₹349'],
    price: 349,
    featured: false,
    shortDescription:
      'Focused pressure-point foot therapy beginning with a warm cleansing towel ritual.',
    fullDescription:
      'Using precise thumb pressure along the soles, arches, and ankles, this deeply restorative session eases whole-body stress through the feet and leaves every step feeling light.',
    pressure: 'Medium',
    idealFor: 'Full-body decompression without a full massage, tired feet.',
    benefits: [
      'Stimulates calming reflex points across both soles',
      'Relieves arch fatigue and ankle stiffness',
      'Leaves guests remarkably relaxed in 40 minutes',
    ],
    mediaKey: 'loungeTea',
  },
  {
    id: 'spa-pedicure',
    number: '26',
    name: 'Spa Pedicure & Foot Care',
    category: 'face-head-foot',
    duration: '45 min',
    durationOptions: ['45 min · ₹349'],
    price: 349,
    featured: false,
    shortDescription:
      'A soothing foot soak, gentle exfoliation, neat grooming, and calming lower-leg massage.',
    fullDescription:
      'Begin with a warm aromatic soak followed by gentle heel smoothing, careful nail shaping, and a hydrating calf-and-foot massage for polished, refreshed comfort.',
    pressure: 'Gentle',
    idealFor: 'Neat foot grooming paired with calm spa relaxation.',
    benefits: [
      'Warm botanical soak softens tired feet immediately',
      'Includes gentle exfoliation and neat nail care',
      'Concludes with a soothing moisturising foot massage',
    ],
    mediaKey: 'loungeTea',
  },
];

import { BUSINESS } from '../data/business';
import {
  TREATMENTS,
  type FilterTabId,
  type Treatment,
  type TreatmentCategoryId,
} from '../data/treatments';

export type RitualGoal = 'stress-relief' | 'back-neck' | 'deep-sleep' | 'quick-refresh';
export type RitualPressure = 'gentle' | 'medium' | 'firm';

export interface RitualRecommendation {
  treatment: Treatment;
  reason: string;
  matchTag: string;
}

export interface WhatsAppBookingInput {
  serviceName?: string;
  duration?: string;
  guestName?: string;
  guestPhone?: string;
  preferredTime?: string;
  pressure?: string;
  notes?: string;
}

export interface QuickBookingForm {
  guestName: string;
  guestPhone: string;
  serviceId: string;
  preferredTime: string;
  pressure: string;
}

export interface QuickBookingValidation {
  valid: boolean;
  errors: Partial<Record<keyof QuickBookingForm, string>>;
}

/**
 * Formats INR currency cleanly with comma grouping (e.g. ₹1,099).
 */
export function formatInr(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

const FEATURED_ORDER = [
  'full-body-relaxation',
  'swedish-massage',
  'deep-tissue-therapy',
  'aromatherapy-massage',
  'hot-stone-massage',
  'thai-stretch-massage',
] as const;

/**
 * Builds a pre-filled WhatsApp booking URL using Prana's verified WhatsApp base.
 */
export function buildWhatsAppBookingUrl(input: WhatsAppBookingInput = {}): string {
  const { serviceName, duration, guestName, guestPhone, preferredTime, pressure, notes } = input;

  if (!serviceName && !guestName && !preferredTime && !pressure && !notes) {
    const defaultMsg =
      'Hi Prana Spa Centre, I would like to book a spa appointment at your Sri Krishna Puri, Patna centre.';
    return `${BUSINESS.whatsappBase}${encodeURIComponent(defaultMsg)}`;
  }

  const parts: string[] = [];
  if (serviceName) {
    parts.push(
      `Hi Prana Spa Centre, I would like to book the ${serviceName}${duration ? ` (${duration})` : ''} session.`
    );
  } else {
    parts.push('Hi Prana Spa Centre, I would like to enquire about an appointment.');
  }

  if (guestName) parts.push(`Name: ${guestName.trim()}`);
  if (guestPhone) parts.push(`Phone: ${guestPhone.trim()}`);
  if (preferredTime) parts.push(`Preferred Time: ${preferredTime}`);
  if (pressure) parts.push(`Pressure Preference: ${pressure}`);
  if (notes) parts.push(`Note: ${notes.trim()}`);

  return `${BUSINESS.whatsappBase}${encodeURIComponent(parts.join(' | '))}`;
}

/**
 * Filters treatments by active tab ('featured' or one of the 4 categories) and optional search query.
 */
export function filterTreatments(
  tab: FilterTabId,
  searchQuery = '',
  source: Treatment[] = TREATMENTS
): Treatment[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  let list =
    tab === 'featured'
      ? source
          .filter((t) => t.featured)
          .sort((a, b) => {
            const idxA = FEATURED_ORDER.indexOf(a.id as (typeof FEATURED_ORDER)[number]);
            const idxB = FEATURED_ORDER.indexOf(b.id as (typeof FEATURED_ORDER)[number]);
            return (idxA === -1 ? 99 : idxA) - (idxB === -1 ? 99 : idxB);
          })
      : source.filter((t) => t.category === tab);

  if (normalizedQuery) {
    list = source.filter(
      (t) =>
        (tab === 'featured' || t.category === tab) &&
        (t.name.toLowerCase().includes(normalizedQuery) ||
          t.shortDescription.toLowerCase().includes(normalizedQuery) ||
          t.idealFor.toLowerCase().includes(normalizedQuery))
    );
  }

  return list;
}

/**
 * Returns counts for each category and total catalog size.
 */
export function getCategoryCounts(
  source: Treatment[] = TREATMENTS
): Record<TreatmentCategoryId | 'all' | 'featured', number> {
  const counts: Record<TreatmentCategoryId | 'all' | 'featured', number> = {
    all: source.length,
    featured: 0,
    relaxation: 0,
    'pain-relief': 0,
    'aroma-body': 0,
    'face-head-foot': 0,
  };

  for (const item of source) {
    counts[item.category] += 1;
    if (item.featured) counts.featured += 1;
  }

  return counts;
}

/**
 * 3-step Mood Selector matching engine: maps guest goal + preferred pressure to the ideal Prana ritual.
 */
export function recommendRitual(
  goal: RitualGoal,
  pressure: RitualPressure,
  source: Treatment[] = TREATMENTS
): RitualRecommendation {
  const byId = (id: string): Treatment => {
    const found = source.find((t) => t.id === id);
    if (!found) {
      throw new Error(`Treatment not found: ${id}`);
    }
    return found;
  };

  if (goal === 'back-neck') {
    if (pressure === 'firm') {
      return {
        treatment: byId('deep-tissue-therapy'),
        matchTag: 'Targeted Muscular Relief',
        reason:
          'Slow, structured firmer pressure releases stubborn knots along the shoulders, upper back, and lumbar spine.',
      };
    }
    if (pressure === 'medium') {
      return {
        treatment: byId('hot-stone-massage'),
        matchTag: 'Radiant Warmth & Release',
        reason:
          'Smooth heated basalt stones soften tight back and neck muscles deeply with comfortable medium pressure.',
      };
    }
    return {
      treatment: byId('neck-shoulder-reset'),
      matchTag: 'Gentle Cervical Ease',
      reason:
        'A focused, gentle 30-minute release around the neck and shoulders without intense pressure.',
    };
  }

  if (goal === 'deep-sleep') {
    if (pressure === 'firm') {
      return {
        treatment: byId('hot-stone-massage'),
        matchTag: 'Deep Evening Unwind',
        reason:
          'Warm basalt stones quiet physical restlessness and prepare the body for uninterrupted deep sleep.',
      };
    }
    if (pressure === 'medium') {
      return {
        treatment: byId('swedish-massage'),
        matchTag: 'Rhythmic Evening Calm',
        reason:
          'Steady, balanced European strokes slow down a busy nervous system after long hours.',
      };
    }
    return {
      treatment: byId('aromatherapy-massage'),
      matchTag: 'Botanical Sleep Sanctuary',
      reason:
        'Gentle full-body gliding strokes paired with calming lavender or eucalyptus oils help you drift into deep rest.',
    };
  }

  if (goal === 'quick-refresh') {
    if (pressure === 'firm') {
      return {
        treatment: byId('back-shoulder-release'),
        matchTag: '30-Min Focused Relief',
        reason:
          'Concentrated firmer bodywork across your back and shoulders so you return to your schedule feeling light.',
      };
    }
    if (pressure === 'medium') {
      return {
        treatment: byId('foot-reflexology'),
        matchTag: '40-Min Whole-Body Reset',
        reason:
          'Targeted reflex-point therapy along the soles and ankles restores energy without needing a full session.',
      };
    }
    return {
      treatment: byId('head-scalp-ritual'),
      matchTag: '30-Min Mental Clarity',
      reason:
        'A calming scalp, temple, and crown ritual that clears screen fatigue and restores quiet focus quickly.',
    };
  }

  // Default goal: 'stress-relief'
  if (pressure === 'firm') {
    return {
      treatment: byId('thai-stretch-massage'),
      matchTag: 'Guided Mobility & Unwind',
      reason:
        'Combines invigorating assisted stretching and rhythmic acupressure to release stored tension across the whole body.',
    };
  }
  if (pressure === 'medium') {
    return {
      treatment: byId('aromatherapy-massage'),
      matchTag: 'Most Requested Calm',
      reason:
        'Warm botanical oils and balanced full-body strokes quiet mental stress and restore effortless calm.',
    };
  }
  return {
    treatment: byId('full-body-relaxation'),
    matchTag: 'Signature Introductory Ritual',
    reason:
      'Our gentle, unhurried 60-minute full-body sanctuary ritual—an effortless introduction to Prana at ₹449.',
  };
}

/**
 * Validates the quick booking drawer inputs strictly without bypassing empty/invalid entries.
 */
export function validateQuickBooking(form: QuickBookingForm): QuickBookingValidation {
  const errors: Partial<Record<keyof QuickBookingForm, string>> = {};

  if (!form.guestName.trim() || form.guestName.trim().length < 2) {
    errors.guestName = 'Please enter your name (at least 2 characters).';
  }

  const digits = form.guestPhone.replace(/\D/g, '');
  if (digits.length < 10 || digits.length > 13) {
    errors.guestPhone = 'Please enter a valid 10-digit mobile number.';
  }

  if (!form.serviceId.trim()) {
    errors.serviceId = 'Please select a treatment.';
  }

  if (!form.preferredTime.trim()) {
    errors.preferredTime = 'Please choose a preferred arrival window.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

/**
 * Determines operating status note for a given local day/time (Sun–Fri 07:00–02:30 AM, Sat closed).
 * Note: Early Saturday morning (00:00–02:29) completes Friday night's late session.
 */
export function isCentreOpenAt(dayOfWeek: number, hour24: number, minute: number): boolean {
  const totalMinutes = hour24 * 60 + minute;
  const openStart = 7 * 60; // 07:00
  const lateClose = 2 * 60 + 30; // 02:30

  // Saturday (day 6): only open 00:00-02:30 (continuation of Friday night), closed from 02:30 onward
  if (dayOfWeek === 6) {
    return totalMinutes < lateClose;
  }

  // Sunday (day 0): opens at 07:00 (not 00:00-02:30 because Saturday was closed)
  if (dayOfWeek === 0) {
    return totalMinutes >= openStart;
  }

  // Monday-Friday (days 1-5): open 00:00-02:30 (prev night) OR 07:00-23:59
  return totalMinutes < lateClose || totalMinutes >= openStart;
}

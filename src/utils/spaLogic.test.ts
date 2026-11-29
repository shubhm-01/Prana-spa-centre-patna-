import test from 'node:test';
import assert from 'node:assert/strict';
import { TREATMENTS } from '../data/treatments';
import {
  buildWhatsAppBookingUrl,
  filterTreatments,
  formatInr,
  getCategoryCounts,
  isCentreOpenAt,
  recommendRitual,
  validateQuickBooking,
} from './spaLogic';

test('catalog contains all 26 treatments across the 4 exact category counts', () => {
  const counts = getCategoryCounts(TREATMENTS);
  assert.equal(counts.all, 26);
  assert.equal(counts.featured, 6);
  assert.equal(counts.relaxation, 6);
  assert.equal(counts['pain-relief'], 7);
  assert.equal(counts['aroma-body'], 7);
  assert.equal(counts['face-head-foot'], 6);
});

test('featured signature pricing and ordering matches verified Prana menu', () => {
  const featured = filterTreatments('featured');
  assert.deepEqual(
    featured.map((t) => t.id),
    [
      'full-body-relaxation',
      'swedish-massage',
      'deep-tissue-therapy',
      'aromatherapy-massage',
      'hot-stone-massage',
      'thai-stretch-massage',
    ]
  );

  assert.equal(featured[0].price, 449);
  assert.equal(featured[0].badge, 'Introductory Offer');
  assert.equal(featured[1].price, 599);
  assert.equal(featured[2].price, 699);
  assert.equal(featured[2].badge, 'Most Popular');
  assert.equal(featured[3].price, 599);
  assert.equal(featured[3].badge, 'Most Popular');
  assert.equal(featured[4].price, 699);
  assert.equal(featured[5].price, 699);
});

test('buildWhatsAppBookingUrl uses verified number and encodes service and note details', () => {
  const url = buildWhatsAppBookingUrl({
    serviceName: 'Deep Tissue Therapy',
    duration: '60 min',
    guestName: 'Ananya',
    preferredTime: 'Evening (6 PM – 10 PM)',
  });
  assert.ok(url.startsWith('https://wa.me/918210976669?text='));
  const decoded = decodeURIComponent(url.split('?text=')[1]);
  assert.ok(decoded.includes('Deep Tissue Therapy (60 min)'));
  assert.ok(decoded.includes('Name: Ananya'));
  assert.ok(decoded.includes('Preferred Time: Evening (6 PM – 10 PM)'));

  const noteUrl = buildWhatsAppBookingUrl({ notes: 'Quick question about parking' });
  assert.ok(decodeURIComponent(noteUrl).includes('Quick question about parking'));
});

test('recommendRitual matches goal and pressure accurately', () => {
  assert.equal(recommendRitual('back-neck', 'firm').treatment.id, 'deep-tissue-therapy');
  assert.equal(recommendRitual('deep-sleep', 'gentle').treatment.id, 'aromatherapy-massage');
  assert.equal(recommendRitual('stress-relief', 'gentle').treatment.id, 'full-body-relaxation');
  assert.equal(recommendRitual('quick-refresh', 'medium').treatment.id, 'foot-reflexology');
});

test('filterTreatments filters cleanly by category and search text', () => {
  const aroma = filterTreatments('aroma-body');
  assert.equal(aroma.length, 7);
  assert.ok(aroma.every((t) => t.category === 'aroma-body'));

  const searchResult = filterTreatments('pain-relief', 'stone');
  assert.equal(searchResult.length, 1);
  assert.equal(searchResult[0].id, 'hot-stone-massage');
});

test('validateQuickBooking rejects empty or invalid inputs and accepts valid details', () => {
  const invalid = validateQuickBooking({
    guestName: ' ',
    guestPhone: '1234',
    serviceId: '',
    preferredTime: '',
    pressure: 'Medium',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.guestName);
  assert.ok(invalid.errors.guestPhone);
  assert.ok(invalid.errors.serviceId);
  assert.ok(invalid.errors.preferredTime);

  const valid = validateQuickBooking({
    guestName: 'Rajeshwar Prasad',
    guestPhone: '9835012345',
    serviceId: 'deep-tissue-therapy',
    preferredTime: 'Late Evening (10 PM – 2:30 AM)',
    pressure: 'Firm',
  });
  assert.equal(valid.valid, true);
  assert.equal(Object.keys(valid.errors).length, 0);
});

test('isCentreOpenAt respects Sun-Fri 07:00-02:30 AM and Saturday closed', () => {
  assert.equal(isCentreOpenAt(2, 23, 30), true); // Tue 11:30 PM
  assert.equal(isCentreOpenAt(3, 1, 45), true); // Wed 1:45 AM (Tue late night)
  assert.equal(isCentreOpenAt(3, 4, 0), false); // Wed 4:00 AM
  assert.equal(isCentreOpenAt(6, 15, 0), false); // Sat 3:00 PM closed
  assert.equal(isCentreOpenAt(0, 1, 0), false); // Sun 1:00 AM closed (Sat night)
  assert.equal(isCentreOpenAt(0, 8, 0), true); // Sun 8:00 AM open
});

test('formatInr formats Indian rupee amounts properly', () => {
  assert.equal(formatInr(449), '₹449');
  assert.equal(formatInr(1099), '₹1,099');
});

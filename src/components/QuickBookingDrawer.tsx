import { useEffect, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, MessageCircle, Phone, X } from 'lucide-react';
import { BUSINESS } from '../data/business';
import { TREATMENTS, type Treatment } from '../data/treatments';
import {
  buildWhatsAppBookingUrl,
  formatInr,
  validateQuickBooking,
  type QuickBookingForm,
} from '../utils/spaLogic';

interface QuickBookingDrawerProps {
  open: boolean;
  preselectedTreatment?: Treatment | null;
  onClose: () => void;
}

const TIME_WINDOWS = [
  'Morning (07:00 AM – 12:00 PM)',
  'Afternoon (12:00 PM – 05:00 PM)',
  'Evening (05:00 PM – 10:00 PM)',
  'Late Evening (10:00 PM – 02:30 AM)',
] as const;

const PRESSURE_CHOICES = ['Gentle', 'Medium', 'Firm', 'Ask Therapist'] as const;

export function QuickBookingDrawer({
  open,
  preselectedTreatment,
  onClose,
}: QuickBookingDrawerProps) {
  const [form, setForm] = useState<QuickBookingForm>({
    guestName: '',
    guestPhone: '',
    serviceId: preselectedTreatment?.id ?? 'full-body-relaxation',
    preferredTime: TIME_WINDOWS[2],
    pressure: 'Medium',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof QuickBookingForm, string>>>({});
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  useEffect(() => {
    if (preselectedTreatment) {
      setForm((prev) => ({ ...prev, serviceId: preselectedTreatment.id }));
    }
  }, [preselectedTreatment]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const selectedService =
    TREATMENTS.find((t) => t.id === form.serviceId) ?? TREATMENTS[0];

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = validateQuickBooking(form);
    if (!result.valid) {
      setErrors(result.errors);
      setSubmittedUrl(null);
      return;
    }

    setErrors({});
    const url = buildWhatsAppBookingUrl({
      serviceName: selectedService.name,
      duration: selectedService.duration,
      guestName: form.guestName,
      guestPhone: form.guestPhone,
      preferredTime: form.preferredTime,
      pressure: form.pressure,
    });
    setSubmittedUrl(url);
  };

  const handleResetAndClose = () => {
    setSubmittedUrl(null);
    setErrors({});
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={handleResetAndClose}
          className="fixed inset-0 z-50 bg-[#1C1917]/55 backdrop-blur-sm flex justify-end"
        >
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="quick-booking-title"
            className="w-full max-w-[460px] h-full bg-[#F8F5F0] text-[#1F1B18] border-l border-[#E5DDD0] flex flex-col overflow-hidden"
          >
            <div className="px-6 py-4 border-b border-[#E5DDD0] flex items-center justify-between gap-4">
              <div>
                <p className="text-[11px] font-medium tracking-[0.18em] uppercase text-[#A8834B]">
                  Prana Spa Centre · Patna
                </p>
                <h2 id="quick-booking-title" className="font-serif text-[26px] leading-tight">
                  Reserve Your Visit
                </h2>
              </div>
              <button
                type="button"
                onClick={handleResetAndClose}
                aria-label="Close booking drawer"
                className="w-9 h-9 rounded-full border border-[#E5DDD0] hover:border-[#1F1B18] flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" strokeWidth={1.5} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-6">
              {submittedUrl ? (
                <div className="bg-white border border-[#E5DDD0] rounded-2xl p-6 space-y-5">
                  <div className="w-11 h-11 rounded-full bg-[#5B6B5A]/15 text-[#5B6B5A] flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6" strokeWidth={1.6} />
                  </div>

                  <div>
                    <h3 className="font-serif text-[28px] text-[#1F1B18] leading-tight">
                      Your request is ready
                    </h3>
                    <p className="mt-2 text-[14px] text-[#5C554E] leading-relaxed">
                      Send your pre-filled appointment summary directly to our Boring Road reception
                      on WhatsApp for instant suite confirmation.
                    </p>
                  </div>

                  <dl className="bg-[#F8F5F0] border border-[#E5DDD0] rounded-xl p-4 space-y-2 text-[13.5px]">
                    <div className="flex justify-between gap-3">
                      <dt className="text-[#5C554E]">Guest</dt>
                      <dd className="font-medium text-[#1F1B18]">{form.guestName}</dd>
                    </div>
                    <div className="flex justify-between gap-3">
                      <dt className="text-[#5C554E]">Treatment</dt>
                      <dd className="font-medium text-[#1F1B18] text-right">
                        {selectedService.name} ({formatInr(selectedService.price)})
                      </dd>
                    </div>
                    <div className="flex justify-between gap-3">
                      <dt className="text-[#5C554E]">Arrival Window</dt>
                      <dd className="font-medium text-[#1F1B18] text-right">
                        {form.preferredTime}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-3">
                      <dt className="text-[#5C554E]">Pressure</dt>
                      <dd className="font-medium text-[#1F1B18]">{form.pressure}</dd>
                    </div>
                  </dl>

                  <div className="space-y-2.5 pt-2">
                    <a
                      href={submittedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-full bg-[#A8834B] hover:bg-[#8E6C39] text-white text-[14px] font-medium transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" strokeWidth={1.6} />
                      Confirm on WhatsApp Now
                    </a>

                    <button
                      type="button"
                      onClick={() => setSubmittedUrl(null)}
                      className="w-full min-h-[44px] px-4 py-2 rounded-full border border-[#E5DDD0] text-[13px] font-medium text-[#1F1B18] hover:border-[#1F1B18] cursor-pointer"
                    >
                      Edit Details
                    </button>
                  </div>
                </div>
              ) : (
                <form id="quick-booking-form" onSubmit={handleSubmit} noValidate className="space-y-5">
                  <p className="text-[14px] text-[#5C554E] leading-relaxed">
                    Open {BUSINESS.hoursSummary}. {BUSINESS.saturdayStatus}. No advance payment
                    required—pay via UPI, Cash, or Card at the centre.
                  </p>

                  <div>
                    <label
                      htmlFor="booking-service"
                      className="block text-[12.5px] font-semibold uppercase tracking-[0.1em] text-[#5C554E] mb-2"
                    >
                      Select Treatment
                    </label>
                    <select
                      id="booking-service"
                      value={form.serviceId}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, serviceId: e.target.value }));
                        setErrors((prev) => ({ ...prev, serviceId: undefined }));
                      }}
                      className="w-full min-h-[46px] px-3.5 py-2.5 rounded-xl bg-white border border-[#E5DDD0] text-[14px] text-[#1F1B18] focus:outline-none focus:border-[#A8834B]"
                    >
                      {TREATMENTS.map((item) => (
                        <option key={item.id} value={item.id}>
                          {item.name} — {item.duration} ({formatInr(item.price)})
                        </option>
                      ))}
                    </select>
                    {errors.serviceId && (
                      <p role="alert" className="mt-1.5 text-[12.5px] text-red-700">
                        {errors.serviceId}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-name"
                      className="block text-[12.5px] font-semibold uppercase tracking-[0.1em] text-[#5C554E] mb-2"
                    >
                      Your Name
                    </label>
                    <input
                      id="booking-name"
                      type="text"
                      required
                      value={form.guestName}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, guestName: e.target.value }));
                        setErrors((prev) => ({ ...prev, guestName: undefined }));
                      }}
                      placeholder="e.g. Ananya Sinha"
                      className="w-full min-h-[46px] px-3.5 py-2.5 rounded-xl bg-white border border-[#E5DDD0] text-[14px] text-[#1F1B18] placeholder:text-[#5C554E]/60 focus:outline-none focus:border-[#A8834B]"
                    />
                    {errors.guestName && (
                      <p role="alert" className="mt-1.5 text-[12.5px] text-red-700">
                        {errors.guestName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-phone"
                      className="block text-[12.5px] font-semibold uppercase tracking-[0.1em] text-[#5C554E] mb-2"
                    >
                      Mobile Number
                    </label>
                    <input
                      id="booking-phone"
                      type="tel"
                      required
                      value={form.guestPhone}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, guestPhone: e.target.value }));
                        setErrors((prev) => ({ ...prev, guestPhone: undefined }));
                      }}
                      placeholder="10-digit mobile number"
                      className="w-full min-h-[46px] px-3.5 py-2.5 rounded-xl bg-white border border-[#E5DDD0] text-[14px] text-[#1F1B18] placeholder:text-[#5C554E]/60 focus:outline-none focus:border-[#A8834B]"
                    />
                    {errors.guestPhone && (
                      <p role="alert" className="mt-1.5 text-[12.5px] text-red-700">
                        {errors.guestPhone}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-time"
                      className="block text-[12.5px] font-semibold uppercase tracking-[0.1em] text-[#5C554E] mb-2"
                    >
                      Preferred Arrival Window
                    </label>
                    <select
                      id="booking-time"
                      value={form.preferredTime}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, preferredTime: e.target.value }))
                      }
                      className="w-full min-h-[46px] px-3.5 py-2.5 rounded-xl bg-white border border-[#E5DDD0] text-[14px] text-[#1F1B18] focus:outline-none focus:border-[#A8834B]"
                    >
                      {TIME_WINDOWS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <span className="block text-[12.5px] font-semibold uppercase tracking-[0.1em] text-[#5C554E] mb-2">
                      Pressure Preference
                    </span>
                    <div className="grid grid-cols-2 gap-2">
                      {PRESSURE_CHOICES.map((choice) => {
                        const active = form.pressure === choice;
                        return (
                          <button
                            key={choice}
                            type="button"
                            onClick={() => setForm((prev) => ({ ...prev, pressure: choice }))}
                            aria-pressed={active}
                            className={`min-h-[40px] px-3 py-2 rounded-lg text-[13px] font-medium border transition-colors cursor-pointer ${
                              active
                                ? 'bg-[#1C1917] text-[#F8F5F0] border-[#1C1917]'
                                : 'bg-white text-[#5C554E] border-[#E5DDD0] hover:border-[#1F1B18]'
                            }`}
                          >
                            {choice}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </form>
              )}
            </div>

            {!submittedUrl && (
              <div className="p-5 bg-white border-t border-[#E5DDD0] space-y-2.5">
                <button
                  type="submit"
                  form="quick-booking-form"
                  className="w-full min-h-[48px] px-5 py-3 rounded-full bg-[#A8834B] hover:bg-[#8E6C39] text-white text-[14px] font-medium transition-colors cursor-pointer active:scale-[0.98]"
                >
                  Prepare WhatsApp Booking
                </button>
                <a
                  href={BUSINESS.telHref}
                  className="w-full inline-flex items-center justify-center gap-2 min-h-[42px] text-[13px] font-medium text-[#5C554E] hover:text-[#1F1B18]"
                >
                  <Phone className="w-3.5 h-3.5 text-[#A8834B]" strokeWidth={1.6} />
                  Prefer calling? Dial {BUSINESS.phoneDisplay}
                </a>
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

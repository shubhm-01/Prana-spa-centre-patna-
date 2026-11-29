import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Clock, Gauge, MessageCircle, Phone, Sparkles, X } from 'lucide-react';
import { BUSINESS } from '../data/business';
import { CATEGORIES, type Treatment } from '../data/treatments';
import { buildWhatsAppBookingUrl, formatInr } from '../utils/spaLogic';
import { SanctuaryImage } from './SanctuaryImage';

interface TreatmentDetailDrawerProps {
  treatment: Treatment | null;
  onClose: () => void;
  onBookWithForm: (treatment: Treatment) => void;
}

export function TreatmentDetailDrawer({
  treatment,
  onClose,
  onBookWithForm,
}: TreatmentDetailDrawerProps) {
  useEffect(() => {
    if (!treatment) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [treatment, onClose]);

  const categoryLabel = treatment
    ? CATEGORIES.find((c) => c.id === treatment.category)?.fullLabel ?? ''
    : '';

  return (
    <AnimatePresence>
      {treatment && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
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
            aria-labelledby="drawer-treatment-title"
            className="w-full max-w-[490px] h-full bg-[#F8F5F0] text-[#1F1B18] border-l border-[#E5DDD0] flex flex-col overflow-hidden"
          >
            {/* Top Bar */}
            <div className="px-6 py-4 border-b border-[#E5DDD0] flex items-center justify-between gap-4 bg-[#F8F5F0]">
              <span className="text-[11.5px] font-medium tracking-[0.16em] uppercase text-[#5C554E]">
                Ritual {treatment.number} · {categoryLabel}
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close treatment details"
                className="w-9 h-9 rounded-full border border-[#E5DDD0] hover:border-[#1F1B18] flex items-center justify-center text-[#1F1B18] cursor-pointer"
              >
                <X className="w-4 h-4" strokeWidth={1.5} />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
              <div className="aspect-[16/10] rounded-xl overflow-hidden border border-[#E5DDD0]">
                <SanctuaryImage
                  mediaKey={treatment.mediaKey}
                  alt={treatment.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <div>
                {treatment.badge && (
                  <p
                    className={`text-[11.5px] font-semibold tracking-[0.14em] uppercase mb-1.5 ${
                      treatment.badge === 'Introductory Offer'
                        ? 'text-[#5B6B5A]'
                        : 'text-[#A8834B]'
                    }`}
                  >
                    {treatment.badge}
                  </p>
                )}

                <div className="flex items-baseline justify-between gap-4">
                  <h2
                    id="drawer-treatment-title"
                    className="font-serif text-[32px] font-normal text-[#1F1B18] leading-[1.1]"
                  >
                    {treatment.name}
                  </h2>
                  <span className="font-sans text-[20px] font-semibold text-[#1F1B18] tabular-nums shrink-0">
                    {formatInr(treatment.price)}
                  </span>
                </div>

                <p className="mt-3 text-[14.5px] text-[#5C554E] leading-[1.7]">
                  {treatment.fullDescription}
                </p>
              </div>

              {/* Key Attributes */}
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-white border border-[#E5DDD0] rounded-xl p-4">
                  <div className="flex items-center gap-2 text-[12px] text-[#5C554E]">
                    <Clock className="w-3.5 h-3.5 text-[#A8834B]" strokeWidth={1.5} />
                    <span>Duration Options</span>
                  </div>
                  <p className="mt-1.5 text-[13.5px] font-medium text-[#1F1B18] tabular-nums">
                    {treatment.durationOptions.join(' / ')}
                  </p>
                </div>

                <div className="bg-white border border-[#E5DDD0] rounded-xl p-4">
                  <div className="flex items-center gap-2 text-[12px] text-[#5C554E]">
                    <Gauge className="w-3.5 h-3.5 text-[#A8834B]" strokeWidth={1.5} />
                    <span>Pressure Level</span>
                  </div>
                  <p className="mt-1.5 text-[13.5px] font-medium text-[#1F1B18]">
                    {treatment.pressure} (Tailored to you)
                  </p>
                </div>
              </div>

              {/* Ideal For */}
              <div className="bg-[#EFE9DF]/70 border border-[#E5DDD0] rounded-xl p-4">
                <div className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.12em] text-[#5C554E]">
                  <Sparkles className="w-3.5 h-3.5 text-[#A8834B]" strokeWidth={1.5} />
                  <span>Ideal For</span>
                </div>
                <p className="mt-1.5 text-[14px] text-[#1F1B18] leading-relaxed">
                  {treatment.idealFor}
                </p>
              </div>

              {/* Benefits */}
              <div>
                <h3 className="font-sans text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[#5C554E] mb-3">
                  What You Experience
                </h3>
                <ul className="space-y-2.5">
                  {treatment.benefits.map((benefit) => (
                    <li key={benefit} className="flex items-start gap-2.5 text-[14px] text-[#1F1B18]">
                      <Check
                        className="w-4 h-4 text-[#5B6B5A] shrink-0 mt-0.5"
                        strokeWidth={1.8}
                      />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Sticky Bottom Booking Footer */}
            <div className="p-5 bg-white border-t border-[#E5DDD0] space-y-2.5">
              <a
                href={buildWhatsAppBookingUrl({
                  serviceName: treatment.name,
                  duration: treatment.duration,
                })}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-full bg-[#A8834B] hover:bg-[#8E6C39] text-white text-[14px] font-medium transition-colors active:scale-[0.98]"
              >
                <MessageCircle className="w-4 h-4" strokeWidth={1.6} />
                Book on WhatsApp · {formatInr(treatment.price)}
              </a>

              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onBookWithForm(treatment);
                  }}
                  className="min-h-[44px] px-4 py-2 rounded-full border border-[#1C1917] text-[#1F1B18] hover:bg-[#1C1917] hover:text-[#F8F5F0] text-[13px] font-medium transition-colors cursor-pointer"
                >
                  Choose Time Slot
                </button>
                <a
                  href={BUSINESS.telHref}
                  className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2 rounded-full border border-[#E5DDD0] text-[#1F1B18] hover:border-[#1F1B18] text-[13px] font-medium transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-[#A8834B]" strokeWidth={1.6} />
                  Call Reception
                </a>
              </div>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

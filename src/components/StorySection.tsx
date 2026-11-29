import { motion } from 'framer-motion';
import { Phone } from 'lucide-react';
import { BUSINESS, STORY_STEPS } from '../data/business';
import { SanctuaryImage } from './SanctuaryImage';

interface StorySectionProps {
  onOpenBooking: () => void;
}

export function StorySection({ onOpenBooking }: StorySectionProps) {
  return (
    <section id="story" className="py-20 md:py-28 bg-[#EFE9DF]/65 border-y border-[#E5DDD0]">
      <div className="max-w-[1240px] mx-auto px-5 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left: Overlapping High-Res Editorial Photography */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 relative pb-12 sm:pb-16 pr-4 sm:pr-12"
          >
            <div className="aspect-[4/4.4] rounded-2xl overflow-hidden border border-[#E5DDD0] bg-[#E5DDD0]">
              <SanctuaryImage
                mediaKey="bodyMassage"
                alt="Quiet private therapy suite at Prana Spa Centre, Patna"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Overlapping Secondary Detail Frame */}
            <div className="absolute right-0 bottom-0 w-[52%] sm:w-[48%] aspect-[4/3] rounded-xl overflow-hidden border-4 border-[#F8F5F0] shadow-lg bg-[#EFE9DF]">
              <SanctuaryImage
                mediaKey="loungeTea"
                alt="Post-session herbal tea relaxation lounge corner"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

          {/* Right: Editorial Story & 3-Step Guest Journey */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <p className="text-[12px] font-medium tracking-[0.2em] uppercase text-[#A8834B] mb-3">
              The Prana Experience
            </p>
            <h2
              className="font-serif font-normal text-[#1F1B18] leading-[1.08] text-balance"
              style={{ fontSize: 'clamp(2.25rem, 4.4vw, 3.5rem)' }}
            >
              Wellness begins with{' '}
              <em className="italic font-normal text-[#8E6C39]">a pause.</em>
            </h2>

            <p className="mt-5 text-[15.5px] text-[#5C554E] leading-[1.72]">
              Nestled at Boring Road Crossing in Sri Krishna Puri, Prana Spa Centre was created as a
              dignified, serene refuge from Patna’s pace. Whether you arrive for an early-morning
              reset at 07:00 AM or a quiet recovery session after midnight, every appointment
              follows the same unhurried hospitality standard.
            </p>

            {/* 3-Step Guest Journey */}
            <ol className="mt-8 space-y-6 border-t border-[#E5DDD0] pt-7">
              {STORY_STEPS.map((step) => (
                <li key={step.number} className="flex items-start gap-4">
                  <span className="font-serif text-[26px] leading-none text-[#A8834B] tabular-nums shrink-0 mt-0.5">
                    {step.number}.
                  </span>
                  <div>
                    <h3 className="font-sans text-[15px] font-semibold text-[#1F1B18]">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-[14px] text-[#5C554E] leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            {/* Clear High-Trust Actions */}
            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onOpenBooking}
                className="inline-flex items-center justify-center min-h-[48px] px-7 py-3 rounded-full bg-[#1C1917] hover:bg-[#A8834B] text-[#F8F5F0] text-[14px] font-medium transition-colors duration-200 whitespace-nowrap active:scale-[0.98] cursor-pointer"
              >
                Reserve Your Session
              </button>

              <a
                href={BUSINESS.telHref}
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-full border border-[#E5DDD0] bg-white hover:border-[#1F1B18] text-[#1F1B18] text-[14px] font-medium transition-colors duration-200 whitespace-nowrap active:scale-[0.98]"
              >
                <Phone className="w-4 h-4 text-[#A8834B]" strokeWidth={1.5} />
                Call {BUSINESS.phoneDisplay}
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

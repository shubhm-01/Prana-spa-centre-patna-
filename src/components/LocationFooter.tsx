import { motion } from 'framer-motion';
import { ArrowUp, Clock, MapPin, MessageCircle, Navigation, Phone } from 'lucide-react';
import { BUSINESS } from '../data/business';
import { buildWhatsAppBookingUrl } from '../utils/spaLogic';
import { PranaEmblem } from './SanctuaryImage';

interface LocationFooterProps {
  onOpenBooking: () => void;
}

export function LocationFooter({ onOpenBooking }: LocationFooterProps) {
  return (
    <>
      {/* Section 10A: Split Contact, Hours & Embedded Google Map */}
      <section id="contact" className="py-20 md:py-28 bg-[#EFE9DF]/70 border-t border-[#E5DDD0]">
        <div className="max-w-[1240px] mx-auto px-5 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="mb-10 md:mb-12"
          >
            <p className="text-[12px] font-medium tracking-[0.2em] uppercase text-[#A8834B] mb-3">
              Visit Our Patna Sanctuary
            </p>
            <h2
              className="font-serif font-normal text-[#1F1B18] leading-[1.08] text-balance"
              style={{ fontSize: 'clamp(2.25rem, 4.5vw, 3.5rem)' }}
            >
              Find us at{' '}
              <em className="italic font-normal text-[#8E6C39]">Boring Road Crossing.</em>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
            {/* Left Info Card */}
            <div className="lg:col-span-5 bg-white border border-[#E5DDD0] rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-7">
              <div className="space-y-6">
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-full bg-[#F8F5F0] border border-[#E5DDD0] flex items-center justify-center text-[#A8834B] shrink-0">
                    <MapPin className="w-[18px] h-[18px]" strokeWidth={1.5} />
                  </div>
                  <div>
                    <h3 className="font-sans text-[13px] font-semibold uppercase tracking-[0.12em] text-[#5C554E]">
                      Address
                    </h3>
                    <p className="mt-1 text-[15px] text-[#1F1B18] leading-relaxed">
                      {BUSINESS.address}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-full bg-[#F8F5F0] border border-[#E5DDD0] flex items-center justify-center text-[#5B6B5A] shrink-0">
                    <Clock className="w-[18px] h-[18px]" strokeWidth={1.5} />
                  </div>
                  <div>
                    <h3 className="font-sans text-[13px] font-semibold uppercase tracking-[0.12em] text-[#5C554E]">
                      Operating Hours
                    </h3>
                    <p className="mt-1 text-[15px] font-medium text-[#1F1B18] tabular-nums">
                      {BUSINESS.hoursSummary}
                    </p>
                    <p className="text-[13.5px] text-[#5C554E] mt-0.5">
                      {BUSINESS.saturdayStatus} · Late-evening appointments welcomed
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-full bg-[#F8F5F0] border border-[#E5DDD0] flex items-center justify-center text-[#A8834B] shrink-0">
                    <Phone className="w-[18px] h-[18px]" strokeWidth={1.5} />
                  </div>
                  <div>
                    <h3 className="font-sans text-[13px] font-semibold uppercase tracking-[0.12em] text-[#5C554E]">
                      Reception Desk
                    </h3>
                    <a
                      href={BUSINESS.telHref}
                      className="mt-1 inline-block font-serif text-[26px] text-[#1F1B18] hover:text-[#8E6C39] transition-colors tabular-nums"
                    >
                      {BUSINESS.phoneDisplay}
                    </a>
                    <p className="text-[13px] text-[#5C554E]">
                      UPI, Cash & Cards accepted · Instant WhatsApp confirmation
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-[#EFE9DF] space-y-2.5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <a
                    href={buildWhatsAppBookingUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 min-h-[46px] px-4 py-2.5 rounded-full bg-[#A8834B] hover:bg-[#8E6C39] text-white text-[13.5px] font-medium transition-colors whitespace-nowrap active:scale-[0.98]"
                  >
                    <MessageCircle className="w-4 h-4" strokeWidth={1.6} />
                    Book on WhatsApp
                  </a>

                  <a
                    href={BUSINESS.telHref}
                    className="inline-flex items-center justify-center gap-2 min-h-[46px] px-4 py-2.5 rounded-full bg-[#1C1917] hover:bg-[#2F2A26] text-[#F8F5F0] text-[13.5px] font-medium transition-colors whitespace-nowrap active:scale-[0.98]"
                  >
                    <Phone className="w-4 h-4" strokeWidth={1.5} />
                    Call {BUSINESS.phoneDisplay}
                  </a>
                </div>

                <a
                  href={BUSINESS.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-full border border-[#E5DDD0] hover:border-[#1F1B18] text-[#1F1B18] text-[13.5px] font-medium transition-colors active:scale-[0.98]"
                >
                  <Navigation className="w-4 h-4 text-[#A8834B]" strokeWidth={1.5} />
                  Get Directions on Google Maps
                </a>
              </div>
            </div>

            {/* Right Interactive Google Map Embed */}
            <div className="lg:col-span-7 rounded-2xl overflow-hidden border border-[#E5DDD0] bg-[#E5DDD0] min-h-[340px] lg:min-h-[460px] relative">
              <iframe
                title="Prana Spa Centre, Boring Road Crossing, Sri Krishna Puri, Patna Map"
                src={BUSINESS.googleMapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full min-h-[340px] lg:min-h-[460px] border-0 grayscale-[20%] contrast-[1.03]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Section 10B: Sanctuary Espresso Footer */}
      <footer className="bg-[#1C1917] text-[#EFE9DF] pt-16 pb-28 md:pb-12 border-t border-white/10">
        <div className="max-w-[1240px] mx-auto px-5 md:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
            {/* Brand Column */}
            <div className="lg:col-span-4">
              <a href="#top" className="inline-flex items-center gap-2.5">
                <PranaEmblem className="w-7 h-7 text-[#D9BA89]" />
                <span className="flex flex-col leading-none">
                  <span className="font-serif text-[22px] tracking-[0.14em] text-[#F8F5F0]">
                    {BUSINESS.shortName}
                  </span>
                  <span className="text-[9px] tracking-[0.22em] text-[#EFE9DF]/65 mt-0.5">
                    {BUSINESS.subtitle}
                  </span>
                </span>
              </a>
              <p className="mt-4 text-[14px] text-[#EFE9DF]/75 leading-relaxed max-w-[320px]">
                {BUSINESS.tagline}. Private, hygienic AC therapy suites offering 26 personalised body
                massages and botanical wellness rituals.
              </p>
              <a
                href={BUSINESS.telHref}
                className="mt-4 inline-block font-serif text-[24px] text-[#E5C99B] hover:text-white transition-colors tabular-nums"
              >
                {BUSINESS.phoneDisplay}
              </a>
            </div>

            {/* Quick Links */}
            <div className="lg:col-span-2">
              <p className="text-[11.5px] font-semibold tracking-[0.18em] uppercase text-[#E5C99B] mb-4">
                Explore
              </p>
              <ul className="space-y-2.5 text-[14px] text-[#EFE9DF]/80">
                <li>
                  <a href="#treatments" className="hover:text-white transition-colors">
                    Treatments (26)
                  </a>
                </li>
                <li>
                  <a href="#ambience" className="hover:text-white transition-colors">
                    Ambience
                  </a>
                </li>
                <li>
                  <a href="#story" className="hover:text-white transition-colors">
                    Our Story
                  </a>
                </li>
                <li>
                  <a href="#reviews" className="hover:text-white transition-colors">
                    Guest Reviews
                  </a>
                </li>
                <li>
                  <a href="#faq" className="hover:text-white transition-colors">
                    FAQ
                  </a>
                </li>
              </ul>
            </div>

            {/* Appointments */}
            <div className="lg:col-span-3">
              <p className="text-[11.5px] font-semibold tracking-[0.18em] uppercase text-[#E5C99B] mb-4">
                Appointments
              </p>
              <ul className="space-y-2.5 text-[14px] text-[#EFE9DF]/80">
                <li>
                  <a
                    href={buildWhatsAppBookingUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    Book on WhatsApp
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenBooking}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Quick Booking Request
                  </button>
                </li>
                <li>
                  <a href={BUSINESS.telHref} className="hover:text-white transition-colors">
                    Call {BUSINESS.phoneDisplay}
                  </a>
                </li>
                <li>
                  <a
                    href={BUSINESS.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    Directions on Google Maps
                  </a>
                </li>
              </ul>
            </div>

            {/* Visit & Hours */}
            <div className="lg:col-span-3">
              <p className="text-[11.5px] font-semibold tracking-[0.18em] uppercase text-[#E5C99B] mb-4">
                Visit
              </p>
              <p className="text-[13.5px] text-[#EFE9DF]/80 leading-relaxed">{BUSINESS.address}</p>
              <p className="mt-3 text-[13.5px] text-[#F8F5F0] tabular-nums">
                {BUSINESS.hoursSummary}
              </p>
              <p className="text-[13px] text-[#EFE9DF]/65 mt-0.5">{BUSINESS.saturdayStatus}</p>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[12.5px] text-[#EFE9DF]/65">
            <span>© 2026 Prana Spa Centre, Patna</span>
            <span>Visuals shown are for ambiance representation.</span>
            <a
              href="#top"
              className="inline-flex items-center gap-1.5 text-[#E5C99B] hover:text-white transition-colors"
            >
              Back to top
              <ArrowUp className="w-3.5 h-3.5" strokeWidth={1.5} />
            </a>
          </div>
        </div>
      </footer>

      {/* Section 10C: Mobile Sticky Bottom Action Bar (md:hidden) */}
      <div
        role="region"
        aria-label="Quick mobile contact bar"
        className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#F8F5F0]/95 backdrop-blur-md border-t border-[#E5DDD0] px-4 pt-2 pb-safe"
      >
        <div className="grid grid-cols-2 gap-2.5 max-w-md mx-auto">
          <a
            href={BUSINESS.telHref}
            className="flex items-center justify-center gap-2 min-h-[48px] rounded-full border border-[#1C1917] bg-white text-[#1F1B18] text-[13.5px] font-medium active:scale-[0.98]"
          >
            <Phone className="w-4 h-4 text-[#A8834B]" strokeWidth={1.6} />
            Call Now
          </a>
          <a
            href={buildWhatsAppBookingUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 min-h-[48px] rounded-full bg-[#A8834B] text-white text-[13.5px] font-medium active:scale-[0.98]"
          >
            <MessageCircle className="w-4 h-4" strokeWidth={1.6} />
            WhatsApp Book
          </a>
        </div>
      </div>
    </>
  );
}

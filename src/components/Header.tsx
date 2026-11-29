import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, MessageCircle, Phone, X } from 'lucide-react';
import { BUSINESS } from '../data/business';
import { buildWhatsAppBookingUrl } from '../utils/spaLogic';
import { PranaEmblem } from './SanctuaryImage';

interface HeaderProps {
  onOpenBooking: () => void;
}

const NAV_LINKS = [
  { href: '#treatments', label: 'Treatments (26)' },
  { href: '#ambience', label: 'Ambience' },
  { href: '#story', label: 'Story' },
  { href: '#reviews', label: 'Reviews' },
  { href: '#faq', label: 'FAQ' },
  { href: '#contact', label: 'Contact' },
] as const;

export function Header({ onOpenBooking }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-colors duration-300 ${
          scrolled
            ? 'bg-[#F8F5F0]/90 backdrop-blur-md border-b border-[#E5DDD0] text-[#1F1B18]'
            : 'bg-gradient-to-b from-[#1C1917]/55 to-transparent text-[#F8F5F0]'
        }`}
      >
        <div className="max-w-[1240px] mx-auto px-5 md:px-8 h-16 md:h-[74px] flex items-center justify-between gap-6">
          {/* Zone 1: Brand Emblem & Wordmark */}
          <a
            href="#top"
            className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A8834B] rounded-sm"
            aria-label="Prana Spa Centre, Patna Home"
          >
            <PranaEmblem
              className={`w-7 h-7 transition-colors duration-300 ${
                scrolled ? 'text-[#A8834B]' : 'text-[#D9BA89]'
              }`}
            />
            <span className="flex flex-col leading-none">
              <span className="font-serif text-[21px] md:text-[23px] font-medium tracking-[0.14em]">
                {BUSINESS.shortName}
              </span>
              <span
                className={`text-[9px] font-medium tracking-[0.22em] mt-0.5 transition-colors duration-300 ${
                  scrolled ? 'text-[#5C554E]' : 'text-[#EFE9DF]/80'
                }`}
              >
                {BUSINESS.subtitle}
              </span>
            </span>
          </a>

          {/* Zone 2: Clean Desktop Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7 text-[13.5px] font-medium"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`whitespace-nowrap shrink-0 py-1 border-b border-transparent transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A8834B] rounded-sm ${
                  scrolled
                    ? 'text-[#5C554E] hover:text-[#1F1B18] hover:border-[#A8834B]'
                    : 'text-[#F8F5F0]/88 hover:text-white hover:border-[#D9BA89]'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Phone Icon + Primary CTA / Mobile Hamburger */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href={BUSINESS.telHref}
              aria-label={`Call ${BUSINESS.phoneDisplay}`}
              title={`Call ${BUSINESS.phoneDisplay}`}
              className={`hidden sm:inline-flex items-center justify-center w-10 h-10 rounded-full border transition-colors duration-200 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A8834B] ${
                scrolled
                  ? 'border-[#E5DDD0] text-[#1F1B18] hover:border-[#A8834B] hover:text-[#A8834B]'
                  : 'border-white/25 text-[#F8F5F0] hover:bg-white/10'
              }`}
            >
              <Phone className="w-4 h-4" strokeWidth={1.5} />
            </a>

            <button
              type="button"
              onClick={onOpenBooking}
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-full text-[13px] font-medium tracking-wide bg-[#A8834B] text-white hover:bg-[#8E6C39] transition-colors duration-200 whitespace-nowrap shrink-0 active:scale-[0.98] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A8834B] focus-visible:ring-offset-2"
            >
              Book Now
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileMenuOpen}
              className={`lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border transition-colors active:scale-[0.96] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A8834B] ${
                scrolled
                  ? 'border-[#E5DDD0] text-[#1F1B18]'
                  : 'border-white/30 text-white'
              }`}
            >
              <Menu className="w-5 h-5" strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Height Glass Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 lg:hidden bg-[#1C1917]/55 backdrop-blur-sm"
            onClick={() => setMobileMenuOpen(false)}
          >
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
              className="ml-auto h-full w-full max-w-[330px] bg-[#F8F5F0]/95 backdrop-blur-xl text-[#1F1B18] border-l border-[#E5DDD0] flex flex-col justify-between p-6"
            >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-[#E5DDD0]">
                  <div className="flex items-center gap-2.5">
                    <PranaEmblem className="w-6 h-6 text-[#A8834B]" />
                    <span className="font-serif text-xl tracking-[0.14em] font-medium">
                      {BUSINESS.shortName}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setMobileMenuOpen(false)}
                    aria-label="Close navigation menu"
                    className="w-10 h-10 rounded-full border border-[#E5DDD0] flex items-center justify-center text-[#1F1B18] active:scale-[0.96] cursor-pointer"
                  >
                    <X className="w-5 h-5" strokeWidth={1.5} />
                  </button>
                </div>

                <nav className="mt-6 flex flex-col gap-1" aria-label="Mobile links">
                  {NAV_LINKS.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="py-3.5 text-lg font-serif text-[#1F1B18] border-b border-[#E5DDD0]/60 hover:text-[#A8834B] transition-colors"
                    >
                      {link.label}
                    </a>
                  ))}
                </nav>
              </div>

              <div className="pt-6 space-y-3">
                <p className="text-xs text-[#5C554E] leading-relaxed">
                  {BUSINESS.hoursSummary}
                  <br />
                  {BUSINESS.saturdayStatus}
                </p>
                <div className="grid grid-cols-2 gap-2.5">
                  <a
                    href={BUSINESS.telHref}
                    className="flex items-center justify-center gap-2 min-h-[46px] rounded-full border border-[#1F1B18] text-[#1F1B18] text-xs font-medium active:scale-[0.98]"
                  >
                    <Phone className="w-4 h-4" strokeWidth={1.5} />
                    Call Now
                  </a>
                  <a
                    href={buildWhatsAppBookingUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 min-h-[46px] rounded-full bg-[#A8834B] text-white text-xs font-medium active:scale-[0.98]"
                  >
                    <MessageCircle className="w-4 h-4" strokeWidth={1.5} />
                    WhatsApp
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenBooking();
                  }}
                  className="w-full min-h-[46px] rounded-full bg-[#1C1917] text-[#F8F5F0] text-xs font-medium tracking-wide active:scale-[0.98] cursor-pointer"
                >
                  Quick Appointment Form
                </button>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, MessageCircle } from 'lucide-react';
import { HERO_AMBIENT_VIDEO_URL, MEDIA_ASSETS } from '../data/media';
import { buildWhatsAppBookingUrl } from '../utils/spaLogic';

const LUXURY_EASE = [0.22, 1, 0.36, 1] as const;

export function HeroSection() {
  const [videoFailed, setVideoFailed] = useState(false);
  const [videoPlaying, setVideoPlaying] = useState(false);

  return (
    <section
      id="top"
      className="relative min-h-[90svh] flex flex-col justify-end overflow-hidden bg-[#1C1917] text-[#F8F5F0]"
    >
      {/* Background Media Layer: High-Res Sanctuary Photograph + Ambient Video + Silk Mesh */}
      <div className="absolute inset-0 pointer-events-none select-none">
        <img
          src={MEDIA_ASSETS.heroSuite.src}
          alt={MEDIA_ASSETS.heroSuite.alt}
          referrerPolicy="no-referrer"
          className={`absolute inset-0 w-full h-full object-cover scale-[1.01] transition-opacity duration-700 ${
            videoPlaying && !videoFailed ? 'md:opacity-0' : 'opacity-100'
          }`}
        />

        {!videoFailed && (
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster={MEDIA_ASSETS.heroSuite.src}
            onPlaying={() => setVideoPlaying(true)}
            onError={() => setVideoFailed(true)}
            aria-hidden="true"
            className={`hidden md:block absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
              videoPlaying ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <source src={HERO_AMBIENT_VIDEO_URL} type="video/mp4" />
          </video>
        )}

        {/* Lightweight ambient silk gradient layer */}
        <div className="ambient-silk-mesh absolute inset-0 opacity-60" />

        {/* Measured Espresso Vignette for crisp WCAG AA/AAA text legibility */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(28,25,23,0.56) 0%, rgba(28,25,23,0.48) 45%, rgba(28,25,23,0.82) 100%)',
          }}
        />
      </div>

      {/* Foreground Content */}
      <div className="relative z-10 max-w-[1240px] w-full mx-auto px-5 md:px-8 pt-28 pb-24 md:pt-36 md:pb-16">
        <div className="max-w-[740px]">
          {/* Location Eyebrow */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: LUXURY_EASE }}
            className="text-[12px] md:text-[13px] font-medium tracking-[0.18em] uppercase text-[#E7D3B3] mb-5"
          >
            Sri Krishna Puri · Boring Road Crossing, Patna
          </motion.p>

          {/* Calm Editorial Masked Headline — Explicit Spacing Around Italic */}
          <h1
            className="font-serif font-normal text-[#F8F5F0] leading-[1.03] tracking-[-0.01em] text-balance"
            style={{ fontSize: 'clamp(3rem, 7vw, 5.5rem)' }}
          >
            <span className="block overflow-hidden pb-1">
              <motion.span
                className="block"
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.85, delay: 0.08, ease: LUXURY_EASE }}
              >
                Come back to{' '}
                <em className="italic font-normal text-[#E5C99B]">yourself.</em>
              </motion.span>
            </span>
          </h1>

          {/* Calm 2-Line Sanctuary Promise */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.22, ease: LUXURY_EASE }}
            className="mt-6 text-[15.5px] md:text-[17.5px] text-[#EFE9DF]/90 leading-[1.68] max-w-[560px] font-normal"
          >
            Step away from the rush of Patna into freshly sanitized private AC therapy suites.
            Personalised body massages, botanical rituals, and unhurried care open Sunday to Friday
            until 02:30 AM.
          </motion.p>

          {/* Dual High-Trust CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.34, ease: LUXURY_EASE }}
            className="mt-8 flex flex-col sm:flex-row sm:items-center gap-3.5"
          >
            <a
              href={buildWhatsAppBookingUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 min-h-[50px] px-7 py-3.5 rounded-full bg-[#A8834B] hover:bg-[#8E6C39] text-white text-[14px] font-medium tracking-wide transition-colors duration-200 whitespace-nowrap active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5C99B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1C1917]"
            >
              <MessageCircle className="w-4 h-4" strokeWidth={1.6} />
              Book on WhatsApp
            </a>

            <a
              href="#treatments"
              className="inline-flex items-center justify-center gap-2 min-h-[50px] px-7 py-3.5 rounded-full border border-[#F8F5F0]/40 bg-[#1C1917]/30 backdrop-blur-sm hover:bg-[#F8F5F0]/15 text-[#F8F5F0] text-[14px] font-medium tracking-wide transition-colors duration-200 whitespace-nowrap active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5C99B]"
            >
              Explore 26 Treatments
              <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
            </a>
          </motion.div>
        </div>

        {/* Bottom Pause · Breathe · Reset Cue & Scroll Anchor */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.55, ease: LUXURY_EASE }}
          className="mt-14 md:mt-20 pt-6 border-t border-white/15 flex flex-wrap items-center justify-between gap-4 text-[12px] tracking-[0.22em] uppercase text-[#EFE9DF]/75"
        >
          <p className="flex items-center gap-3">
            <span>Pause</span>
            <span aria-hidden="true" className="text-[#D9BA89]">
              ·
            </span>
            <span>Breathe</span>
            <span aria-hidden="true" className="text-[#D9BA89]">
              ·
            </span>
            <span>Reset</span>
          </p>

          <a
            href="#trust-sanctuary"
            className="inline-flex items-center gap-2 text-[#EFE9DF]/85 hover:text-white transition-colors"
          >
            <span>Scroll to discover</span>
            <ArrowDown className="w-3.5 h-3.5" strokeWidth={1.5} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { GALLERY_FRAMES } from '../data/business';
import { SanctuaryImage } from './SanctuaryImage';

export function AmbienceGallery() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxIndex(null);
      } else if (event.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % GALLERY_FRAMES.length
        );
      } else if (event.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + GALLERY_FRAMES.length) % GALLERY_FRAMES.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex]);

  const handleMobileScroll = () => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const cardWidth = el.clientWidth * 0.85;
    if (cardWidth <= 0) return;
    const index = Math.round(el.scrollLeft / cardWidth);
    setActiveSlide(Math.max(0, Math.min(GALLERY_FRAMES.length - 1, index)));
  };

  const scrollToSlide = (index: number) => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const cardWidth = el.clientWidth * 0.85;
    el.scrollTo({ left: index * cardWidth, behavior: 'smooth' });
    setActiveSlide(index);
  };

  const activeFrame = lightboxIndex !== null ? GALLERY_FRAMES[lightboxIndex] : null;

  return (
    <section id="ambience" className="py-20 md:py-28 bg-[#F8F5F0]">
      <div className="max-w-[1240px] mx-auto px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 md:mb-12"
        >
          <div>
            <p className="text-[12px] font-medium tracking-[0.2em] uppercase text-[#A8834B] mb-3">
              Inside The Sanctuary
            </p>
            <h2
              className="font-serif font-normal text-[#1F1B18] leading-[1.08] text-balance"
              style={{ fontSize: 'clamp(2.25rem, 4.5vw, 3.6rem)' }}
            >
              Moments of{' '}
              <em className="italic font-normal text-[#8E6C39]">stillness.</em>
            </h2>
          </div>

          <p className="text-[15px] text-[#5C554E] max-w-[420px] leading-relaxed">
            Soft amber lighting, honed stone textures, warm botanical oils, and crisp linens
            thoughtfully composed to help your shoulders drop the moment you arrive.
          </p>
        </motion.div>

        {/* Mobile Horizontal Snap-Scroll Carousel (< md) */}
        <div className="md:hidden">
          <div
            ref={scrollContainerRef}
            onScroll={handleMobileScroll}
            className="flex gap-4 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-3 -mx-5 px-5"
          >
            {GALLERY_FRAMES.map((frame, index) => (
              <figure
                key={frame.id}
                className="snap-center shrink-0 w-[85vw] max-w-[360px] bg-white border border-[#E5DDD0] rounded-xl overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(index)}
                  aria-label={`Open ${frame.title} in full view`}
                  className="block w-full aspect-[4/3] overflow-hidden relative cursor-pointer"
                >
                  <SanctuaryImage
                    mediaKey={frame.mediaKey}
                    alt={frame.title}
                    className="w-full h-full object-cover"
                  />
                </button>
                <figcaption className="p-4">
                  <p className="font-serif text-[21px] text-[#1F1B18] leading-snug">
                    {frame.title}
                  </p>
                  <p className="mt-1 text-[13px] text-[#5C554E] leading-relaxed">{frame.caption}</p>
                </figcaption>
              </figure>
            ))}
          </div>

          {/* Interactive Pagination Dots */}
          <div className="flex items-center justify-center gap-2 mt-4" role="tablist" aria-label="Gallery slides">
            {GALLERY_FRAMES.map((frame, index) => (
              <button
                key={frame.id}
                type="button"
                role="tab"
                aria-selected={activeSlide === index}
                aria-label={`View slide ${index + 1}: ${frame.title}`}
                onClick={() => scrollToSlide(index)}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  activeSlide === index ? 'w-7 bg-[#A8834B]' : 'w-2 bg-[#D6CCB8]'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Desktop Curated 6-Frame Bento Grid (>= md) */}
        <div className="hidden md:grid md:grid-cols-3 gap-6 auto-rows-[270px]">
          {GALLERY_FRAMES.map((frame, index) => (
            <motion.figure
              key={frame.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.75,
                delay: (index % 3) * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`group relative rounded-xl overflow-hidden border border-[#E5DDD0] bg-[#EFE9DF] ${
                frame.spanClass ?? ''
              }`}
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(index)}
                aria-label={`View ${frame.title}`}
                className="block w-full h-full text-left relative cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#A8834B]"
              >
                <SanctuaryImage
                  mediaKey={frame.mediaKey}
                  alt={frame.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />

                {/* Measured Dark Scrim for Crisp Caption Legibility */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#1C1917]/82 via-[#1C1917]/15 to-transparent" />

                <span
                  aria-hidden="true"
                  className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#1C1917]/55 backdrop-blur-sm border border-white/20 text-[#F8F5F0] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                >
                  <Expand className="w-4 h-4" strokeWidth={1.5} />
                </span>

                <figcaption className="absolute inset-x-0 bottom-0 p-5 text-[#F8F5F0]">
                  <span className="block font-serif text-[22px] leading-snug">{frame.title}</span>
                  <span className="block mt-1 text-[13px] text-[#EFE9DF]/85 leading-relaxed line-clamp-2">
                    {frame.caption}
                  </span>
                </figcaption>
              </button>
            </motion.figure>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeFrame && lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setLightboxIndex(null)}
            role="dialog"
            aria-modal="true"
            aria-label={activeFrame.title}
            className="fixed inset-0 z-50 bg-[#1C1917]/92 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full"
            >
              <div className="flex items-center justify-between text-[#EFE9DF] mb-4">
                <span className="text-[12.5px] tracking-[0.18em] uppercase text-[#E5C99B] tabular-nums">
                  {String(lightboxIndex + 1).padStart(2, '0')} / {String(GALLERY_FRAMES.length).padStart(2, '0')}
                </span>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(null)}
                  aria-label="Close lightbox"
                  className="w-10 h-10 rounded-full border border-white/20 text-[#F8F5F0] hover:bg-white/10 flex items-center justify-center cursor-pointer"
                >
                  <X className="w-5 h-5" strokeWidth={1.5} />
                </button>
              </div>

              <div className="relative aspect-[16/10] rounded-xl overflow-hidden border border-white/15 bg-[#1C1917]">
                <SanctuaryImage
                  mediaKey={activeFrame.mediaKey}
                  alt={activeFrame.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[#F8F5F0]">
                <div>
                  <h3 className="font-serif text-[26px] leading-snug">{activeFrame.title}</h3>
                  <p className="text-[14px] text-[#EFE9DF]/80 mt-0.5">{activeFrame.caption}</p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + GALLERY_FRAMES.length) % GALLERY_FRAMES.length
                      )
                    }
                    aria-label="Previous image"
                    className="w-11 h-11 rounded-full border border-white/25 hover:border-[#E5C99B] text-[#F8F5F0] flex items-center justify-center cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" strokeWidth={1.5} />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex + 1) % GALLERY_FRAMES.length)
                    }
                    aria-label="Next image"
                    className="w-11 h-11 rounded-full border border-white/25 hover:border-[#E5C99B] text-[#F8F5F0] flex items-center justify-center cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" strokeWidth={1.5} />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

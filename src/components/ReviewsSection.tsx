import { motion } from 'framer-motion';
import { ArrowUpRight, Star } from 'lucide-react';
import { BUSINESS, GUEST_REVIEWS, type GuestReview } from '../data/business';

function ReviewCard({ review }: { review: GuestReview }) {
  return (
    <article className="w-[310px] sm:w-[370px] shrink-0 bg-white border border-[#E5DDD0] rounded-xl p-6 flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between gap-2 mb-4">
          <div className="flex items-center gap-0.5 text-[#A8834B]" aria-label={`${review.rating} out of 5 stars`}>
            {Array.from({ length: review.rating }).map((_, idx) => (
              <Star key={idx} className="w-3.5 h-3.5 fill-[#A8834B] text-[#A8834B]" strokeWidth={1.5} />
            ))}
          </div>
          <span className="text-[11.5px] font-medium text-[#5B6B5A]">Verified Guest</span>
        </div>

        <p className="text-[14.5px] text-[#1F1B18] leading-[1.68]">“{review.quote}”</p>
      </div>

      <div className="mt-5 pt-4 border-t border-[#EFE9DF]">
        <p className="font-sans text-[14px] font-semibold text-[#1F1B18]">{review.name}</p>
        <p className="text-[12.5px] text-[#5C554E] mt-0.5">
          {review.context} · {review.treatment}
        </p>
      </div>
    </article>
  );
}

export function ReviewsSection() {
  return (
    <section id="reviews" className="py-20 md:py-28 bg-[#EFE9DF]/70 border-y border-[#E5DDD0] overflow-hidden">
      <div className="max-w-[1240px] mx-auto px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 md:mb-12"
        >
          <div>
            <p className="text-[12px] font-medium tracking-[0.2em] uppercase text-[#A8834B] mb-3">
              Guest Words · Sri Krishna Puri & Patna
            </p>
            <h2
              className="font-serif font-normal text-[#1F1B18] leading-[1.08] text-balance"
              style={{ fontSize: 'clamp(2.25rem, 4.5vw, 3.5rem)' }}
            >
              Trusted for calm,{' '}
              <em className="italic font-normal text-[#8E6C39]">hygienic care.</em>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <div className="text-left">
              <div className="flex items-center gap-2">
                <span className="font-serif text-[32px] leading-none text-[#1F1B18] tabular-nums">
                  4.9
                </span>
                <div className="flex items-center gap-0.5 text-[#A8834B]">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star key={idx} className="w-4 h-4 fill-[#A8834B]" strokeWidth={1.5} />
                  ))}
                </div>
              </div>
              <p className="text-[12.5px] text-[#5C554E] mt-1">
                Praised for cleanliness, polite staff & pressure control
              </p>
            </div>

            <a
              href={BUSINESS.googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-5 py-2.5 rounded-full border border-[#1C1917] bg-white hover:bg-[#1C1917] hover:text-[#F8F5F0] text-[#1F1B18] text-[13px] font-medium transition-colors whitespace-nowrap active:scale-[0.98]"
            >
              Read More Reviews on Google
              <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
            </a>
          </div>
        </motion.div>
      </div>

      {/* Mobile Swipeable Review Strip (< md) */}
      <div className="md:hidden flex gap-4 overflow-x-auto snap-x snap-mandatory no-scrollbar px-5 pb-2">
        {GUEST_REVIEWS.map((review) => (
          <div key={review.id} className="snap-center">
            <ReviewCard review={review} />
          </div>
        ))}
      </div>

      {/* Desktop Smooth Infinite Horizontal Marquee (>= md, pauses on hover/focus) */}
      <div className="hidden md:block marquee-wrapper relative" aria-label="Guest reviews marquee">
        <div className="marquee-track gap-6 px-3">
          {[...GUEST_REVIEWS, ...GUEST_REVIEWS].map((review, index) => (
            <ReviewCard key={`${review.id}-${index}`} review={review} />
          ))}
        </div>
      </div>
    </section>
  );
}

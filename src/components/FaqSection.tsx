import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, MessageCircle } from 'lucide-react';
import { FAQ_ITEMS } from '../data/business';
import { buildWhatsAppBookingUrl } from '../utils/spaLogic';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  return (
    <section id="faq" className="py-20 md:py-28 bg-[#F8F5F0]">
      <div className="max-w-[1040px] mx-auto px-5 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Left Column Heading */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4"
          >
            <p className="text-[12px] font-medium tracking-[0.2em] uppercase text-[#A8834B] mb-3">
              Before You Visit
            </p>
            <h2
              className="font-serif font-normal text-[#1F1B18] leading-[1.1] text-balance"
              style={{ fontSize: 'clamp(2.15rem, 4vw, 3.2rem)' }}
            >
              Common{' '}
              <em className="italic font-normal text-[#8E6C39]">questions.</em>
            </h2>
            <p className="mt-4 text-[14.5px] text-[#5C554E] leading-relaxed">
              Everything you need to know about hygiene standards, late-evening safety, parking near
              Boring Road Crossing, and transparent pricing.
            </p>

            <a
              href={buildWhatsAppBookingUrl({
                notes: 'I have a quick question before booking.',
              })}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 text-[13.5px] font-medium text-[#1F1B18] border-b border-[#A8834B] pb-1 hover:text-[#8E6C39] transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-[#A8834B]" strokeWidth={1.5} />
              Ask our reception on WhatsApp
            </a>
          </motion.div>

          {/* Right Column Accordion */}
          <div className="lg:col-span-8 divide-y divide-[#E5DDD0] border-y border-[#E5DDD0]">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div key={item.id} className="py-1">
                  <h3>
                    <button
                      type="button"
                      onClick={() => setOpenId(isOpen ? null : item.id)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${item.id}`}
                      className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A8834B] rounded-sm"
                    >
                      <span className="font-serif text-[21px] sm:text-[23px] font-medium text-[#1F1B18] leading-snug">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-[#A8834B] shrink-0 transition-transform duration-300 ${
                          isOpen ? 'rotate-180' : 'rotate-0'
                        }`}
                        strokeWidth={1.5}
                      />
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`faq-panel-${item.id}`}
                        initial={{ opacity: 0, y: -6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="pb-5 pr-8"
                      >
                        <p className="text-[14.5px] text-[#5C554E] leading-[1.72]">{item.answer}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

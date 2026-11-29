import { motion } from 'framer-motion';
import { Award, Clock, Lock, ShieldCheck } from 'lucide-react';
import { TRUST_PILLARS } from '../data/business';

const ICON_MAP = {
  shield: ShieldCheck,
  award: Award,
  lock: Lock,
  clock: Clock,
};

export function TrustStrip() {
  return (
    <section
      id="trust-sanctuary"
      aria-label="Hygiene, safety, and late-night assurance"
      className="bg-[#EFE9DF] border-b border-[#E5DDD0]"
    >
      <div className="max-w-[1240px] mx-auto px-5 md:px-8 py-9 md:py-11">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
          {TRUST_PILLARS.map((pillar, index) => {
            const Icon = ICON_MAP[pillar.icon];
            return (
              <motion.div
                key={pillar.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.7,
                  delay: index * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="bg-white border border-[#E5DDD0] rounded-xl p-5 flex items-start gap-4"
              >
                <div className="w-10 h-10 rounded-full bg-[#F8F5F0] border border-[#E5DDD0] flex items-center justify-center text-[#5B6B5A] shrink-0">
                  <Icon className="w-[18px] h-[18px]" strokeWidth={1.5} />
                </div>
                <div className="min-w-0">
                  <h2 className="font-sans text-[14px] font-semibold text-[#1F1B18] leading-snug">
                    {pillar.title}
                  </h2>
                  <p className="mt-1 text-[13px] text-[#5C554E] leading-relaxed">
                    {pillar.detail}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

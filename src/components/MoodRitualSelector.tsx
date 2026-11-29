import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, MessageCircle, Sparkles } from 'lucide-react';
import type { Treatment } from '../data/treatments';
import {
  buildWhatsAppBookingUrl,
  formatInr,
  recommendRitual,
  type RitualGoal,
  type RitualPressure,
} from '../utils/spaLogic';
import { SanctuaryImage } from './SanctuaryImage';

interface MoodRitualSelectorProps {
  onSelectTreatment: (treatment: Treatment) => void;
}

const GOALS: Array<{ id: RitualGoal; label: string; hint: string }> = [
  { id: 'stress-relief', label: 'Stress Relief', hint: 'Quiet a busy week' },
  { id: 'back-neck', label: 'Back & Neck Tension', hint: 'Desk & travel stiffness' },
  { id: 'deep-sleep', label: 'Deep Sleep', hint: 'Evening calm & rest' },
  { id: 'quick-refresh', label: 'Quick Refresh', hint: '30–40 min recharge' },
];

const PRESSURES: Array<{ id: RitualPressure; label: string }> = [
  { id: 'gentle', label: 'Gentle' },
  { id: 'medium', label: 'Medium' },
  { id: 'firm', label: 'Firm' },
];

export function MoodRitualSelector({ onSelectTreatment }: MoodRitualSelectorProps) {
  const [goal, setGoal] = useState<RitualGoal>('stress-relief');
  const [pressure, setPressure] = useState<RitualPressure>('medium');

  const recommendation = useMemo(() => recommendRitual(goal, pressure), [goal, pressure]);
  const selectedGoalLabel = GOALS.find((g) => g.id === goal)?.label ?? 'Stress Relief';
  const selectedPressureLabel = PRESSURES.find((p) => p.id === pressure)?.label ?? 'Medium';

  const whatsappUrl = buildWhatsAppBookingUrl({
    serviceName: recommendation.treatment.name,
    duration: recommendation.treatment.duration,
    pressure: selectedPressureLabel,
    notes: `Goal: ${selectedGoalLabel}`,
  });

  return (
    <section
      aria-labelledby="ritual-finder-heading"
      className="py-12 md:py-16 bg-[#F8F5F0]"
    >
      <div className="max-w-[1240px] mx-auto px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-2xl bg-[#1C1917] text-[#F8F5F0] border border-[#2E2925] p-6 sm:p-8 lg:p-12"
        >
          {/* Ambient Silk Mesh Background */}
          <div className="ambient-silk-mesh absolute inset-0 opacity-55 pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Left: Interactive 2-Step Selector Controls */}
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <p className="text-[12px] font-medium tracking-[0.2em] uppercase text-[#D9BA89] mb-3">
                  Personalised Ritual Concierge
                </p>
                <h2
                  id="ritual-finder-heading"
                  className="font-serif font-normal text-[#F8F5F0] leading-[1.08] text-balance"
                  style={{ fontSize: 'clamp(2rem, 3.8vw, 3.1rem)' }}
                >
                  Find your ideal{' '}
                  <em className="italic font-normal text-[#E5C99B]">ritual.</em>
                </h2>
                <p className="mt-3 text-[14.5px] text-[#EFE9DF]/75 max-w-[500px] leading-relaxed">
                  Tell us how your body feels today and your preferred touch. We will match you with
                  the most suitable session from our 26-treatment menu.
                </p>
              </div>

              <div className="mt-8 space-y-7">
                {/* Step 1: Goal */}
                <div>
                  <p className="text-[12px] tracking-[0.14em] uppercase text-[#EFE9DF]/70 mb-3">
                    01. Current Goal
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {GOALS.map((item) => {
                      const active = goal === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setGoal(item.id)}
                          aria-pressed={active}
                          className={`text-left px-4 py-3.5 rounded-xl border transition-colors duration-200 active:scale-[0.98] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5C99B] ${
                            active
                              ? 'bg-[#A8834B]/20 border-[#D9BA89] text-[#F8F5F0]'
                              : 'bg-white/[0.03] border-white/12 text-[#EFE9DF]/80 hover:border-white/30 hover:text-white'
                          }`}
                        >
                          <span className="block text-[14px] font-medium">{item.label}</span>
                          <span className="block text-[12px] text-[#EFE9DF]/60 mt-0.5">
                            {item.hint}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Step 2: Pressure */}
                <div>
                  <p className="text-[12px] tracking-[0.14em] uppercase text-[#EFE9DF]/70 mb-3">
                    02. Preferred Pressure
                  </p>
                  <div className="inline-flex flex-wrap gap-2">
                    {PRESSURES.map((item) => {
                      const active = pressure === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setPressure(item.id)}
                          aria-pressed={active}
                          className={`min-h-[42px] px-5 py-2 rounded-full text-[13.5px] font-medium border transition-colors duration-200 whitespace-nowrap active:scale-[0.98] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5C99B] ${
                            active
                              ? 'bg-[#F8F5F0] text-[#1C1917] border-[#F8F5F0]'
                              : 'bg-transparent text-[#EFE9DF]/85 border-white/20 hover:border-[#D9BA89] hover:text-white'
                          }`}
                        >
                          {item.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Step 3 Live Recommendation Card */}
            <div className="lg:col-span-5 flex flex-col">
              <div className="h-full rounded-xl bg-[#25211E]/95 border border-white/12 p-5 sm:p-6 flex flex-col justify-between">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${goal}-${pressure}`}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    data-testid="ritual-recommendation"
                  >
                    <div className="flex items-center justify-between gap-2 text-[11.5px] tracking-[0.14em] uppercase text-[#E5C99B] mb-4">
                      <span className="inline-flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5" strokeWidth={1.5} />
                        03. Recommended Match
                      </span>
                      <span>{recommendation.matchTag}</span>
                    </div>

                    <div className="aspect-[16/10] rounded-lg overflow-hidden mb-5 border border-white/10">
                      <SanctuaryImage
                        mediaKey={recommendation.treatment.mediaKey}
                        alt={recommendation.treatment.name}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="font-serif text-[27px] font-normal text-[#F8F5F0] leading-tight">
                        {recommendation.treatment.name}
                      </h3>
                      <span className="font-sans text-[18px] font-semibold text-[#E5C99B] tabular-nums shrink-0">
                        {formatInr(recommendation.treatment.price)}
                      </span>
                    </div>

                    <p className="mt-1.5 text-[12.5px] text-[#EFE9DF]/65 tabular-nums">
                      {recommendation.treatment.duration} · {selectedPressureLabel} Pressure
                    </p>

                    <p className="mt-3.5 text-[14px] text-[#EFE9DF]/85 leading-relaxed">
                      {recommendation.reason}
                    </p>
                  </motion.div>
                </AnimatePresence>

                <div className="mt-6 pt-5 border-t border-white/10 flex flex-col sm:flex-row gap-2.5">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-2.5 rounded-full bg-[#A8834B] hover:bg-[#8E6C39] text-white text-[13.5px] font-medium transition-colors whitespace-nowrap active:scale-[0.98]"
                  >
                    <MessageCircle className="w-4 h-4" strokeWidth={1.6} />
                    Book on WhatsApp
                  </a>

                  <button
                    type="button"
                    onClick={() => onSelectTreatment(recommendation.treatment)}
                    className="inline-flex items-center justify-center gap-1.5 min-h-[46px] px-4 py-2.5 rounded-full border border-white/25 hover:border-[#E5C99B] text-[#F8F5F0] text-[13.5px] font-medium transition-colors whitespace-nowrap active:scale-[0.98] cursor-pointer"
                  >
                    View Ritual
                    <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

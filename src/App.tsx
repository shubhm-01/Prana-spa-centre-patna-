import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Lenis from 'lenis';
import type { Treatment } from './data/treatments';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { TrustStrip } from './components/TrustStrip';
import { TreatmentMenu } from './components/TreatmentMenu';
import { MoodRitualSelector } from './components/MoodRitualSelector';
import { StorySection } from './components/StorySection';
import { AmbienceGallery } from './components/AmbienceGallery';
import { ReviewsSection } from './components/ReviewsSection';
import { FaqSection } from './components/FaqSection';
import { LocationFooter } from './components/LocationFooter';
import { TreatmentDetailDrawer } from './components/TreatmentDetailDrawer';
import { QuickBookingDrawer } from './components/QuickBookingDrawer';

export default function App() {
  const [selectedTreatment, setSelectedTreatment] = useState<Treatment | null>(null);
  const [bookingDrawerOpen, setBookingDrawerOpen] = useState(false);
  const [bookingTreatment, setBookingTreatment] = useState<Treatment | null>(null);

  // Desktop-only Lenis smooth scroll (disabled on touch devices, screens < 768px, or reduced motion)
  useEffect(() => {
    const isDesktop = window.innerWidth >= 768;
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!isDesktop || isTouch || prefersReducedMotion) {
      return;
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  const handleOpenBooking = (treatment?: Treatment) => {
    setBookingTreatment(treatment ?? null);
    setBookingDrawerOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F8F5F0] text-[#1F1B18] flex flex-col">
        {/* 1. Sticky Frosted Header */}
        <Header onOpenBooking={() => handleOpenBooking()} />

        <main className="flex-1">
          {/* 2. Full-Bleed Serene Hero Section */}
          <HeroSection />

          {/* 3. Trust, Hygiene & Late-Night Safety Strip */}
          <TrustStrip />

          {/* 4. Interactive Treatment Menu & Quick Filter */}
          <TreatmentMenu onSelectTreatment={setSelectedTreatment} />

          {/* 5. Interactive "Find Your Ritual" 3-Step Mood Selector */}
          <MoodRitualSelector onSelectTreatment={setSelectedTreatment} />

          {/* 6. The Prana Experience (Our Story & 3-Step Journey) */}
          <StorySection onOpenBooking={() => handleOpenBooking()} />

          {/* 7. Curated Ambience Gallery (Desktop Bento + Mobile Swipe Carousel) */}
          <AmbienceGallery />

          {/* 8. Guest Reviews & Reputation Section */}
          <ReviewsSection />

          {/* 9. Practical FAQ Accordion */}
          <FaqSection />
        </main>

        {/* 10. Location, Embedded Google Map, Footer & Mobile Sticky Bar */}
        <LocationFooter onOpenBooking={() => handleOpenBooking()} />

        {/* Interactive Slide-Over Drawers */}
        <TreatmentDetailDrawer
          treatment={selectedTreatment}
          onClose={() => setSelectedTreatment(null)}
          onBookWithForm={(treatment) => handleOpenBooking(treatment)}
        />

        <QuickBookingDrawer
          open={bookingDrawerOpen}
          preselectedTreatment={bookingTreatment}
          onClose={() => setBookingDrawerOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}

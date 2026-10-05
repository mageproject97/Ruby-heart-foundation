import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Quote, ChevronLeft, ChevronRight, Heart } from 'lucide-react';

interface Testimonial {
  id: number;
  quote: string;
  name: string;
  role: string;
  location: string;
  storyTag: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    quote:
      "When the free medical outreach arrived in our community, my mother was in severe pain with untreated hypertension. The doctors from Ruby's Heart Foundation not only provided thorough diagnosis but gave us 6 months of medication and continuous check-ins. Today, she smiles again.",
    name: 'Blessing Nwankwo',
    role: 'Community Beneficiary',
    location: 'Obio-Akpor, Rivers State',
    storyTag: 'Healthcare Support Outreach',
  },
  {
    id: 2,
    quote:
      "I was at the point of dropping out of primary school because my grandmother couldn't afford notebooks and school shoes. Ruby's Heart Foundation stepped in with a complete education grant and mentor support. Now I am top of my class and dreaming of becoming a pediatrician.",
    name: 'Chidubem E.',
    role: 'Student & Youth Scholar',
    location: 'Port Harcourt, Rivers State',
    storyTag: 'Education & Empowerment',
  },
  {
    id: 3,
    quote:
      "Serving as a field volunteer with Ruby's Heart has shown me what authentic humanitarian compassion looks like in action. Every food parcel, every health check, every workshop is delivered with profound respect for the recipient's human dignity.",
    name: 'Dr. Tariere Alagoa',
    role: 'Volunteer Medical Lead',
    location: 'Niger Delta Outreach Team',
    storyTag: 'Volunteer Impact',
  },
];

export const TestimonialSlider: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 7000);
    return () => clearInterval(interval);
  }, [isPaused]);

  const current = testimonials[currentIndex];

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  return (
    <div
      className="relative max-w-4xl mx-auto px-4"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="relative bg-[#FFF9F2] rounded-3xl p-8 sm:p-12 border border-[#6B1425]/15 shadow-md">
        {/* Soft decorative quote watermark */}
        <Quote className="absolute top-6 right-8 w-16 h-16 text-[#6B1425]/10 pointer-events-none" />

        <div className="min-h-[220px] flex flex-col justify-between">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
              className="space-y-6"
            >
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#B5485D]">
                <Heart className="w-3.5 h-3.5 fill-current" />
                <span>{current.storyTag}</span>
              </div>

              <p className="font-serif text-xl sm:text-2xl md:text-2xl italic leading-relaxed text-[#3A2A2D]">
                &ldquo;{current.quote}&rdquo;
              </p>

              <div className="flex items-center justify-between pt-4 border-t border-[#6B1425]/10">
                <div>
                  <h4 className="font-serif text-lg font-bold text-[#6B1425]">
                    {current.name}
                  </h4>
                  <div className="text-xs sm:text-sm text-[#3A2A2D]/75">
                    {current.role} · <span className="text-[#B5485D]">{current.location}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={handlePrev}
                    className="p-2.5 rounded-full border border-[#6B1425]/20 text-[#6B1425] hover:bg-[#6B1425] hover:text-[#FFF9F2] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6B1425]"
                    aria-label="Previous testimonial"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={handleNext}
                    className="p-2.5 rounded-full border border-[#6B1425]/20 text-[#6B1425] hover:bg-[#6B1425] hover:text-[#FFF9F2] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6B1425]"
                    aria-label="Next testimonial"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Slide Indicators */}
        <div className="flex items-center justify-center gap-2 mt-6">
          {testimonials.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`h-2 rounded-full transition-all duration-300 ${
                idx === currentIndex
                  ? 'w-8 bg-[#6B1425]'
                  : 'w-2 bg-[#6B1425]/25 hover:bg-[#6B1425]/50'
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default TestimonialSlider;

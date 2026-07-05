"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ArrowLeft, ArrowRight } from "lucide-react";
import Reveal from "@/components/animations/reveal";

const reviews = [
  {
    name: "Rajesh Kumar",
    role: "Homeowner, Nungambakkam",
    rating: 5,
    content:
      "Aura Interiors turned our 3BHK flat in Nungambakkam into a peaceful sanctuary. Their veneer joinery details, transparent pricing, and professional team are unmatched in Chennai. The delivery was exactly on schedule.",
    initials: "RK",
  },
  {
    name: "Dr. Ananya Sen",
    role: "Founder, Zenith Wellness Clinic",
    rating: 5,
    content:
      "We hired Aura for our boutique wellness clinic in Adyar. The spatial layout concept design and lighting automation are mindblowing. The final finish matches the luxury standard we wanted to project.",
    initials: "AS",
  },
  {
    name: "Vikram Chandrasekhar",
    role: "Villa Owner, ECR Chennai",
    rating: 5,
    content:
      "Exceptional quality of finish. The 3D visualization renders matched the actual execution down to the marble veins. Sourcing Italian marble and scheduling work was handled seamlessly. Complete turnkey peace of mind.",
    initials: "VC",
  },
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = () => setCurrentIndex((prev) => (prev === reviews.length - 1 ? 0 : prev + 1));
  const handlePrev = () => setCurrentIndex((prev) => (prev === 0 ? reviews.length - 1 : prev - 1));

  return (
    <section className="w-full py-24 md:py-32 lg:py-40 bg-warm-white border-t border-stone/20 relative overflow-hidden">
      {/* Background blur */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-stone/20 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16 relative z-10">
        {/* Header */}
        <Reveal direction="up">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 border-b border-stone/25 pb-8 text-left">
            <div>
              <span className="section-label block mb-3">05 / Reviews</span>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-light text-matte-black font-playfair">
                Client Testimonials
              </h2>
            </div>
            <p className="max-w-md text-sm md:text-base text-warm-grey body-serif font-light">
              Read what our clients in Chennai say about our architectural designs, technical transparency, and finish execution.
            </p>
          </div>
        </Reveal>

        {/* Carousel */}
        <div className="max-w-3xl mx-auto flex flex-col items-center gap-10">
          <div className="relative w-full min-h-[320px] flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -25 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="w-full glass-panel p-8 md:p-12 border border-stone/30 shadow-elevated relative text-left flex flex-col gap-6"
              >
                {/* Quote mark */}
                <svg className="absolute top-8 right-8 w-14 h-14 text-champagne/10" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10H14.017zM0 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151C7.546 6.068 5.983 8.789 5.983 11H10v10H0z" />
                </svg>

                {/* Stars */}
                <div className="flex gap-1">
                  {[...Array(reviews[currentIndex].rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-champagne stroke-champagne" />
                  ))}
                </div>

                {/* Content */}
                <p className="text-sm md:text-base leading-relaxed text-matte-black font-light italic body-serif text-[1.05rem]">
                  &quot;{reviews[currentIndex].content}&quot;
                </p>

                {/* Profile */}
                <div className="flex items-center gap-4 border-t border-stone/25 pt-6 mt-2">
                  <div className="w-12 h-12 rounded-full bg-matte-black text-warm-white flex items-center justify-center text-[11px] font-semibold font-inter tracking-widest border border-champagne/30 shadow-md">
                    {reviews[currentIndex].initials}
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-matte-black font-inter">{reviews[currentIndex].name}</h4>
                    <p className="text-[10px] tracking-wider uppercase text-warm-grey font-medium font-inter">{reviews[currentIndex].role}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-6">
            <button
              onClick={handlePrev}
              className="p-4 border border-stone/30 hover:bg-matte-black hover:text-warm-white hover:border-matte-black transition-all duration-300 bg-warm-white cursor-pointer"
              data-cursor="expand"
              aria-label="Previous review"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>

            {/* Dots */}
            <div className="flex gap-2">
              {reviews.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentIndex(i)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    i === currentIndex ? "bg-champagne w-6" : "bg-stone/40"
                  }`}
                  aria-label={`Go to review ${i + 1}`}
                />
              ))}
            </div>

            <button
              onClick={handleNext}
              className="p-4 border border-stone/30 hover:bg-matte-black hover:text-warm-white hover:border-matte-black transition-all duration-300 bg-warm-white cursor-pointer"
              data-cursor="expand"
              aria-label="Next review"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <span className="text-[9px] uppercase tracking-[0.25em] text-warm-grey font-inter">
            ★ Verified 5.0 Star Rated on Google Business Profile
          </span>
        </div>
      </div>
    </section>
  );
}

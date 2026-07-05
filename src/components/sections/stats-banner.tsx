"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import Reveal from "@/components/animations/reveal";

const stats = [
  { value: 300, suffix: "+", label: "Projects Delivered", sublabel: "Across Chennai" },
  { value: 15, suffix: "+", label: "Years Experience", sublabel: "Since 2011" },
  { value: 150, suffix: "", label: "Point Quality Audit", sublabel: "Per Handover" },
  { value: 10, suffix: "yr", label: "Structural Warranty", sublabel: "On All Joinery" },
];

function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const duration = 2000;
          const startTime = Date.now();

          const animate = () => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / duration, 1);
            // Ease-out cubic
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.round(eased * value));

            if (progress < 1) {
              requestAnimationFrame(animate);
            }
          };

          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [value]);

  return (
    <span ref={ref} className="text-5xl md:text-6xl lg:text-7xl font-light text-champagne font-inter tabular-nums">
      {count}
      <span className="text-3xl md:text-4xl">{suffix}</span>
    </span>
  );
}

export default function StatsBanner() {
  return (
    <section className="w-full py-20 md:py-28 bg-matte-black text-warm-white relative overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute top-1/2 left-1/4 w-80 h-80 bg-champagne/5 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-60 h-60 bg-champagne/3 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat, index) => (
            <Reveal key={stat.label} direction="up" delay={index * 0.1}>
              <motion.div className="flex flex-col items-center text-center gap-3 relative group">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                <div className="w-8 h-[1px] bg-champagne/30 group-hover:w-16 transition-all duration-500" />
                <span className="text-xs uppercase tracking-[0.2em] font-semibold text-warm-white font-inter">{stat.label}</span>
                <span className="text-[10px] text-warm-grey font-light font-inter">{stat.sublabel}</span>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

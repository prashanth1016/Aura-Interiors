"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const steps = [
  { num: "01", title: "Discovery & Blueprinting", desc: "Understanding lifestyle goals, spatial habits, timeline limits, and custom finishes." },
  { num: "02", title: "On-Site Walkthrough", desc: "Reviewing spatial geometry, electrical layout parameters, and MEP orientations." },
  { num: "03", title: "Concept Boarding", desc: "Finalizing custom color maps, wood grain alignments, stone choices, and fabric palettes." },
  { num: "04", title: "8K Scene Previews", desc: "Rendering details in photorealistic scenes with complete texture fidelity before cutting materials." },
  { num: "05", title: "Material Selection", desc: "Collaborating at premium showrooms to select custom marble blocks and veneer grains." },
  { num: "06", title: "Precision Joinery", desc: "Executing custom woodwork, acoustic rafter integrations, and electrical profiles on-site." },
  { num: "07", title: "150-Point Audit", desc: "Performing inspections covering alignment tolerances, cabinet slides, and smooth drawer operations." },
  { num: "08", title: "Staged Handover", desc: "Fine detailing, structural cleanup, and professional staging before handing over keys." },
];

export default function ProcessTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const track = trackRef.current;
    const container = containerRef.current;
    if (!track || !container) return;

    const calculateTranslation = () => track.scrollWidth - window.innerWidth;

    const scrollTween = gsap.to(track, {
      x: () => -calculateTranslation(),
      ease: "none",
      scrollTrigger: {
        trigger: container,
        pin: true,
        scrub: 1.2,
        start: "top top",
        end: () => `+=${track.scrollWidth}`,
        invalidateOnRefresh: true,
      },
    });

    return () => {
      if (scrollTween.scrollTrigger) scrollTween.scrollTrigger.kill();
      scrollTween.kill();
    };
  }, { scope: containerRef });

  return (
    <div ref={containerRef} className="relative bg-matte-black text-warm-white ambient-mesh-dark">
      <div className="h-screen flex flex-col justify-between py-20 lg:py-24 overflow-hidden relative">
        {/* Header */}
        <div className="max-w-[1440px] mx-auto w-full px-6 md:px-12 lg:px-16 flex flex-col sm:flex-row justify-between items-start sm:items-end z-10 gap-4">
          <div>
            <span className="section-label block mb-3">04 / Process</span>
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-light text-warm-white tracking-tight leading-none font-playfair">
              Execution{" "}
              <span className="text-stroke-champagne font-extralight block tracking-[0.05em] mt-2 font-inter">
                PROCESS
              </span>
            </h2>
          </div>
          <span className="text-[11px] tracking-widest text-warm-grey body-serif uppercase">
            Scroll to explore timeline →
          </span>
        </div>

        {/* Horizontal Track */}
        <div ref={trackRef} className="flex items-center gap-8 md:gap-12 px-6 md:px-24 py-8 select-none relative z-10 w-max">
          {steps.map((step, idx) => (
            <div
              key={step.num}
              className="w-[280px] md:w-[360px] flex flex-col gap-6 p-8 border border-white/5 glass-panel-dark relative group hover:border-champagne/20 transition-colors duration-500"
            >
              {/* Connecting line */}
              {idx < steps.length - 1 && (
                <div className="absolute right-0 top-1/2 w-8 md:w-12 h-[1px] bg-champagne/15 translate-x-full hidden md:block" />
              )}

              <div className="flex justify-between items-start">
                <span className="text-4xl md:text-5xl font-light text-champagne/20 font-inter group-hover:text-champagne/40 transition-colors duration-500">
                  {step.num}
                </span>
                <span className="text-[8px] tracking-widest text-warm-grey/40 uppercase font-inter">Stage</span>
              </div>

              <div className="flex flex-col gap-3">
                <h3 className="text-lg font-light text-warm-white tracking-wide font-playfair group-hover:text-champagne transition-colors duration-500">
                  {step.title}
                </h3>
                <p className="text-[12px] text-warm-grey leading-relaxed font-light font-inter">{step.desc}</p>
              </div>

              {/* Bottom gold accent */}
              <div className="absolute bottom-0 left-0 w-0 h-[1px] bg-champagne group-hover:w-full transition-all duration-700" />
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="max-w-[1440px] mx-auto w-full px-6 md:px-12 lg:px-16 flex justify-between text-[10px] tracking-widest text-warm-grey/40 z-10 font-inter">
          <span>AURA QUALITY ASSURANCE</span>
          <span>ESTABLISHED IN CHENNAI</span>
        </div>
      </div>
    </div>
  );
}

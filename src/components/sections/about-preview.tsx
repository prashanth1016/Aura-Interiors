"use client";

import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/animations/reveal";

export default function AboutPreview() {
  return (
    <section className="w-full py-24 md:py-32 lg:py-40 bg-warm-white border-t border-stone/20 relative">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16">
        {/* Section Header */}
        <Reveal direction="up">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-20 border-b border-stone/25 pb-10">
            <div>
              <span className="section-label block mb-3">01 / About</span>
              <h2 className="text-5xl md:text-6xl lg:text-7xl font-light text-matte-black tracking-tight leading-[0.92] font-playfair">
                Space &{" "}
                <span className="text-stroke-champagne font-extralight block tracking-[0.05em] mt-2 font-inter">
                  PSYCHOLOGY
                </span>
              </h2>
            </div>
            <p className="max-w-md text-sm md:text-base text-warm-grey body-serif text-left lg:text-right leading-relaxed">
              We believe that every room should tell a story, reflecting the souls of those who inhabit it, styled with architectural integrity.
            </p>
          </div>
        </Reveal>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Image */}
          <Reveal direction="left" className="lg:col-span-5 relative">
            <div className="absolute inset-0 border border-champagne/30 translate-x-4 translate-y-4 -z-10" />
            <div className="w-full aspect-[4/5] bg-matte-black overflow-hidden relative border border-stone/30 shadow-elevated">
              <Image
                src="/images/about_founder.png"
                alt="Lead Architect - Aura Interior Designs"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover grayscale hover:grayscale-0 transition-all duration-[1.2s]"
              />
            </div>
            {/* Founder quote badge */}
            <div className="absolute -bottom-6 -right-4 md:-right-6 bg-matte-black text-warm-white p-6 shadow-elevated border border-white/10 max-w-[280px] text-left z-10">
              <span className="text-[9px] uppercase tracking-widest text-champagne font-bold block mb-2 font-inter">Founder</span>
              <p className="text-[12px] leading-relaxed text-stone/80 font-light italic body-serif">
                &quot;Simplicity is not the absence of clutter, but the presence of clarity. We build spaces that breathe.&quot;
              </p>
            </div>
          </Reveal>

          {/* Details */}
          <div className="lg:col-span-7 flex flex-col items-start text-left gap-8">
            <Reveal direction="up">
              <h3 className="text-3xl md:text-4xl font-light text-matte-black tracking-tight leading-snug font-playfair">
                Bespoke Spaces Crafted with Detail, Natural Materials, and Architectural Integrity
              </h3>
            </Reveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mt-2">
              <Reveal direction="up" delay={0.1}>
                <div className="flex flex-col gap-3 p-6 bg-ivory/50 border border-stone/25 relative">
                  <div className="absolute top-0 left-0 w-8 h-[1.5px] bg-champagne" />
                  <h4 className="text-xs uppercase tracking-wider font-semibold text-champagne font-inter">Our Vision</h4>
                  <p className="text-[12px] leading-relaxed text-warm-grey font-light font-inter">
                    To become the leading name in premium, sustainable, and bespoke interior architecture, bringing Chennai a design vocabulary of clean lines, rich textures, and timeless quality.
                  </p>
                </div>
              </Reveal>

              <Reveal direction="up" delay={0.2}>
                <div className="flex flex-col gap-3 p-6 bg-ivory/50 border border-stone/25 relative">
                  <div className="absolute top-0 left-0 w-8 h-[1.5px] bg-champagne" />
                  <h4 className="text-xs uppercase tracking-wider font-semibold text-champagne font-inter">Our Mission</h4>
                  <p className="text-[12px] leading-relaxed text-warm-grey font-light font-inter">
                    To deliver exceptional project journeys through technical transparency, detailed 3D pre-visualizations, and premium material sourcing, ensuring every space is finished to absolute perfection.
                  </p>
                </div>
              </Reveal>
            </div>

            <Reveal direction="up" delay={0.3}>
              <Link
                href="/about"
                className="text-[11px] uppercase tracking-[0.25em] font-semibold text-matte-black hover:text-champagne transition-colors border-b border-champagne/50 pb-1 font-inter mt-4 inline-flex items-center gap-2"
                data-cursor="expand"
              >
                Discover Our Story
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3" />
                </svg>
              </Link>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

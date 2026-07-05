"use client";

import Link from "next/link";
import Image from "next/image";
import Magnetic from "@/components/animations/magnetic";
import Reveal from "@/components/animations/reveal";

export default function CTABanner() {
  return (
    <section className="w-full relative overflow-hidden">
      {/* Full-width background image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero_living_room.png"
          alt="Luxury Interior Design"
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-matte-black/80 z-10" />
        <div className="absolute inset-0 bg-gradient-to-r from-matte-black/90 via-matte-black/70 to-matte-black/90 z-20" />
      </div>

      <div className="relative z-30 max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16 py-24 md:py-32 lg:py-40">
        <div className="max-w-3xl mx-auto text-center flex flex-col items-center gap-8">
          <Reveal direction="up">
            <span className="section-label">Ready to Transform Your Space?</span>
          </Reveal>

          <Reveal direction="up" delay={0.1}>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-light text-warm-white leading-[0.95] tracking-tight font-playfair">
              Your Dream Interior Is One{" "}
              <span className="italic text-champagne">Consultation</span>{" "}
              Away
            </h2>
          </Reveal>

          <Reveal direction="up" delay={0.2}>
            <p className="text-sm md:text-base text-stone/70 body-serif leading-relaxed max-w-lg text-[1.05rem]">
              Book a complimentary spatial design consultation. Our architects will examine your layouts, map color directions, and compile a detailed blueprint.
            </p>
          </Reveal>

          <Reveal direction="up" delay={0.3}>
            <Magnetic strength={0.15}>
              <Link
                href="/contact"
                className="btn-shimmer px-12 py-6 text-[11px] uppercase tracking-[0.3em] font-semibold text-matte-black bg-champagne hover:bg-champagne-light transition-all duration-500 shadow-luxury font-inter"
                data-cursor="expand"
              >
                Book Free Consultation
              </Link>
            </Magnetic>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

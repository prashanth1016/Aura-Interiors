"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import Reveal from "@/components/animations/reveal";
import { services } from "@/lib/data/services";

export default function ServicesPreview() {
  // Show first 6 services in an editorial alternating layout
  const featured = services.slice(0, 6);

  return (
    <section className="w-full py-24 md:py-32 lg:py-40 bg-warm-white border-t border-stone/20 relative">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16">
        {/* Section Header */}
        <Reveal direction="up">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-20 border-b border-stone/25 pb-10 text-left">
            <div>
              <span className="section-label block mb-3">02 / Services</span>
              <h2 className="text-5xl md:text-6xl lg:text-7xl font-light text-matte-black tracking-tight leading-[0.92] font-playfair">
                Architectural{" "}
                <span className="text-stroke-champagne font-extralight block tracking-[0.05em] mt-2 font-inter">
                  SERVICES
                </span>
              </h2>
            </div>
            <p className="max-w-md text-sm md:text-base text-warm-grey body-serif leading-relaxed">
              We deliver masterfully engineered interior solutions, bridging contemporary layouts with high-quality material details.
            </p>
          </div>
        </Reveal>

        {/* Services Grid - Editorial Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {featured.map((service, index) => (
            <Reveal key={service.id} direction="up" delay={index * 0.08}>
              <motion.div
                className="spotlight-card group relative aspect-[3/4] overflow-hidden border border-stone/25 shadow-card flex flex-col justify-end p-6 cursor-pointer"
                whileHover={{ y: -6 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                data-cursor="expand"
                onMouseMove={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  e.currentTarget.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
                  e.currentTarget.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
                }}
              >
                {/* Background Image */}
                <div className="absolute inset-0 bg-matte-black z-0">
                  <Image
                    src={service.image}
                    alt={service.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover opacity-50 group-hover:opacity-70 group-hover:scale-105 transition-all duration-[1s]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-matte-black via-matte-black/40 to-transparent z-10" />
                </div>

                {/* Gold Border on Hover */}
                <div className="absolute inset-0 border border-transparent group-hover:border-champagne/30 transition-colors duration-500 z-20 pointer-events-none" />

                {/* Content */}
                <div className="relative z-20 text-left flex flex-col gap-2">
                  <span className="text-[11px] text-champagne font-semibold tracking-wider font-inter">{service.id}</span>
                  <h3 className="text-xl font-light text-warm-white group-hover:text-stone transition-colors duration-300 font-playfair">
                    {service.name}
                  </h3>
                  <div className="h-0 opacity-0 group-hover:h-auto group-hover:opacity-100 transition-all duration-500 overflow-hidden">
                    <p className="text-[12px] leading-relaxed text-stone/70 font-light mt-1 border-t border-white/15 pt-3 font-inter">
                      {service.description}
                    </p>
                  </div>
                </div>

                {/* Bottom gold line */}
                <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-champagne group-hover:w-full transition-all duration-700 z-20" />
              </motion.div>
            </Reveal>
          ))}
        </div>

        {/* View All CTA */}
        <Reveal direction="up" delay={0.4}>
          <div className="mt-16 text-center">
            <Link
              href="/services"
              className="text-[11px] uppercase tracking-[0.25em] font-semibold text-matte-black hover:text-champagne transition-colors border-b border-champagne/50 pb-1 font-inter inline-flex items-center gap-2"
              data-cursor="expand"
            >
              View All 10 Services
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3" />
              </svg>
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { MapPin, ArrowRight } from "lucide-react";
import Reveal from "@/components/animations/reveal";
import { projects } from "@/lib/data/projects";

export default function PortfolioPreview() {
  const featured = projects.slice(0, 3);

  return (
    <section className="w-full py-24 md:py-32 lg:py-40 bg-warm-white border-t border-stone/20 relative">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16">
        {/* Section Header */}
        <Reveal direction="up">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-20 border-b border-stone/25 pb-10 text-left">
            <div>
              <span className="section-label block mb-3">03 / Portfolio</span>
              <h2 className="text-5xl md:text-6xl lg:text-7xl font-light text-matte-black tracking-tight leading-[0.92] font-playfair">
                Curated{" "}
                <span className="text-stroke-champagne font-extralight block tracking-[0.05em] mt-2 font-inter">
                  PORTFOLIO
                </span>
              </h2>
            </div>
            <p className="max-w-md text-sm md:text-base text-warm-grey body-serif leading-relaxed">
              Explore our curated residential and commercial projects. Each space is a testament to our commitment to architectural excellence.
            </p>
          </div>
        </Reveal>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featured.map((project, index) => (
            <Reveal key={project.id} direction="up" delay={index * 0.1}>
              <Link href={`/portfolio/${project.slug}`}>
                <motion.div
                  className="group relative overflow-hidden border border-stone/25 shadow-card cursor-pointer aspect-[3/4]"
                  whileHover={{ scale: 0.98 }}
                  transition={{ duration: 0.5 }}
                  data-cursor="reveal"
                >
                  {/* Image */}
                  <div className="absolute inset-0 bg-matte-black z-0">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover opacity-75 group-hover:opacity-50 group-hover:scale-105 transition-all duration-[1.2s]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-matte-black/90 via-matte-black/30 to-transparent z-10" />
                  </div>

                  {/* Gold Border Hover */}
                  <div className="absolute inset-0 border border-transparent group-hover:border-champagne/30 transition-colors duration-500 pointer-events-none z-20" />

                  {/* Content */}
                  <div className="absolute bottom-0 left-0 right-0 z-20 p-8 text-left flex flex-col items-start gap-3">
                    <div className="flex items-center gap-2 text-[9px] text-champagne font-bold uppercase tracking-[0.2em] font-inter bg-warm-white/10 border border-champagne/20 px-3 py-1 backdrop-blur-sm">
                      <MapPin className="w-3 h-3" />
                      {project.location}
                    </div>
                    <h3 className="text-2xl md:text-3xl font-light text-warm-white group-hover:text-stone transition-colors duration-300 font-playfair">
                      {project.title}
                    </h3>
                    <div className="flex gap-4 text-[10px] tracking-[0.2em] text-warm-white/50 uppercase font-light font-inter">
                      <span>{project.style}</span>
                      <span>•</span>
                      <span>{project.area}</span>
                    </div>
                    <div className="opacity-0 group-hover:opacity-100 flex items-center gap-2 text-[10px] text-champagne uppercase tracking-[0.25em] transition-opacity duration-300 font-semibold mt-1 font-inter">
                      View Project <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                  </div>
                </motion.div>
              </Link>
            </Reveal>
          ))}
        </div>

        {/* View All */}
        <Reveal direction="up" delay={0.3}>
          <div className="mt-16 text-center">
            <Link
              href="/portfolio"
              className="btn-shimmer inline-block px-10 py-5 text-[10px] uppercase tracking-[0.3em] font-semibold text-warm-white bg-matte-black hover:bg-charcoal transition-all duration-500 shadow-luxury font-inter"
              data-cursor="expand"
            >
              View All Projects
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

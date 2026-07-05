"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, ArrowRight } from "lucide-react";
import Reveal from "@/components/animations/reveal";
import { projects } from "@/lib/data/projects";

const categories = [
  { id: "all", name: "All Projects" },
  { id: "residential", name: "Residential" },
  { id: "commercial", name: "Commercial" },
  { id: "kitchen", name: "Kitchen" },
];

export default function PortfolioGrid() {
  const [activeCategory, setActiveCategory] = useState("all");

  const filtered = activeCategory === "all"
    ? projects
    : projects.filter((p) => p.category === activeCategory);

  return (
    <section className="w-full py-16 md:py-24 bg-warm-white">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16">
        {/* Header */}
        <Reveal direction="up">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-16 border-b border-stone/25 pb-10 text-left">
            <div>
              <span className="section-label block mb-3">Architectural Exhibit</span>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-light text-matte-black tracking-tight leading-[0.92] font-playfair">
                Our{" "}
                <span className="text-stroke-champagne font-extralight block tracking-[0.05em] mt-2 font-inter">
                  PORTFOLIO
                </span>
              </h1>
            </div>
            {/* Filters */}
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-5 py-2 text-[10px] uppercase tracking-[0.2em] font-semibold transition-all duration-300 border font-inter ${
                    activeCategory === cat.id
                      ? "bg-matte-black text-warm-white border-matte-black"
                      : "bg-transparent border-stone/30 text-matte-black/70 hover:border-matte-black"
                  }`}
                  data-cursor="expand"
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
              >
                <Link href={`/portfolio/${project.slug}`}>
                  <div
                    className="group relative overflow-hidden border border-stone/25 shadow-card cursor-pointer aspect-[16/10]"
                    data-cursor="reveal"
                  >
                    <div className="absolute inset-0 bg-matte-black z-0">
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover opacity-75 group-hover:opacity-50 group-hover:scale-105 transition-all duration-[1.2s]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-matte-black/90 via-matte-black/30 to-transparent z-10" />
                    </div>

                    <div className="absolute inset-0 border border-transparent group-hover:border-champagne/30 transition-colors duration-500 pointer-events-none z-20" />

                    <div className="absolute bottom-0 left-0 right-0 z-20 p-8 text-left flex flex-col gap-3">
                      <div className="flex items-center gap-2 text-[9px] text-champagne font-bold uppercase tracking-[0.2em] font-inter">
                        <MapPin className="w-3 h-3" />
                        {project.location}
                      </div>
                      <h3 className="text-2xl md:text-3xl font-light text-warm-white group-hover:text-stone transition-colors font-playfair">
                        {project.title}
                      </h3>
                      <div className="flex gap-4 text-[10px] tracking-[0.2em] text-warm-white/50 uppercase font-light font-inter">
                        <span>{project.style}</span>
                        <span>•</span>
                        <span>{project.area}</span>
                        <span>•</span>
                        <span>{project.year}</span>
                      </div>
                      <div className="opacity-0 group-hover:opacity-100 flex items-center gap-2 text-[10px] text-champagne uppercase tracking-[0.25em] transition-opacity duration-300 font-semibold font-inter">
                        View Project <ArrowRight className="w-3.5 h-3.5" />
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

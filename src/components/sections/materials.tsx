"use client";

import { motion, useMotionValue, useTransform } from "framer-motion";
import React, { useRef } from "react";
import Image from "next/image";
import Reveal from "@/components/animations/reveal";

interface Material {
  name: string;
  type: string;
  origin: string;
  finishes: string[];
  usage: string;
  image: string;
}

const materialsList: Material[] = [
  {
    name: "Calacatta Gold Marble",
    type: "Natural Italian Marble",
    origin: "Carrara, Italy",
    finishes: ["Mirror Polished", "Honed Matte", "Satin Leathered"],
    usage: "Luxury living room floors, television backdrops, double-height feature walls.",
    image: "/images/material_marble.png",
  },
  {
    name: "Natural White Oak",
    type: "Solid Wood & Veneer",
    origin: "Black Forest, Germany",
    finishes: ["Brushed Oil", "Matte Polyurethane", "Fumed Dark"],
    usage: "Acoustic wall paneling, ceiling rafters, premium modular wardrobe cabinetry.",
    image: "/images/material_wood.png",
  },
  {
    name: "Amber Grey Quartz",
    type: "Engineered Quartz Stone",
    origin: "Rajasthan, India",
    finishes: ["Polished Glow", "Suede Texture"],
    usage: "Heavy-duty modular kitchen island countertops, dining tables, vanity basins.",
    image: "/images/material_quartz.png",
  },
  {
    name: "Metallic Thread Wallpaper",
    type: "Luxury Textured Wallpaper",
    origin: "Kyoto, Japan",
    finishes: ["Raw Silk Matte", "Embossed Threading"],
    usage: "Master bedroom bedback walls, dining room recesses, luxury partitions.",
    image: "/images/material_wallpaper.png",
  },
];

export default function Materials() {
  return (
    <section className="w-full py-24 md:py-32 bg-warm-white border-t border-stone/20 relative">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16">
        {/* Header */}
        <Reveal direction="up">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 border-b border-stone/25 pb-8 text-left">
            <div>
              <span className="section-label block mb-2">05 / Material Matters</span>
              <h2 className="text-4xl md:text-5xl font-light text-matte-black font-playfair">Premium Sourced Materials</h2>
            </div>
            <p className="max-w-md text-sm md:text-base text-warm-grey body-serif font-light">
              We touch, analyze, and select only the highest grade of materials, creating environments that are tactilely satisfying and chemically safe.
            </p>
          </div>
        </Reveal>

        {/* Materials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {materialsList.map((mat) => (
            <TiltCard key={mat.name} material={mat} />
          ))}
        </div>
      </div>
    </section>
  );
}

function TiltCard({ material }: { material: Material }) {
  const cardRef = useRef<HTMLDivElement>(null);
  
  // Motion values to track mouse position relative to card boundaries
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  
  // Map mouse position to degree values (-10 to 10 deg for clean premium look)
  const rotateX = useTransform(y, [-0.5, 0.5], [10, -10]);
  const rotateY = useTransform(x, [-0.5, 0.5], [-10, 10]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    
    const rect = el.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    
    // Relative position normalized from -0.5 to 0.5
    const relativeX = (e.clientX - rect.left) / width - 0.5;
    const relativeY = (e.clientY - rect.top) / height - 0.5;
    
    x.set(relativeX);
    y.set(relativeY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="w-full aspect-[3/4]"
      style={{ perspective: "1000px" }}
    >
      <motion.div
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="relative w-full h-full border border-stone/30 bg-matte-black overflow-hidden flex flex-col justify-end p-6 group transition-shadow duration-500 hover:shadow-luxury-hover"
      >
        {/* Sample Texture Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src={material.image}
            alt={material.name}
            fill
            sizes="(max-width: 768px) 100vw, 25vw"
            className="object-cover opacity-60 group-hover:scale-110 transition-transform duration-700 pointer-events-none"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-matte-black via-matte-black/40 to-transparent" />
        </div>

        {/* Content Overlay */}
        <div
          className="relative z-10 text-left flex flex-col gap-2 transition-transform duration-300"
          style={{ transform: "translateZ(30px)" }}
        >
          <span className="text-[10px] tracking-widest text-champagne font-semibold uppercase font-inter block">
            {material.type}
          </span>
          <h3 className="text-xl font-light text-warm-white group-hover:text-stone transition-colors font-playfair">
            {material.name}
          </h3>

          {/* Expanded Detail Panel on Hover */}
          <div className="h-0 opacity-0 group-hover:h-auto group-hover:opacity-100 transition-all duration-500 overflow-hidden mt-2 pt-2 border-t border-white/10">
            <div className="flex flex-col gap-2 text-[11px] text-warm-grey font-light font-inter">
              <div>
                <span className="text-warm-white font-medium block">Origin:</span>
                <span>{material.origin}</span>
              </div>
              <div>
                <span className="text-warm-white font-medium block">Finishes Sourced:</span>
                <span className="italic">{material.finishes.join(", ")}</span>
              </div>
              <div>
                <span className="text-warm-white font-medium block">Recommendation:</span>
                <span>{material.usage}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Gold Accent corner tabs */}
        <div className="absolute top-0 right-0 w-8 h-[1px] bg-champagne/40 pointer-events-none" />
        <div className="absolute top-0 right-0 w-[1px] h-8 bg-champagne/40 pointer-events-none" />
      </motion.div>
    </div>
  );
}

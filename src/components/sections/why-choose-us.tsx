"use client";

import React from "react";
import Image from "next/image";
import { Award, Compass, ShieldCheck, Clock, Layers, PiggyBank } from "lucide-react";
import Reveal from "@/components/animations/reveal";

const gridItems = [
  {
    title: "Premium Sourced Materials",
    desc: "We exclusively import and source luxury materials (Italian Calacatta marble, fumed oak veneers, engineered quartz, raw silk Japanese wallpapers) ensuring a sensory and lasting experience.",
    icon: Layers,
    bgImage: "/images/material_marble.png",
    size: "md:col-span-8 md:row-span-2",
    textColor: "text-warm-white",
    overlay: true,
  },
  {
    title: "Experienced Team",
    desc: "Led by award-winning interior architects and styling experts with over 15 years of industry excellence.",
    icon: Award,
    size: "md:col-span-4",
    textColor: "text-matte-black",
  },
  {
    title: "10-Year Warranty",
    desc: "Our structural joinery and modular cabinetry come backed by an extensive comprehensive warranty.",
    icon: ShieldCheck,
    size: "md:col-span-4",
    textColor: "text-matte-black",
  },
  {
    title: "3D Visualization",
    desc: "Walk through your spaces before execution. We offer 8K photorealistic 3D scene renders and walkthroughs with material textures fully matched.",
    icon: Compass,
    bgImage: "/images/material_wood.png",
    size: "md:col-span-6",
    textColor: "text-warm-white",
    overlay: true,
  },
  {
    title: "Transparent Pricing",
    desc: "Detailed modular BOQs with zero hidden costs. Pay exactly for what is designed and approved.",
    icon: PiggyBank,
    size: "md:col-span-6",
    textColor: "text-matte-black",
  },
  {
    title: "Timely Delivery Guarantee",
    desc: "We adhere strictly to our projected milestone schedule. Any delay is backed by structural penalty credits, assuring handover on or before date.",
    icon: Clock,
    size: "md:col-span-12",
    textColor: "text-matte-black",
    horizontal: true,
  },
];

export default function WhyChooseUs() {
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty("--mouse-x", `${x}px`);
    e.currentTarget.style.setProperty("--mouse-y", `${y}px`);
  };

  return (
    <section className="w-full py-24 md:py-32 bg-warm-white border-t border-stone/20 relative">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16">
        {/* Header */}
        <Reveal direction="up">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-20 border-b border-stone/25 pb-10 text-left">
            <div>
              <span className="section-label block mb-3">04 / Performance Quality</span>
              <h2 className="text-5xl md:text-6xl font-light text-matte-black tracking-tight leading-[0.95] font-playfair">
                Core{" "}
                <span className="text-stroke-champagne font-extralight block tracking-[0.05em] mt-2 font-inter">
                  DIFFERENCES
                </span>
              </h2>
            </div>
            <p className="max-w-md text-sm md:text-base text-warm-grey body-serif leading-relaxed">
              We operate at the highest level of craftsmanship, mapping luxury designs directly to engineering guarantees.
            </p>
          </div>
        </Reveal>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 auto-rows-[160px]">
          {gridItems.map((item, index) => {
            const IconComp = item.icon;
            return (
              <Reveal
                key={item.title}
                direction="up"
                delay={index * 0.05}
                className={`${item.size}`}
              >
                <div
                  onMouseMove={handleMouseMove}
                  className={`spotlight-card group relative w-full h-full overflow-hidden flex flex-col justify-between p-8 border border-stone/25 shadow-card transition-all duration-500 hover:shadow-luxury-hover ${
                    item.bgImage ? "bg-matte-black" : "glass-panel"
                  } ${item.horizontal ? "md:flex-row md:items-center md:gap-8" : ""}`}
                >
                  {/* Optional Background Image */}
                  {item.bgImage && (
                    <div className="absolute inset-0 z-0">
                      <Image
                        src={item.bgImage}
                        alt={item.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover opacity-30 group-hover:scale-105 transition-transform duration-700 pointer-events-none"
                      />
                      <div className="absolute inset-0 bg-gradient-to-br from-matte-black via-matte-black/80 to-transparent" />
                    </div>
                  )}

                  {/* Icon & Details */}
                  <div className="relative z-10 flex flex-col items-start gap-4 text-left">
                    <div className="p-3 bg-stone/5 border border-champagne/20 text-champagne">
                      <IconComp className="w-5 h-5" />
                    </div>
                    <div className="flex flex-col gap-2">
                      <h3 className={`text-lg font-light font-playfair ${item.textColor}`}>
                        {item.title}
                      </h3>
                      {!item.horizontal && (
                        <p className={`text-xs leading-relaxed font-light font-inter ${
                          item.bgImage ? "text-warm-white/70" : "text-warm-grey"
                        }`}>
                          {item.desc}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Horizontal layout description for wide screen */}
                  {item.horizontal && (
                    <p className="hidden md:block relative z-10 text-xs leading-relaxed font-light text-warm-grey max-w-2xl text-left font-inter">
                      {item.desc}
                    </p>
                  )}

                  {/* Glowing border line details */}
                  <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-champagne group-hover:w-full transition-all duration-500 z-15" />
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

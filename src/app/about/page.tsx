import type { Metadata } from "next";
import Image from "next/image";
import Reveal from "@/components/animations/reveal";
import { Award, Compass, ShieldCheck, Heart } from "lucide-react";
import WhyChooseUs from "@/components/sections/why-choose-us";
import Materials from "@/components/sections/materials";

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "Learn about Aura Interior Designs, Chennai's premier luxury interior architecture firm. Discover our vision, values, founder story, and craftsmanship journey.",
};

const timeline = [
  {
    year: "2011",
    title: "The Inception",
    desc: "Aura founded as a boutique interior consultancy in Chennai with a focus on handcrafted furniture.",
  },
  {
    year: "2016",
    title: "Commercial Expansion",
    desc: "Expanded operations into prime boutique office, retail, and corporate wellness interiors.",
  },
  {
    year: "2021",
    title: "Luxury Focus",
    desc: "Established the full-service high-end interior architecture division for luxury villas and custom residences.",
  },
  {
    year: "2026",
    title: "Timeless Quality",
    desc: "Recognized as Chennai's premier destination for sustainable and architectural interior design.",
  },
];

const values = [
  {
    icon: Compass,
    title: "Architectural Integrity",
    desc: "Every line must serve a purpose. We adhere strictly to spatial geometry, acoustics, and mechanical perfection.",
  },
  {
    icon: Award,
    title: "Uncompromising Quality",
    desc: "From Calacatta marble slabs to fumed oak joinery, we verify every single raw material prior to final execution.",
  },
  {
    icon: ShieldCheck,
    title: "Complete Transparency",
    desc: "Itemized BOQs, transparent scheduling, and a 10-year warranty back our structural execution with penalty guarantees.",
  },
  {
    icon: Heart,
    title: "Design Psychology",
    desc: "We style layouts based on human behavioral patterns, creating sanctuaries that foster peace and recovery.",
  },
];

export default function AboutPage() {
  return (
    <div className="pt-24 bg-warm-white min-h-screen">

      {/* Editorial Header */}
      <section className="py-16 md:py-24">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16">
          <Reveal direction="up">
            <div className="max-w-4xl text-left">
              <span className="section-label block mb-4">01 / Concept Study</span>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-light text-matte-black tracking-tight leading-[0.92] font-playfair mb-8">
                Design &{" "}
                <span className="text-stroke-champagne font-extralight block tracking-[0.05em] mt-2 font-inter">
                  PHILOSOPHY
                </span>
              </h1>
              <p className="text-base md:text-lg text-warm-grey font-light leading-relaxed max-w-2xl body-serif text-[1.15rem]">
                Aura Interiors is an award-winning design studio based in Chennai. We believe that simplicity is the ultimate sophistication. Our design syntax uses natural raw textures, fumed metals, and elegant proportions to draft spaces that resonate with harmony.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Founder Story Panel */}
      <section className="py-16 md:py-24 border-t border-stone/20">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Image Box */}
            <div className="lg:col-span-5 relative">
              <Reveal direction="left">
                <div className="absolute inset-0 border border-champagne/40 translate-x-4 translate-y-4 -z-10" />
                <div className="w-full aspect-[4/5] bg-matte-black overflow-hidden relative border border-stone/40 shadow-elevated">
                  <Image
                    src="/images/about_founder.png"
                    alt="Lead Architect & Founder - Aura Interiors"
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover grayscale hover:grayscale-0 transition-all duration-[1s]"
                  />
                </div>
              </Reveal>
              <div className="absolute -bottom-6 -right-6 bg-matte-black text-warm-white p-6 shadow-elevated border border-white/10 max-w-[260px] text-left z-10">
                <span className="text-[9px] uppercase tracking-widest text-champagne font-bold block mb-1 font-inter">FOUNDER NOTE</span>
                <p className="text-[11px] leading-relaxed text-stone/80 font-light italic body-serif">
                  &quot;Luxury is not about opulence. It is about spatial clarity, raw textures, and detailed execution.&quot;
                </p>
              </div>
            </div>

            {/* Essay details */}
            <div className="lg:col-span-7 flex flex-col items-start text-left gap-6 lg:pl-8">
              <Reveal direction="up">
                <h3 className="text-3xl md:text-4xl font-light text-matte-black font-playfair tracking-tight leading-snug">
                  Bespoke Spaces Crafted with Detail, Natural Materials, and Architectural Integrity
                </h3>
              </Reveal>

              <Reveal direction="up" delay={0.05}>
                <p className="text-sm leading-relaxed text-warm-grey font-light font-inter">
                  Comprising award-winning architects, design psychologists, material consultants, and highly skilled craftsmen in Pallikaranai, Chennai, our collective team ensures every technical blueprint is masterfully executed. We handle everything from load-bearing modifications to lighting automation blueprint integrations.
                </p>
              </Reveal>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-4 w-full">
                <div className="p-6 bg-stone/5 border border-stone/25 relative">
                  <div className="absolute top-0 left-0 w-6 h-[1.5px] bg-champagne" />
                  <h4 className="text-xs uppercase tracking-wider font-semibold text-champagne font-inter mb-2">Our Vision</h4>
                  <p className="text-[11px] leading-relaxed text-warm-grey font-light font-inter">
                    To become the leading name in premium, sustainable, and bespoke interior architecture, bringing Chennai a design vocabulary of clean lines, rich textures, and timeless quality.
                  </p>
                </div>
                <div className="p-6 bg-stone/5 border border-stone/25 relative">
                  <div className="absolute top-0 left-0 w-6 h-[1.5px] bg-champagne" />
                  <h4 className="text-xs uppercase tracking-wider font-semibold text-champagne font-inter mb-2">Our Mission</h4>
                  <p className="text-[11px] leading-relaxed text-warm-grey font-light font-inter">
                    To deliver exceptional project journeys through technical transparency, detailed 3D pre-visualizations, and premium material sourcing, ensuring every space is finished to absolute perfection.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values / Philosophy */}
      <section className="py-16 md:py-24 bg-stone/5 border-t border-stone/25">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16">
          <Reveal direction="up">
            <div className="text-left mb-16">
              <span className="section-label block mb-3">02 / The Integrity</span>
              <h2 className="text-4xl md:text-5xl font-light text-matte-black font-playfair">Company Philosophy</h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((val, idx) => {
              const IconComp = val.icon;
              return (
                <Reveal key={val.title} direction="up" delay={idx * 0.08}>
                  <div className="flex flex-col items-start text-left gap-4 p-6 bg-warm-white border border-stone/25 shadow-card hover:shadow-luxury-hover transition-all duration-500 group relative">
                    <div className="p-3 bg-stone/5 border border-stone/25 text-champagne group-hover:bg-champagne group-hover:text-warm-white transition-colors duration-300">
                      <IconComp className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg font-light text-matte-black font-playfair group-hover:text-champagne transition-colors duration-300">{val.title}</h3>
                    <p className="text-[12px] leading-relaxed text-warm-grey font-light font-inter">{val.desc}</p>
                    <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-champagne group-hover:w-full transition-all duration-750" />
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Growth Timeline */}
      <section className="py-24 md:py-32 border-t border-stone/20">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16 text-left">
          <Reveal direction="up">
            <div className="mb-16">
              <span className="section-label block mb-3">03 / The Timeline</span>
              <h2 className="text-4xl md:text-5xl font-light text-matte-black font-playfair">Growth & Milestones</h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {timeline.map((item, index) => (
              <Reveal key={item.year} direction="up" delay={index * 0.1}>
                <div className="flex flex-col gap-3 border-t border-stone/25 pt-6 relative group">
                  {/* Node dot */}
                  <div className="absolute left-0 -top-[5.5px] w-2.5 h-2.5 rounded-full bg-champagne group-hover:scale-125 transition-transform duration-300" />
                  <span className="text-2xl font-light text-champagne font-inter">{item.year}</span>
                  <h4 className="text-sm font-semibold tracking-wide text-matte-black font-inter">{item.title}</h4>
                  <p className="text-xs leading-relaxed text-warm-grey font-light font-inter">{item.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <WhyChooseUs />
      <Materials />
    </div>
  );
}

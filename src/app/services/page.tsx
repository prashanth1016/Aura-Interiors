import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Home,
  Building,
  ChefHat,
  Bed,
  Tv,
  Briefcase,
  Layers,
  Shirt,
  Compass,
  Key,
  ArrowRight,
} from "lucide-react";
import Reveal from "@/components/animations/reveal";
import { services } from "@/lib/data/services";
import Magnetic from "@/components/animations/magnetic";

export const metadata: Metadata = {
  title: "Architectural Services",
  description:
    "Discover Aura Interior Designs' premium residential and commercial interior design services in Chennai. From luxury villas to modular kitchens and turnkey handovers.",
};

const serviceIcons: Record<string, any> = {
  "01": Home,
  "02": Building,
  "03": ChefHat,
  "04": Bed,
  "05": Tv,
  "06": Briefcase,
  "07": Layers,
  "08": Shirt,
  "09": Compass,
  "10": Key,
};

export default function ServicesPage() {
  return (
    <div className="pt-24 bg-warm-white min-h-screen">
      {/* Editorial Header */}
      <section className="py-16 md:py-24">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16">
          <Reveal direction="up">
            <div className="max-w-4xl text-left">
              <span className="section-label block mb-4">02 / The Expertise</span>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-light text-matte-black tracking-tight leading-[0.92] font-playfair mb-8">
                Architectural{" "}
                <span className="text-stroke-champagne font-extralight block tracking-[0.05em] mt-2 font-inter">
                  SERVICES
                </span>
              </h1>
              <p className="text-base md:text-lg text-warm-grey font-light leading-relaxed max-w-2xl body-serif text-[1.15rem]">
                We operate at the intersection of psychology, craftsmanship, and structural engineering. We source international materials and deploy meticulous joinery to craft living spaces that are visually stunning and tactilely rich.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Alternating Services Layout */}
      <section className="pb-24 md:pb-32 lg:pb-40">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16 flex flex-col gap-24 md:gap-32 lg:gap-40">
          {services.map((service, idx) => {
            const IconComponent = serviceIcons[service.id] || Home;
            const isEven = idx % 2 === 0;

            return (
              <div
                key={service.id}
                className={`grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 lg:gap-16 items-center`}
              >
                {/* Image Panel */}
                <div
                  className={`lg:col-span-6 relative w-full aspect-[16/10] overflow-hidden border border-stone/25 shadow-card group ${
                    isEven ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <Reveal direction={isEven ? "left" : "right"}>
                    <div className="relative w-full h-full aspect-[16/10] bg-matte-black overflow-hidden">
                      <Image
                        src={service.image}
                        alt={service.name}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-[1.2s]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-matte-black/50 to-transparent pointer-events-none" />
                    </div>
                  </Reveal>
                </div>

                {/* Text Content */}
                <div
                  className={`lg:col-span-6 flex flex-col items-start text-left gap-6 ${
                    isEven ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <Reveal direction="up">
                    <div className="flex items-center gap-3">
                      <span className="text-[10px] text-champagne font-bold tracking-widest font-inter">{service.id}</span>
                      <span className="h-[1px] w-8 bg-champagne/40" />
                      <div className="p-2 bg-stone/5 border border-stone/25 text-champagne">
                        <IconComponent className="w-4 h-4" />
                      </div>
                    </div>
                  </Reveal>

                  <Reveal direction="up" delay={0.05}>
                    <h2 className="text-3xl md:text-4xl font-light text-matte-black font-playfair tracking-tight">
                      {service.name}
                    </h2>
                  </Reveal>

                  <Reveal direction="up" delay={0.1}>
                    <p className="text-sm md:text-base text-warm-grey leading-relaxed font-light font-inter">
                      {service.description}
                    </p>
                  </Reveal>

                  {/* Feature Bullets */}
                  <Reveal direction="up" delay={0.15}>
                    <div className="grid grid-cols-2 gap-x-8 gap-y-3 mt-2">
                      {service.features.map((feat) => (
                        <div key={feat} className="flex items-center gap-2 text-xs text-warm-grey font-inter">
                          <span className="w-1.5 h-1.5 rounded-full bg-champagne/60" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </Reveal>

                  <Reveal direction="up" delay={0.2}>
                    <Magnetic strength={0.15}>
                      <Link
                        href="/contact"
                        className="text-[11px] uppercase tracking-[0.25em] font-semibold text-matte-black hover:text-champagne transition-colors border-b border-champagne/50 pb-1 font-inter inline-flex items-center gap-2 mt-4"
                        data-cursor="expand"
                      >
                        Inquire Details <ArrowRight className="w-4 h-4" />
                      </Link>
                    </Magnetic>
                  </Reveal>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

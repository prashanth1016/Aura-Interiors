"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import Magnetic from "@/components/animations/magnetic";
import { StaggerContainer, StaggerItem } from "@/components/animations/reveal";

export default function Hero() {
  return (
    <section className="relative w-full min-h-screen bg-warm-white flex items-center justify-center pt-28 pb-16 overflow-hidden ambient-mesh">
      {/* Subtle architectural grid overlay */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03] z-0">
        <div className="w-full h-full" style={{
          backgroundImage: `
            linear-gradient(rgba(10,10,10,1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(10,10,10,1) 1px, transparent 1px)
          `,
          backgroundSize: "80px 80px",
        }} />
      </div>

      {/* Floating orbs */}
      <div className="absolute inset-0 pointer-events-none opacity-40 z-0">
        <motion.div
          animate={{ y: [0, -25, 0], x: [0, 15, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 left-1/4 w-5 h-5 bg-champagne/25 rounded-full blur-lg"
        />
        <motion.div
          animate={{ y: [0, 20, 0], x: [0, -20, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-1/3 right-1/4 w-8 h-8 bg-champagne/15 rounded-full blur-xl"
        />
        <motion.div
          animate={{ y: [0, -15, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-2/3 left-2/3 w-4 h-4 bg-stone/30 rounded-full blur-md"
        />
      </div>

      <div className="max-w-[1440px] mx-auto w-full px-6 md:px-12 lg:px-16 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center z-10">
        
        {/* Left Column: Typography */}
        <StaggerContainer className="lg:col-span-7 flex flex-col items-start text-left gap-8">
          <StaggerItem>
            <div className="flex items-center gap-3">
              <span className="h-[1.5px] w-14 bg-champagne" />
              <span className="text-[10px] font-semibold tracking-[0.4em] text-champagne uppercase font-inter">
                Luxury Architecture Studio
              </span>
            </div>
          </StaggerItem>

          <StaggerItem>
            <h1 className="hero-heading font-light leading-[0.92] text-matte-black tracking-tight font-playfair">
              Crafting{" "}
              <span className="text-stroke-champagne font-extralight block tracking-[0.05em] mt-2 font-inter">
                BEAUTIFUL
              </span>
              Spaces That{" "}
              <span className="italic text-champagne font-normal">
                Inspire
              </span>{" "}
              Everyday Living
            </h1>
          </StaggerItem>

          <StaggerItem>
            <p className="text-sm md:text-base text-warm-grey max-w-lg font-light leading-relaxed body-serif text-[1.1rem]">
              We curate and execute premium residential & commercial interiors
              across Chennai, marrying natural wood grains, limestone slabs, fumed
              brass, and bespoke lighting automation.
            </p>
          </StaggerItem>

          <StaggerItem>
            <div className="flex flex-wrap gap-4 mt-2">
              <Magnetic strength={0.15}>
                <Link
                  href="/contact"
                  data-cursor="expand"
                  className="btn-shimmer px-10 py-5 bg-matte-black text-warm-white text-[10px] uppercase tracking-[0.3em] font-semibold border border-matte-black hover:bg-transparent hover:text-matte-black transition-all duration-500 shadow-luxury font-inter"
                >
                  Book Consultation
                </Link>
              </Magnetic>
              <Magnetic strength={0.15}>
                <Link
                  href="/portfolio"
                  className="px-10 py-5 bg-transparent text-matte-black text-[10px] uppercase tracking-[0.3em] font-semibold border border-matte-black/20 hover:border-matte-black transition-all duration-500 font-inter"
                >
                  Our Portfolio
                </Link>
              </Magnetic>
            </div>
          </StaggerItem>
        </StaggerContainer>

        {/* Right Column: Hero Image with Floating Stats */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: [0.25, 1, 0.5, 1], delay: 0.3 }}
          className="lg:col-span-5 relative w-full aspect-[4/5] flex items-center justify-center"
        >
          {/* Background glow */}
          <div className="absolute inset-0 bg-champagne/5 rounded-full blur-[100px] -z-10" />

          {/* Luxury Frame */}
          <div className="w-full h-full p-3 bg-stone/15 border border-stone/25 shadow-elevated relative">
            {/* Architectural corner accents */}
            <div className="absolute top-0 left-0 w-8 h-[1px] bg-champagne/60" />
            <div className="absolute top-0 left-0 w-[1px] h-8 bg-champagne/60" />
            <div className="absolute bottom-0 right-0 w-8 h-[1px] bg-champagne/60" />
            <div className="absolute bottom-0 right-0 w-[1px] h-8 bg-champagne/60" />

            <div className="w-full h-full overflow-hidden border border-stone/20 relative">
              <div className="absolute inset-0 bg-gradient-to-t from-matte-black/50 via-transparent to-transparent z-10" />
              <Image
                src="/images/hero_living_room.png"
                alt="Aura Luxury Interior Design - Premium Living Room"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover hover:scale-105 transition-transform duration-[1.5s]"
              />
            </div>

            {/* Floating Stat Card 1 */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute bottom-8 -left-6 md:-left-10 z-20 glass-panel px-5 py-4 shadow-elevated flex items-center gap-4"
            >
              <span className="text-3xl font-light text-champagne font-inter">300+</span>
              <div className="flex flex-col text-left">
                <span className="text-[9px] font-bold tracking-widest text-matte-black uppercase font-inter">Projects</span>
                <span className="text-[9px] text-warm-grey font-light font-inter">Completed successfully</span>
              </div>
            </motion.div>

            {/* Floating Stat Card 2 */}
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-12 -right-4 md:-right-8 z-20 glass-panel px-5 py-4 shadow-elevated flex items-center gap-4"
            >
              <span className="text-3xl font-light text-champagne font-inter">5★</span>
              <div className="flex flex-col text-left">
                <span className="text-[9px] font-bold tracking-widest text-matte-black uppercase font-inter">Google</span>
                <span className="text-[9px] text-warm-grey font-light font-inter">Verified Rating</span>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
      >
        <span className="text-[8px] tracking-[0.3em] text-warm-grey uppercase font-inter">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-[1px] h-8 bg-champagne/40"
        />
      </motion.div>
    </section>
  );
}

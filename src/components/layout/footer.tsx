"use client";

import Link from "next/link";
import { ArrowUp, Mail, MapPin, Phone, Clock } from "lucide-react";
import Magnetic from "@/components/animations/magnetic";
import Reveal from "@/components/animations/reveal";

const studioLinks = [
  { name: "About Us", href: "/about" },
  { name: "Our Services", href: "/services" },
  { name: "Portfolio", href: "/portfolio" },
  { name: "Contact", href: "/contact" },
];

const serviceLinks = [
  "Residential Interior",
  "Commercial Interior",
  "Modular Kitchen",
  "Villa Design",
  "Turnkey Projects",
];

export default function Footer() {
  const scrollUp = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="w-full bg-matte-black text-warm-white border-t border-white/5 pt-24 pb-10 relative overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-champagne/5 rounded-full blur-[200px] pointer-events-none" />
      
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16 flex flex-col gap-20">
        
        {/* Top CTA Banner */}
        <Reveal direction="up">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8 border-b border-white/10 pb-16">
            <div className="text-center lg:text-left">
              <h3 className="text-4xl md:text-5xl font-light text-warm-white font-playfair tracking-tight">
                Let&apos;s Create Something
                <span className="block text-champagne italic">Extraordinary</span>
              </h3>
            </div>
            <Magnetic strength={0.15}>
              <Link
                href="/contact"
                className="btn-shimmer px-10 py-5 text-[11px] uppercase tracking-[0.3em] font-semibold text-matte-black bg-champagne hover:bg-champagne-light transition-all duration-500 font-inter"
                data-cursor="expand"
              >
                Start Your Project
              </Link>
            </Magnetic>
          </div>
        </Reveal>

        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 items-start text-left">
          
          {/* Column 1: Brand & Contact */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            <div>
              <h4 className="text-3xl font-light tracking-[0.3em] text-warm-white font-playfair">AURA</h4>
              <span className="text-[8px] tracking-[0.4em] text-champagne/70 uppercase font-inter">Interior Designs</span>
            </div>
            <p className="text-xs leading-relaxed text-warm-grey font-light font-inter">
              Bespoke luxury interior design studio based in Pallikaranai, Chennai. Crafting production-ready spaces that elevate your lifestyle with classic elements and modern execution details.
            </p>
            
            <div className="flex flex-col gap-3 text-xs text-warm-grey font-light font-inter">
              <div className="flex items-center gap-3 hover:text-champagne transition-colors">
                <MapPin className="w-4 h-4 text-champagne flex-shrink-0" />
                <span>Pallikaranai High Road, Chennai, 600100</span>
              </div>
              <div className="flex items-center gap-3 hover:text-champagne transition-colors">
                <Phone className="w-4 h-4 text-champagne flex-shrink-0" />
                <span>+91-9876543210</span>
              </div>
              <div className="flex items-center gap-3 hover:text-champagne transition-colors">
                <Mail className="w-4 h-4 text-champagne flex-shrink-0" />
                <span>concierge@aurainteriors.com</span>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-champagne flex-shrink-0" />
                <span>Mon - Sat: 09:30 AM - 07:30 PM</span>
              </div>
            </div>
          </div>

          {/* Column 2: Navigation */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            <span className="text-[10px] tracking-[0.25em] text-champagne font-semibold uppercase font-inter">
              Studio
            </span>
            <div className="flex flex-col gap-3 text-xs text-warm-grey font-inter">
              {studioLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="hover:text-warm-white transition-colors duration-300 border-drawing inline-block"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Column 3: Services */}
          <div className="lg:col-span-3 flex flex-col gap-6">
            <span className="text-[10px] tracking-[0.25em] text-champagne font-semibold uppercase font-inter">
              Services
            </span>
            <div className="flex flex-col gap-3 text-xs text-warm-grey font-inter">
              {serviceLinks.map((service) => (
                <Link
                  key={service}
                  href="/services"
                  className="hover:text-warm-white transition-colors duration-300"
                >
                  {service}
                </Link>
              ))}
            </div>
          </div>

          {/* Column 4: Newsletter */}
          <div className="lg:col-span-3 flex flex-col gap-6">
            <span className="text-[10px] tracking-[0.25em] text-champagne font-semibold uppercase font-inter">
              Newsletter
            </span>
            <p className="text-xs leading-relaxed text-warm-grey font-light font-inter">
              Subscribe to receive our seasonal editorial catalogs and material forecasting trends.
            </p>
            <form onSubmit={(e) => e.preventDefault()} className="flex border-b border-white/20 pb-2 group">
              <input
                type="email"
                placeholder="Enter email address"
                className="bg-transparent text-xs text-warm-white focus:outline-none w-full placeholder:text-warm-grey/60 font-light font-inter"
              />
              <button
                type="submit"
                className="text-champagne hover:text-warm-white transition-colors cursor-pointer text-xs font-semibold tracking-wider font-inter"
                data-cursor="expand"
              >
                JOIN
              </button>
            </form>

            {/* Social Links */}
            <div className="flex gap-4 mt-2">
              <a href="https://instagram.com/aurainteriors" target="_blank" rel="noopener noreferrer" className="text-warm-grey hover:text-champagne transition-colors" data-cursor="expand" aria-label="Instagram">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>
              <a href="https://facebook.com/aurainteriors" target="_blank" rel="noopener noreferrer" className="text-warm-grey hover:text-champagne transition-colors" data-cursor="expand" aria-label="Facebook">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
              <a href="https://pinterest.com/aurainteriors" target="_blank" rel="noopener noreferrer" className="text-warm-grey hover:text-champagne transition-colors" data-cursor="expand" aria-label="Pinterest">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2C6.48 2 2 6.48 2 12c0 4.24 2.65 7.86 6.38 9.29-.09-.78-.17-1.98.04-2.83.18-.77 1.17-4.97 1.17-4.97s-.3-.6-.3-1.48c0-1.39.81-2.43 1.81-2.43.85 0 1.27.64 1.27 1.41 0 .86-.55 2.14-.83 3.33-.24 1 .5 1.81 1.48 1.81 1.78 0 3.14-1.87 3.14-4.58 0-2.39-1.72-4.07-4.18-4.07-2.85 0-4.52 2.14-4.52 4.35 0 .86.33 1.78.75 2.28.08.1.09.19.07.29-.08.31-.25 1-.28 1.14-.05.19-.15.23-.35.14-1.31-.61-2.13-2.53-2.13-4.07 0-3.31 2.41-6.36 6.95-6.36 3.65 0 6.48 2.6 6.48 6.07 0 3.62-2.29 6.54-5.46 6.54-1.07 0-2.07-.55-2.41-1.21l-.66 2.5c-.24.91-.88 2.05-1.32 2.75.99.31 2.04.47 3.13.47 5.52 0 10-4.48 10-10S17.52 2 12 2z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-[11px] text-warm-grey/60 font-light font-inter">
          <span>© 2026 Aura Interior Designs. All Rights Reserved. Chennai, India.</span>
          
          <Magnetic strength={0.3}>
            <button
              onClick={scrollUp}
              className="p-3 bg-white/5 border border-white/10 hover:bg-champagne hover:text-matte-black hover:border-champagne transition-all duration-300 cursor-pointer"
              data-cursor="expand"
              aria-label="Scroll back to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </Magnetic>
        </div>
      </div>
    </footer>
  );
}

"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import Magnetic from "@/components/animations/magnetic";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Portfolio", href: "/portfolio" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-700 px-6 md:px-12 lg:px-16 ${
        isScrolled
          ? "py-4 glass-panel shadow-luxury"
          : "py-6 bg-transparent"
      }`}
    >
      <div className="max-w-[1440px] mx-auto flex items-center justify-between">
        {/* Brand Logo */}
        <Magnetic strength={0.2}>
          <Link
            href="/"
            data-cursor="expand"
            className="flex flex-col items-start"
          >
            <span className="text-2xl md:text-3xl font-light tracking-[0.35em] text-matte-black font-playfair">
              AURA
            </span>
            <span className="text-[7px] tracking-[0.4em] text-champagne uppercase font-inter font-medium -mt-0.5 hidden sm:block">
              Interior Designs
            </span>
          </Link>
        </Magnetic>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-10">
          {navLinks.map((link) => {
            const isActive = pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href));
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`text-[11px] uppercase tracking-[0.2em] font-medium transition-colors duration-300 relative group ${
                  isActive
                    ? "text-champagne"
                    : "text-matte-black/70 hover:text-champagne"
                }`}
              >
                {link.name}
                <span
                  className={`absolute -bottom-1.5 left-0 h-[1px] bg-champagne transition-all duration-500 ${
                    isActive ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </Link>
            );
          })}
        </div>

        {/* CTA Button */}
        <div className="hidden lg:block">
          <Magnetic strength={0.15}>
            <Link
              href="/contact"
              className="btn-shimmer px-6 py-3 text-[10px] uppercase tracking-[0.25em] font-semibold text-warm-white bg-matte-black border border-matte-black hover:bg-transparent hover:text-matte-black transition-all duration-500 shadow-luxury font-inter"
            >
              Book Consultation
            </Link>
          </Magnetic>
        </div>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden flex flex-col gap-[5px] focus:outline-none p-2 relative z-[60]"
          aria-label="Toggle Menu"
          data-cursor="expand"
        >
          <motion.span
            animate={mobileOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
            className="block w-7 h-[1.5px] bg-matte-black origin-center"
            transition={{ duration: 0.3 }}
          />
          <motion.span
            animate={mobileOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
            className="block w-7 h-[1.5px] bg-matte-black origin-center"
            transition={{ duration: 0.2 }}
          />
          <motion.span
            animate={mobileOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
            className="block w-7 h-[1.5px] bg-matte-black origin-center"
            transition={{ duration: 0.3 }}
          />
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            animate={{ opacity: 1, clipPath: "inset(0 0 0 0)" }}
            exit={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 bg-warm-white z-[55] flex flex-col items-center justify-center gap-8"
          >
            {navLinks.map((link, i) => (
              <motion.div
                key={link.name}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + i * 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                <Link
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`text-3xl md:text-4xl font-light tracking-[0.15em] uppercase font-playfair transition-colors duration-300 ${
                    pathname === link.href ? "text-champagne" : "text-matte-black hover:text-champagne"
                  }`}
                >
                  {link.name}
                </Link>
              </motion.div>
            ))}
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.5 }}
            >
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="mt-4 px-10 py-4 text-[11px] uppercase tracking-[0.3em] font-semibold text-warm-white bg-matte-black font-inter"
              >
                Book Consultation
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

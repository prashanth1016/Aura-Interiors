"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import Reveal from "@/components/animations/reveal";

interface FAQItem {
  q: string;
  a: string;
}

const faqs: FAQItem[] = [
  {
    q: "What is your typical project execution timeline?",
    a: "Our standard residential timeline ranges from 35 to 45 working days for premium apartments, and 60 to 75 working days for luxury villas. This includes material sourcing, custom factory joinery construction, and final staging check. We commit to a guaranteed handover date in writing.",
  },
  {
    q: "How do you ensure transparency in materials and pricing?",
    a: "We provide an itemized Bill of Quantities (BOQ) detailing the thickness, grade, and manufacturer brand of all plywood, laminates, veneer sheets, quartz slabs, and hardware. We verify material arrivals with our clients on-site prior to fabrication to guarantee authenticity.",
  },
  {
    q: "Do you offer complete turnkey design and execution?",
    a: "Yes. Our turnkey service covers civil modifications, modular woodwork, custom furniture, false ceiling design, automated MEP layouts, wall paneling, fumed wallpaper treatments, paint, deep cleaning, and staging. You deal with a single dedicated project manager.",
  },
  {
    q: "Where is your studio located and do you service other cities?",
    a: "Our luxury design headquarters is based in Pallikaranai, Chennai. While the majority of our projects are located in Chennai (ECR, OMR, Adyar, Nungambakkam, Anna Nagar), we accept custom luxury villa projects across Tamil Nadu and Bangalore on selective consultation.",
  },
  {
    q: "What is the typical design fee structured at Aura?",
    a: "For comprehensive turnkey projects, our design fee is integrated directly into the BOQ specifications (representing roughly 8-10% of execution cost). For stand-alone consultation blueprints, we structure a square footage rate based on project scale.",
  },
  {
    q: "How does the custom 3D visualization phase work?",
    a: "Once design layouts are locked, our rendering studio generates photorealistic 8K virtual models of your exact space. We match exact lighting sources, marble veining, paint colors, and veneer grains, letting you approve and correct files prior to material cutting.",
  },
];

export default function FAQ() {
  return (
    <section className="w-full py-16 md:py-24 bg-warm-white border-t border-stone/20 relative">
      <div className="max-w-4xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16 flex flex-col items-center gap-4">
          <span className="section-label">10 / Inquiries</span>
          <h2 className="text-4xl md:text-5xl font-light text-matte-black font-playfair">
            Frequently Asked Questions
          </h2>
          <div className="w-12 h-[1px] bg-champagne mt-2" />
        </div>

        {/* Accordion Group */}
        <div className="flex flex-col gap-4">
          {faqs.map((faq, idx) => (
            <AccordionCard key={idx} faq={faq} />
          ))}
        </div>
      </div>
    </section>
  );
}

function AccordionCard({ faq }: { faq: FAQItem }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border border-stone/30 glass-panel shadow-sm text-left">
      {/* Trigger Toggle */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-6 px-6 md:px-8 flex justify-between items-center text-left text-matte-black transition-colors hover:text-champagne cursor-pointer font-inter"
      >
        <span className="text-sm md:text-base font-light tracking-wide">{faq.q}</span>
        <div className="p-1.5 bg-stone/5 border border-stone/25 text-champagne">
          {isOpen ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
        </div>
      </button>

      {/* Answer Panel */}
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="px-6 md:px-8 pb-6 text-xs leading-relaxed text-warm-grey font-light border-t border-stone/20 pt-4 font-inter">
              {faq.a}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

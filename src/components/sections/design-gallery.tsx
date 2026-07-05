"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, Maximize2 } from "lucide-react";
import Reveal from "@/components/animations/reveal";

interface GalleryItem {
  id: number;
  title: string;
  category: "living" | "kitchen" | "dining" | "bedroom" | "office";
  image: string;
  aspect: string;
}

const items: GalleryItem[] = [
  { id: 1, title: "ECR Foyer Entrance", category: "living", image: "/images/project_villa_ecr.png", aspect: "h-[300px]" },
  { id: 2, title: "Calacatta Modular Kitchen Island", category: "kitchen", image: "/images/project_kitchen_adyar.png", aspect: "h-[220px]" },
  { id: 3, title: "Warm Oak Dining Lounge", category: "dining", image: "/images/gallery_dining.png", aspect: "h-[400px]" },
  { id: 4, title: "Obsidian Executive Partition", category: "office", image: "/images/project_office_omr.png", aspect: "h-[280px]" },
  { id: 5, title: "Travertine TV Wall & Fireplace", category: "living", image: "/images/gallery_tv_unit.png", aspect: "h-[350px]" },
  { id: 6, title: "Sandalwood Bedroom Suite", category: "bedroom", image: "/images/project_penthouse_besant.png", aspect: "h-[250px]" },
  { id: 7, title: "Nungambakkam Accent Lounge", category: "living", image: "/images/project_apt_numb.png", aspect: "h-[320px]" },
  { id: 8, title: "Double-Height Luxury Lounge", category: "living", image: "/images/hero_living_room.png", aspect: "h-[380px]" },
];

const categories = [
  { id: "all", name: "All Designs" },
  { id: "living", name: "Living" },
  { id: "kitchen", name: "Kitchens" },
  { id: "dining", name: "Dining" },
  { id: "bedroom", name: "Bedrooms" },
  { id: "office", name: "Offices" },
];

export default function DesignGallery() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const filteredItems = activeCategory === "all" 
    ? items 
    : items.filter(item => item.category === activeCategory);

  return (
    <section className="w-full py-24 md:py-32 bg-warm-white border-t border-stone/20 relative">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16">
        
        {/* Header */}
        <Reveal direction="up">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 border-b border-stone/25 pb-8 text-left">
            <div>
              <span className="section-label block mb-2">09 / Design Inspiration</span>
              <h2 className="text-4xl md:text-5xl font-light text-matte-black font-playfair">Pinterest Masonry Feed</h2>
            </div>
            
            {/* Filters */}
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-4 py-1.5 text-[10px] uppercase tracking-widest font-semibold transition-all duration-300 border font-inter cursor-pointer ${
                    activeCategory === cat.id
                      ? "bg-matte-black text-warm-white border-matte-black"
                      : "bg-transparent border-stone/40 text-matte-black/75 hover:border-matte-black"
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Masonry Columns Feed */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 [column-fill:_balance] w-full">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className={`break-inside-avoid mb-6 relative group overflow-hidden border border-stone/30 bg-matte-black cursor-pointer ${item.aspect}`}
                onClick={() => setSelectedImage(item.image)}
                data-cursor="expand"
              >
                {/* Image */}
                <div className="relative w-full h-full">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 pointer-events-none"
                  />
                </div>
                
                {/* Hover Reveal Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-matte-black/90 via-matte-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6 text-left z-10">
                  <span className="text-[9px] tracking-widest text-champagne uppercase font-bold font-inter mb-1">
                    {item.category}
                  </span>
                  <div className="flex justify-between items-center">
                    <h3 className="text-base font-light text-warm-white font-playfair">{item.title}</h3>
                    <Maximize2 className="w-4 h-4 text-warm-white opacity-60" />
                  </div>
                </div>

                {/* Micro border line */}
                <div className="absolute inset-0 border border-transparent group-hover:border-champagne/40 pointer-events-none transition-colors duration-500 z-20" />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Lightbox Fullscreen Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-matte-black/95 backdrop-blur-md flex items-center justify-center p-6"
            onClick={() => setSelectedImage(null)}
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-6 right-6 p-3 bg-stone/15 border border-white/10 hover:bg-champagne text-warm-white transition-all duration-300 rounded-none cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Displayed Image */}
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              transition={{ type: "spring", damping: 25 }}
              className="max-w-5xl max-h-[85vh] overflow-hidden border border-white/10 shadow-elevated relative w-full aspect-video"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={selectedImage}
                alt="Selected portfolio close up feed"
                fill
                sizes="100vw"
                className="object-contain"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

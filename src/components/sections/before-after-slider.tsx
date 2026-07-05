"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { SlidersHorizontal } from "lucide-react";

interface BeforeAfterSliderProps {
  beforeImg: string;
  afterImg: string;
  beforeLabel?: string;
  afterLabel?: string;
}

export default function BeforeAfterSlider({
  beforeImg,
  afterImg,
  beforeLabel = "Before Shell",
  afterLabel = "Aura Luxury After",
}: BeforeAfterSliderProps) {
  const [sliderPos, setSliderPos] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (clientX: number) => {
    const container = containerRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPos(percentage);
  };

  useEffect(() => {
    const handleMouseUp = () => setIsDragging(false);
    window.addEventListener("mouseup", handleMouseUp);
    window.addEventListener("touchend", handleMouseUp);
    return () => {
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener("touchend", handleMouseUp);
    };
  }, []);

  return (
    <div className="w-full flex flex-col items-center gap-4">
      <div
        ref={containerRef}
        className="w-full aspect-[16/10] relative border border-stone/25 shadow-elevated overflow-hidden select-none"
        style={{ cursor: isDragging ? "ew-resize" : "default" }}
        onMouseMove={(e) => {
          if (isDragging) handleMove(e.clientX);
        }}
        onTouchMove={(e) => {
          if (e.touches[0] && isDragging) handleMove(e.touches[0].clientX);
        }}
        onMouseDown={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onTouchStart={() => setIsDragging(true)}
      >
        {/* Before Layer (Bottom) */}
        <div className="absolute inset-0 w-full h-full">
          <Image
            src={beforeImg}
            alt="Before renovation"
            fill
            sizes="(max-width: 1024px) 100vw, 60vw"
            className="object-cover pointer-events-none"
          />
          <div className="absolute bottom-6 left-6 z-20 bg-matte-black/80 backdrop-blur-sm text-warm-white text-[9px] uppercase tracking-widest px-3 py-1.5 font-semibold border border-white/5 font-inter">
            {beforeLabel}
          </div>
        </div>

        {/* After Layer (Top - Masked) */}
        <div
          className="absolute inset-0 overflow-hidden pointer-events-none z-10"
          style={{ clipPath: `polygon(0 0, ${sliderPos}% 0, ${sliderPos}% 100%, 0 100%)` }}
        >
          <div className="absolute inset-0 w-full h-full">
            <Image
              src={afterImg}
              alt="After luxury renovation"
              fill
              sizes="(max-width: 1024px) 100vw, 60vw"
              className="object-cover pointer-events-none"
            />
          </div>
        </div>
        
        <div
          className="absolute bottom-6 right-6 z-20 bg-champagne text-warm-white text-[9px] uppercase tracking-widest px-3 py-1.5 font-semibold border border-white/5 font-inter transition-opacity duration-300"
          style={{ opacity: sliderPos > 12 ? 1 : 0 }}
        >
          {afterLabel}
        </div>

        {/* Central Slide Bar */}
        <div
          className="absolute top-0 bottom-0 w-[1.5px] bg-champagne z-30 flex items-center justify-center pointer-events-none"
          style={{ left: `${sliderPos}%` }}
        >
          <div
            className="w-10 h-10 rounded-full bg-champagne text-warm-white flex items-center justify-center shadow-elevated border border-warm-white/20 cursor-ew-resize pointer-events-auto hover:bg-champagne-light transition-colors active:scale-95"
            onMouseDown={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onTouchStart={() => setIsDragging(true)}
            data-cursor="expand"
          >
            <SlidersHorizontal className="w-4 h-4 text-warm-white" />
          </div>
        </div>
      </div>

      <p className="text-[11px] text-warm-grey italic flex items-center gap-2 font-inter">
        *Drag the slider handle to inspect finished joinery details.
      </p>
    </div>
  );
}

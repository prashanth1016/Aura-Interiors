"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface LoadingScreenProps {
  onComplete: () => void;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    const duration = 2200;
    const intervalTime = 40;
    const steps = duration / intervalTime;
    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      const nextProgress = Math.min(Math.round((currentStep / steps) * 100), 100);
      setProgress(nextProgress);

      if (currentStep >= steps) {
        clearInterval(timer);
        setTimeout(() => {
          setIsFinished(true);
          setTimeout(onComplete, 800);
        }, 300);
      }
    }, intervalTime);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!isFinished && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[99999] bg-matte-black flex flex-col items-center justify-between py-16 px-8 select-none"
        >
          {/* Top Label */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 0.4, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-[11px] uppercase tracking-[0.3em] text-warm-white/40 font-inter"
          >
            AURA INTERIOR DESIGNS • CHENNAI
          </motion.div>

          {/* Center Logo */}
          <div className="flex flex-col items-center gap-6">
            <motion.h1
              initial={{ letterSpacing: "0.1em", opacity: 0 }}
              animate={{ letterSpacing: "0.5em", opacity: 1 }}
              transition={{ duration: 1.4, ease: "easeOut" }}
              className="text-5xl md:text-7xl lg:text-8xl font-extralight text-warm-white uppercase font-playfair"
            >
              AURA
            </motion.h1>
            
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: 60 }}
              transition={{ delay: 0.5, duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="h-[1px] bg-champagne"
            />
            
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              transition={{ delay: 0.6, duration: 1 }}
              className="text-[10px] tracking-[0.5em] text-stone/60 uppercase font-light font-inter"
            >
              Luxury Interior Studio
            </motion.p>
          </div>

          {/* Bottom Progress */}
          <div className="w-full max-w-xs flex flex-col items-center gap-4">
            <div className="w-full h-[1px] bg-charcoal relative overflow-hidden">
              <motion.div
                className="absolute top-0 left-0 h-full bg-champagne"
                initial={{ width: "0%" }}
                animate={{ width: `${progress}%` }}
                transition={{ ease: "easeInOut", duration: 0.1 }}
              />
            </div>
            <div className="flex justify-between w-full text-[10px] tracking-[0.2em] font-light text-warm-grey font-inter">
              <span>DESIGNING SPACES</span>
              <span className="text-champagne font-semibold">{progress}%</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(max-width: 1024px)").matches) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    gsap.set([dot, ring], { xPercent: -50, yPercent: -50, x: -100, y: -100 });
    document.body.classList.add("cursor-active");

    const xDotTo = gsap.quickTo(dot, "x", { duration: 0.08, ease: "power3.out" });
    const yDotTo = gsap.quickTo(dot, "y", { duration: 0.08, ease: "power3.out" });
    const xRingTo = gsap.quickTo(ring, "x", { duration: 0.35, ease: "power3.out" });
    const yRingTo = gsap.quickTo(ring, "y", { duration: 0.35, ease: "power3.out" });

    const onMouseMove = (e: MouseEvent) => {
      xDotTo(e.clientX);
      yDotTo(e.clientY);
      xRingTo(e.clientX);
      yRingTo(e.clientY);
    };

    window.addEventListener("mousemove", onMouseMove);

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target) return;
      const closestLink = target.closest("a, button, [data-cursor]");
      if (closestLink) {
        const cursorType = closestLink.getAttribute("data-cursor");
        if (cursorType === "expand") {
          gsap.to(ring, { width: 70, height: 70, borderColor: "#C4A265", backgroundColor: "rgba(196, 162, 101, 0.05)", duration: 0.25 });
          gsap.to(dot, { scale: 2, backgroundColor: "#0A0A0A", duration: 0.25 });
        } else if (cursorType === "reveal") {
          gsap.to(ring, { width: 90, height: 90, borderColor: "transparent", backgroundColor: "rgba(196, 162, 101, 0.15)", duration: 0.25 });
          gsap.to(dot, { scale: 0, duration: 0.25 });
        } else {
          gsap.to(ring, { width: 50, height: 50, borderColor: "#C4A265", scale: 1.1, duration: 0.25 });
          gsap.to(dot, { scale: 0.5, backgroundColor: "#C4A265", duration: 0.25 });
        }
      }
    };

    const handleMouseOut = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target) return;
      const closestLink = target.closest("a, button, [data-cursor]");
      if (closestLink) {
        gsap.to(ring, { width: 36, height: 36, backgroundColor: "transparent", borderColor: "rgba(196, 162, 101, 0.5)", scale: 1, duration: 0.25 });
        gsap.to(dot, { scale: 1, backgroundColor: "#C4A265", duration: 0.25 });
      }
    };

    document.addEventListener("mouseover", handleMouseOver);
    document.addEventListener("mouseout", handleMouseOut);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseover", handleMouseOver);
      document.removeEventListener("mouseout", handleMouseOut);
      document.body.classList.remove("cursor-active");
    };
  }, []);

  return (
    <>
      <div ref={dotRef} className="custom-cursor hidden lg:block" />
      <div ref={ringRef} className="custom-cursor-ring hidden lg:block" />
    </>
  );
}

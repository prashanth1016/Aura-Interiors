// ============================================
// AURA INTERIORS — DESIGN TOKENS
// Centralized design constants for programmatic access
// ============================================

export const colors = {
  warmWhite: "#FAF9F6",
  ivory: "#F5F0E8",
  stone: "#E8E0D0",
  charcoal: "#2E2E2E",
  graphite: "#1A1A1A",
  matteBlack: "#0A0A0A",
  champagne: "#C4A265",
  champagneLight: "#D4B87A",
  champagneDark: "#A8884F",
  walnut: "#5C4033",
  wood: "#8B6F4E",
  concrete: "#9E9E9E",
  warmGrey: "#8A8A8A",
} as const;

export const animations = {
  easeOut: [0.22, 1, 0.36, 1] as const,
  easeInOut: [0.76, 0, 0.24, 1] as const,
  spring: { type: "spring" as const, damping: 25, stiffness: 120 },
  luxuryDuration: 1.2,
  staggerDelay: 0.08,
  revealDuration: 0.8,
} as const;

export const breakpoints = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  "2xl": 1536,
  ultraWide: 1920,
} as const;

export const spacing = {
  sectionY: "py-24 md:py-32 lg:py-40",
  sectionX: "px-6 md:px-12 lg:px-16",
  container: "max-w-7xl mx-auto",
  containerWide: "max-w-[1440px] mx-auto",
} as const;

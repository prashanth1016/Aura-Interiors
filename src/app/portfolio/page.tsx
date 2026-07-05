import type { Metadata } from "next";
import PortfolioGrid from "@/components/sections/portfolio-grid";
import DesignGallery from "@/components/sections/design-gallery";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Explore Aura Interior Designs' curated portfolio of luxury residential and commercial interior projects across Chennai. View before-after transformations, materials, and design details.",
};

export default function PortfolioPage() {
  return (
    <div className="pt-24">
      <PortfolioGrid />
      <DesignGallery />
    </div>
  );
}


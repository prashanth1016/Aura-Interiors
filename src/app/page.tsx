import Hero from "@/components/sections/hero";
import AboutPreview from "@/components/sections/about-preview";
import ServicesPreview from "@/components/sections/services-preview";
import PortfolioPreview from "@/components/sections/portfolio-preview";
import ProcessTimeline from "@/components/sections/process-timeline";
import StatsBanner from "@/components/sections/stats-banner";
import Testimonials from "@/components/sections/testimonials";
import CTABanner from "@/components/sections/cta-banner";

export default function HomePage() {
  return (
    <>
      <Hero />
      <AboutPreview />
      <ServicesPreview />
      <PortfolioPreview />
      <ProcessTimeline />
      <StatsBanner />
      <Testimonials />
      <CTABanner />
    </>
  );
}

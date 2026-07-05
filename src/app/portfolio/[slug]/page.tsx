import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MapPin, CheckCircle2, ArrowLeft } from "lucide-react";
import { projects, getProjectBySlug } from "@/lib/data/projects";
import type { Metadata } from "next";
import BeforeAfterSlider from "@/components/sections/before-after-slider";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found" };

  return {
    title: project.title,
    description: project.description,
    openGraph: {
      title: `${project.title} | Aura Interior Designs`,
      description: project.description,
      images: [{ url: project.image, width: 1200, height: 630 }],
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  return (
    <div className="pt-20">
      {/* Hero Image */}
      <div className="relative w-full h-[50vh] md:h-[65vh] overflow-hidden">
        <Image
          src={project.image}
          alt={project.title}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-matte-black/80 via-matte-black/30 to-transparent" />
        
        <div className="absolute bottom-0 left-0 right-0 z-10 p-8 md:p-16">
          <div className="max-w-[1440px] mx-auto">
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 text-[10px] text-warm-white/70 hover:text-champagne uppercase tracking-[0.2em] font-inter mb-4 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Back to Portfolio
            </Link>
            <div className="flex items-center gap-2 text-[9px] text-champagne font-bold uppercase tracking-[0.2em] font-inter mb-3">
              <MapPin className="w-3.5 h-3.5" />
              {project.location}
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-light text-warm-white font-playfair tracking-tight">
              {project.title}
            </h1>
            <p className="text-[11px] tracking-[0.2em] text-warm-white/50 uppercase font-light font-inter mt-2">
              {project.style} • {project.area}
            </p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16 py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Left: Details */}
          <div className="lg:col-span-5 flex flex-col gap-10 text-left">
            {/* Specs Grid */}
            <div className="grid grid-cols-2 gap-6 border-b border-stone/25 pb-8">
              <div>
                <span className="text-[9px] text-warm-grey uppercase tracking-[0.2em] font-semibold block mb-1 font-inter">Total Area</span>
                <span className="text-sm font-medium text-matte-black font-inter">{project.area}</span>
              </div>
              <div>
                <span className="text-[9px] text-warm-grey uppercase tracking-[0.2em] font-semibold block mb-1 font-inter">Completion</span>
                <span className="text-sm font-medium text-matte-black font-inter">{project.year}</span>
              </div>
              <div>
                <span className="text-[9px] text-warm-grey uppercase tracking-[0.2em] font-semibold block mb-1 font-inter">Budget Range</span>
                <span className="text-sm font-medium text-matte-black font-inter">{project.budget}</span>
              </div>
              <div>
                <span className="text-[9px] text-warm-grey uppercase tracking-[0.2em] font-semibold block mb-1 font-inter">Design Agency</span>
                <span className="text-sm font-medium text-matte-black font-inter">AURA Chennai</span>
              </div>
            </div>

            {/* Narrative */}
            <div className="flex flex-col gap-4">
              <h3 className="text-[10px] font-bold tracking-wider text-champagne uppercase font-inter">Project Narrative</h3>
              <p className="text-sm leading-relaxed text-warm-grey font-light font-inter">{project.description}</p>
            </div>

            {/* Materials */}
            <div className="flex flex-col gap-4">
              <h3 className="text-[10px] font-bold tracking-wider text-champagne uppercase font-inter">Material Palette</h3>
              <div className="flex flex-wrap gap-2">
                {project.materials.map((mat) => (
                  <span key={mat} className="text-[11px] bg-matte-black text-warm-white px-4 py-2 font-inter font-light tracking-wide">
                    {mat}
                  </span>
                ))}
              </div>
            </div>

            {/* Scope */}
            <div className="flex flex-col gap-4">
              <h3 className="text-[10px] font-bold tracking-wider text-champagne uppercase font-inter">Execution Scope</h3>
              <div className="grid grid-cols-2 gap-3">
                {project.roomWise.map((room) => (
                  <div key={room} className="flex items-center gap-2 text-xs text-warm-grey font-inter">
                    <CheckCircle2 className="w-4 h-4 text-champagne flex-shrink-0" />
                    <span>{room}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Before-After + Gallery */}
          <div className="lg:col-span-7 flex flex-col gap-8">
            <BeforeAfterSlider
              beforeImg={project.beforeImg}
              afterImg={project.afterImg}
            />

            {/* Gallery */}
            <div className="grid grid-cols-2 gap-4">
              <div className="border border-stone/20 aspect-video overflow-hidden relative">
                <Image
                  src={project.image}
                  alt="Project closeup"
                  fill
                  sizes="(max-width: 1024px) 50vw, 30vw"
                  className="object-cover hover:scale-105 transition-transform duration-[1s]"
                />
              </div>
              <div className="border border-stone/20 aspect-video overflow-hidden bg-ivory/50 flex items-center justify-center p-4">
                <div className="text-center flex flex-col gap-2 items-center">
                  <CheckCircle2 className="w-6 h-6 text-champagne" />
                  <span className="text-[10px] text-champagne uppercase tracking-widest font-semibold font-inter">Quality Verified</span>
                  <p className="text-[10px] text-warm-grey leading-relaxed max-w-[200px] font-inter">
                    Finished under our 150+ point standard inspection checklist.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

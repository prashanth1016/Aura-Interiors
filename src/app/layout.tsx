import type { Metadata } from "next";
import { cormorant, inter, playfair } from "@/lib/fonts";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import SmoothScrollProvider from "@/providers/smooth-scroll-provider";
import CustomCursor from "@/components/animations/custom-cursor";
import ClientShell from "@/components/layout/client-shell";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://aurainteriordesigns.com"),
  title: {
    default: "Aura Interior Designs | Luxury Interior Design Studio, Chennai",
    template: "%s | Aura Interior Designs",
  },
  description:
    "Aura Interior Designs is Chennai's leading luxury interior design studio. We craft minimal, elegant, and sophisticated residential & commercial interiors in Chennai and beyond.",
  keywords: [
    "Luxury Interior Design Chennai",
    "Premium Interior Designer Pallikaranai",
    "Architecture Firm Chennai",
    "Residential Interiors",
    "Modular Kitchen",
    "Luxury Villa Design",
    "Office Interiors Chennai",
  ],
  authors: [{ name: "Aura Interior Designs" }],
  openGraph: {
    type: "website",
    url: "https://aurainteriordesigns.com/",
    title: "Aura Interior Designs | Luxury Interior Design Studio, Chennai",
    description:
      "Crafting beautiful spaces that inspire everyday living. Bespoke luxury residential & commercial interior design services in Chennai.",
    images: [
      {
        url: "/images/hero_living_room.png",
        width: 1200,
        height: 630,
        alt: "Aura Interior Designs - Luxury Living Room",
      },
    ],
    siteName: "Aura Interior Designs",
  },
  twitter: {
    card: "summary_large_image",
    title: "Aura Interior Designs | Luxury Interior Design Studio, Chennai",
    description:
      "Crafting beautiful spaces that inspire everyday living. Bespoke luxury residential & commercial interior design services in Chennai.",
    images: ["/images/hero_living_room.png"],
  },
  icons: {
    icon: "/favicon.svg",
  },
};

// JSON-LD Structured Data
const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  name: "Aura Interior Designs",
  alternateName: "Aura Interiors",
  description:
    "Bespoke premium and luxury interior design studio based in Chennai, specializing in villas, premium apartments, modular kitchens, and custom furniture execution.",
  url: "https://aurainteriordesigns.com/",
  logo: "https://aurainteriordesigns.com/logo.png",
  image: "https://aurainteriordesigns.com/images/hero_living_room.png",
  telephone: "+91-9876543210",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Pallikaranai High Road",
    addressLocality: "Pallikaranai",
    addressRegion: "Tamil Nadu",
    postalCode: "600100",
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 12.9362,
    longitude: 80.2139,
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    opens: "09:30",
    closes: "19:30",
  },
  sameAs: [
    "https://facebook.com/aurainteriors",
    "https://instagram.com/aurainteriors",
    "https://pinterest.com/aurainteriors",
  ],
  priceRange: "$$$$",
};

const professionalServiceSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": "https://aurainteriordesigns.com/#service",
  name: "Aura Interior Designs Services",
  provider: {
    "@type": "LocalBusiness",
    name: "Aura Interior Designs",
  },
  areaServed: "Chennai",
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Interior Design Catalog",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: "Luxury Residential Design" },
      },
      {
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: "Premium Commercial Design" },
      },
      {
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: "Gourmet Modular Kitchens" },
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${inter.variable} ${playfair.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessSchema),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(professionalServiceSchema),
          }}
        />
      </head>
      <body className="bg-warm-white text-matte-black antialiased selection:bg-champagne selection:text-warm-white overflow-x-hidden font-inter">
        <ClientShell>
          <SmoothScrollProvider>
            <CustomCursor />
            <Navbar />
            <main className="w-full min-h-screen">{children}</main>
            <Footer />
          </SmoothScrollProvider>
        </ClientShell>
      </body>
    </html>
  );
}

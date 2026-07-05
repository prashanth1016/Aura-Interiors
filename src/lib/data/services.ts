export interface Service {
  id: string;
  name: string;
  description: string;
  image: string;
  features: string[];
}

export const services: Service[] = [
  {
    id: "01",
    name: "Residential Interior",
    description:
      "Bespoke spatial design for premium homes, apartments, and flats. We craft living environments that blend comfort with architectural sophistication.",
    image: "/images/project_villa_ecr.png",
    features: [
      "Custom floor planning",
      "Material consulting",
      "3D visualization",
      "Turnkey execution",
    ],
  },
  {
    id: "02",
    name: "Commercial Interior",
    description:
      "Stunning boutique lobbies, corporate showrooms, and wellness retail layouts that leave lasting impressions on clients and employees alike.",
    image: "/images/project_office_omr.png",
    features: [
      "Brand-aligned spaces",
      "Ergonomic planning",
      "Acoustic solutions",
      "Smart automation",
    ],
  },
  {
    id: "03",
    name: "Modular Kitchen",
    description:
      "Italian-style modular kitchens with high-end marble islands, custom cabinetry, and integrated smart appliance solutions for the modern gourmet.",
    image: "/images/after_kitchen.png",
    features: [
      "Quartz countertops",
      "Soft-close mechanisms",
      "Waterfall edges",
      "Smart storage",
    ],
  },
  {
    id: "04",
    name: "Bedroom Design",
    description:
      "Serene, premium master suites featuring plush linen panels, soft acoustics, and ambient lighting that create the perfect personal retreat.",
    image: "/images/project_penthouse_besant.png",
    features: [
      "Acoustic panels",
      "Custom headboards",
      "Walk-in wardrobes",
      "Ambient lighting",
    ],
  },
  {
    id: "05",
    name: "Living Room",
    description:
      "Double-height luxury lounges with bespoke furniture, natural wood trims, and architectural focal points that define modern living.",
    image: "/images/hero_living_room.png",
    features: [
      "Feature walls",
      "Custom furniture",
      "Entertainment units",
      "Fireplace design",
    ],
  },
  {
    id: "06",
    name: "Office Interior",
    description:
      "Minimalist executive cabins, glass boardrooms, and highly ergonomic workspace setups that boost productivity and reflect corporate excellence.",
    image: "/images/project_office_omr.png",
    features: [
      "Glass partitions",
      "Executive cabins",
      "Collaborative zones",
      "Breakout spaces",
    ],
  },
  {
    id: "07",
    name: "False Ceiling",
    description:
      "Architectural drop ceilings featuring custom indirect profile lighting, cove illumination, and sculptural elements that elevate every room.",
    image: "/images/after_living.png",
    features: [
      "Cove lighting",
      "Profile integration",
      "Acoustic treatment",
      "Sculptural design",
    ],
  },
  {
    id: "08",
    name: "Wardrobe Design",
    description:
      "Floor-to-ceiling glass walk-in closets, sliding shutters, and precision organizer layouts that combine luxury with functionality.",
    image: "/images/project_penthouse_besant.png",
    features: [
      "Walk-in closets",
      "Sliding systems",
      "Internal organizers",
      "LED integration",
    ],
  },
  {
    id: "09",
    name: "Villa Design",
    description:
      "Full architectural interior design encompassing custom foyers, staircases, landscape integration, and holistic spatial planning.",
    image: "/images/project_villa_ecr.png",
    features: [
      "Foyer design",
      "Staircase styling",
      "Landscape integration",
      "Pool areas",
    ],
  },
  {
    id: "10",
    name: "Turnkey Projects",
    description:
      "End-to-end design, execution, material selection, and structural handover. A single point of contact from concept to keys.",
    image: "/images/hero_living_room.png",
    features: [
      "Single point contact",
      "Material sourcing",
      "Quality audits",
      "Staged handover",
    ],
  },
];

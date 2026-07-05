export interface Project {
  id: string;
  slug: string;
  title: string;
  location: string;
  area: string;
  style: string;
  budget: string;
  year: string;
  image: string;
  description: string;
  materials: string[];
  beforeImg: string;
  afterImg: string;
  roomWise: string[];
  category: "residential" | "commercial" | "kitchen";
}

export const projects: Project[] = [
  {
    id: "p1",
    slug: "ivory-villa-ecr",
    title: "The Ivory Villa",
    location: "ECR, Chennai",
    area: "5,200 Sq.Ft.",
    style: "Minimalist Luxury Beige",
    budget: "₹85L - ₹1.2Cr",
    year: "2025",
    image: "/images/project_villa_ecr.png",
    description:
      "An architectural masterpiece built along the East Coast Road, focusing on double-height ceilings, travertine stone walls, warm concealed lighting, and sand-colored luxury linens to create a seamless indoor-outdoor coastal experience.",
    materials: [
      "Calacatta Marble",
      "Limestone Panels",
      "Beige Linens",
      "Brushed Brass Accents",
    ],
    beforeImg: "/images/before_living.png",
    afterImg: "/images/after_living.png",
    roomWise: [
      "Double-Height Foyer",
      "Luxury Lounge",
      "Master Bedroom Suite",
      "Bespoke Dining Area",
    ],
    category: "residential",
  },
  {
    id: "p2",
    slug: "amber-quartz-apartment",
    title: "Amber Quartz Apartment",
    location: "Nungambakkam, Chennai",
    area: "2,800 Sq.Ft.",
    style: "Stone & Walnut Veneer",
    budget: "₹45L - ₹60L",
    year: "2024",
    image: "/images/project_apt_numb.png",
    description:
      "Designed for modern city living, this premium flat features walnut wood wall paneling, modular sliding TV consoles, and quartz custom integrations that balance aesthetics with intelligent storage capabilities.",
    materials: [
      "Amber Quartz",
      "Fluted Walnut Veneer",
      "Italian Leather",
      "Smoked Glass Partition",
    ],
    beforeImg: "/images/before_living.png",
    afterImg: "/images/after_living.png",
    roomWise: [
      "Travertine Accent Lounge",
      "Dining Nook",
      "Open Kitchen Interface",
      "Walk-in Wardrobe",
    ],
    category: "residential",
  },
  {
    id: "p3",
    slug: "obsidian-office-suite",
    title: "Obsidian Office Suite",
    location: "OMR, Chennai",
    area: "4,500 Sq.Ft.",
    style: "Matte Black & Industrial Glass",
    budget: "₹65L - ₹80L",
    year: "2025",
    image: "/images/project_office_omr.png",
    description:
      "A bold corporate interior design for a high-end investment firm, styled with matte black metal profiles, tinted glass walls, linear acoustic ceilings, and floating oak workspaces to foster focused productivity.",
    materials: [
      "Matte Black Steel",
      "Acoustic Oak Panels",
      "Tinted Structural Glass",
      "Premium Epoxy Flooring",
    ],
    beforeImg: "/images/before_living.png",
    afterImg: "/images/after_living.png",
    roomWise: [
      "Executive Boardroom",
      "CEO Suite Lounge",
      "Collaborative Workstations",
      "Breakout Pantry",
    ],
    category: "commercial",
  },
  {
    id: "p4",
    slug: "alabaster-kitchen-adyar",
    title: "The Alabaster Kitchen",
    location: "Adyar, Chennai",
    area: "600 Sq.Ft.",
    style: "Warm White & Gold",
    budget: "₹15L - ₹20L",
    year: "2024",
    image: "/images/project_kitchen_adyar.png",
    description:
      "A bespoke kitchen renovation using high-grade PU finishes, quartz countertops with custom matching waterfall edges, and integrated smart touch cupboards to make gourmet cooking a luxurious ritual.",
    materials: [
      "Calacatta Gold Quartz",
      "Warm White PU Finish",
      "Gold Brass Fittings",
      "Soft-Close Blum Runners",
    ],
    beforeImg: "/images/before_kitchen.png",
    afterImg: "/images/after_kitchen.png",
    roomWise: [
      "Gourmet Island Setup",
      "Pantry Column",
      "Bespoke Breakfast Counter",
      "Wet Kitchen Utility",
    ],
    category: "kitchen",
  },
  {
    id: "p5",
    slug: "sandalwood-penthouse",
    title: "Sandalwood Penthouse",
    location: "Besant Nagar, Chennai",
    area: "3,800 Sq.Ft.",
    style: "Plush Textures & Matte Black",
    budget: "₹75L - ₹90L",
    year: "2025",
    image: "/images/project_penthouse_besant.png",
    description:
      "A multi-level seaside penthouse designed with architectural symmetry, custom leather headboards, integrated profile lighting, and floor-to-ceiling wardrobes that double as acoustic buffers.",
    materials: [
      "Sandalwood Veneer",
      "Plush Bouclé Fabric",
      "Matte Black Aluminum",
      "Clear Mirror Integrations",
    ],
    beforeImg: "/images/before_living.png",
    afterImg: "/images/after_living.png",
    roomWise: [
      "Seaside Living Balcony",
      "Walk-In Wardrobe",
      "Penthouse Master Bedroom",
      "Home Theatre Suite",
    ],
    category: "residential",
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getProjectsByCategory(category: string): Project[] {
  if (category === "all") return projects;
  return projects.filter((p) => p.category === category);
}

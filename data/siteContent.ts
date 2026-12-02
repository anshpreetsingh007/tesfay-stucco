export interface NavLinkItem {
  href: string;
  label: string;
}

export interface PromiseWord {
  text: string;
  accent?: boolean;
}

export interface FactItem {
  title: string;
  subtitle: string;
}

export interface ServiceItem {
  title: string;
  description: string;
}

export interface ValueStep {
  title: string;
  description: string;
  image: string;
}

export interface ProjectSlide {
  number: string;
  title: string;
  description: string;
  image: string;
}

export const IMAGES = {
  logo: "/images/logo.jpg",
  hero: "/images/hero.jpg",
  warehouse: "/images/work-warehouse.jpg",
  commercial: "/images/work-commercial.jpg",
  door: "/images/work-door.jpg",
} as const;

export const NAV_LINKS: NavLinkItem[] = [
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#proj", label: "Projects" },
];

export const HERO_CONTENT = {
  tag: "Calgary stucco contractor",
  headlineTop: "Quality stucco.",
  headlineBottom: "Solid finish.",
  subtitle:
    "Commercial and residential stucco, prepared and finished with care.",
  ctaLabel: "Request a quote",
  ctaHref: "#contact",
  secondaryHeadlineTop: "Built for Alberta weather.",
  secondaryHeadlineBottom: "Finished to last.",
} as const;

export const PROMISE_CONTENT = {
  eyebrow: "Our Craft · Calgary, Alberta",
  pillars: ["Substrate Prep", "Base & Mesh", "Finish Coat"],
  words: [
    { text: "Every" },
    { text: "wall" },
    { text: "is" },
    { text: "a" },
    { text: "promise.", accent: true },
    { text: "We" },
    { text: "prepare" },
    { text: "it," },
    { text: "coat" },
    { text: "it," },
    { text: "and" },
    { text: "finish" },
    { text: "it" },
    { text: "so" },
    { text: "it" },
    { text: "keeps" },
    { text: "looking" },
    { text: "sharp," },
    { text: "season", accent: true },
    { text: "after", accent: true },
    { text: "season.", accent: true },
  ] satisfies PromiseWord[],
};

export const ABOUT_CONTENT = {
  heading: "Stucco done right, from prep to finish.",
  lead: "Tesfay Stucco works on warehouses, commercial buildings and homes across Calgary and area.",
  carouselImages: [
    IMAGES.warehouse,
    IMAGES.commercial,
    IMAGES.door,
    IMAGES.warehouse,
    IMAGES.commercial,
    IMAGES.door,
    IMAGES.warehouse,
    IMAGES.commercial,
    IMAGES.door,
    IMAGES.warehouse,
    IMAGES.commercial,
    IMAGES.door,
    IMAGES.warehouse,
    IMAGES.commercial,
  ],
  facts: [
    { title: "Commercial", subtitle: "Warehouses and multi-unit" },
    { title: "Residential", subtitle: "New builds and re-coats" },
    { title: "Calgary", subtitle: "and surrounding area" },
  ] satisfies FactItem[],
};

export const SERVICES_CONTENT = {
  heading: "Built around your wall.",
  items: [
    {
      title: "Commercial stucco",
      description: "Warehouses, retail and multi-unit buildings.",
    },
    {
      title: "Residential stucco",
      description: "New builds and full re-coats for homes.",
    },
    {
      title: "Repairs and patching",
      description: "Cracks, damage and matched textures.",
    },
    {
      title: "Colour and texture",
      description: "Finishes chosen to suit the building.",
    },
  ] satisfies ServiceItem[],
};

export const VALUES_CONTENT = {
  heading: "Built on care. Driven by quality.",
  items: [
    {
      title: "Prepared surfaces",
      description: "A good finish starts with the wall underneath.",
      image: IMAGES.warehouse,
    },
    {
      title: "Clean lines",
      description: "Sharp edges around doors, windows and joints.",
      image: IMAGES.door,
    },
    {
      title: "Clear communication",
      description: "You know what’s happening and when.",
      image: IMAGES.commercial,
    },
    {
      title: "Weather-ready",
      description: "Finishes chosen to handle Alberta seasons.",
      image: IMAGES.warehouse,
    },
  ] satisfies ValueStep[],
};

export const BEFORE_AFTER_CONTENT = {
  heading: "From sheathing to finish",
  beforeLabel: "In progress",
  afterLabel: "Finished",
  beforeImage: IMAGES.commercial,
  afterImage: IMAGES.warehouse,
} as const;

export const PROJECTS_CONTENT = {
  introHeading: "Built with purpose. Made to last.",
  slides: [
    {
      number: "01",
      title: "Warehouse bays",
      description: "Brown and white stucco across a row of overhead-door bays.",
      image: IMAGES.warehouse,
    },
    {
      number: "02",
      title: "Two-storey commercial building",
      description: "Stucco around the glazing, finished in brown and white.",
      image: IMAGES.commercial,
    },
    {
      number: "03",
      title: "Door surround",
      description: "Clean stucco edges around an overhead door.",
      image: IMAGES.door,
    },
  ] satisfies ProjectSlide[],
};

export const CONTACT_CONTENT = {
  heading: "Ready to finish your wall?",
  ctaLabel: "Request a quote",
  email: "info@example.com",
  backgroundImage: IMAGES.warehouse,
} as const;

export const FOOTER_CONTENT = {
  brand: "Tesfay Stucco Inc",
  tagline: "Quality stucco. Solid finish.",
  pages: [
    { href: "#about", label: "About" },
    { href: "#services", label: "Services" },
    { href: "#proj", label: "Projects" },
  ] satisfies NavLinkItem[],
  location: "Calgary, Alberta",
  copyright: "© 2026 Tesfay Stucco Inc",
} as const;

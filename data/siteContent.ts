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

export type ServiceIconName =
  | "home"
  | "building"
  | "wrench"
  | "palette"
  | "crown";

export interface ServiceItem {
  title: string;
  description: string;
  image: string;
  icon: ServiceIconName;
  href: string;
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
  stuccoBg: "/images/stucco-bg.jpg",
  hero: "/images/hero-twilight.jpg",
  warehouseBays: "/images/hero.jpg",
  workCommercial: "/images/work-commercial.jpg",
  workDoor: "/images/work-door.jpg",
  trowelFinish: "/images/trowel-finish.jpg",
  stuccoTexture: "/images/stucco-texture.jpg",
  sheathingScaffold: "/images/sheathing-scaffold-enhanced.jpg",
  multiunitProgress: "/images/multiunit-progress-enhanced.jpg",
  multiunitFinished: "/images/multiunit-finished-enhanced.jpg",
  multiunitCorner: "/images/multiunit-corner-enhanced.jpg",
  commercialWinter: "/images/commercial-winter-enhanced.jpg",
  retailPlaza: "/images/retail-plaza.jpg",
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
  pillars: [
    "Residential & Commercial",
    "Quality Workmanship",
    "Calgary & Surrounding Areas",
  ],
  primaryCta: {
    label: "Request a Free Quote",
    href: "#contact",
  },
  secondaryCta: {
    label: "Explore Our Services",
    href: "#services",
  },
  words: [
    { text: "Every" },
    { text: "wall" },
    { text: "deserves" },
    { text: "a" },
    { text: "finish", accent: true },
    { text: "that", accent: true },
    { text: "lasts.", accent: true },
  ] satisfies PromiseWord[],
};

export const ABOUT_CONTENT = {
  heading: "Stucco done right, from prep to finish.",
  lead: "Tesfay Stucco works on warehouses, commercial buildings and homes across Calgary and area.",
  carouselImages: [
    IMAGES.retailPlaza,
    IMAGES.multiunitFinished,
    IMAGES.trowelFinish,
    IMAGES.commercialWinter,
    IMAGES.workDoor,
    IMAGES.sheathingScaffold,
    IMAGES.multiunitCorner,
    IMAGES.stuccoTexture,
    IMAGES.workCommercial,
    IMAGES.multiunitProgress,
    IMAGES.warehouseBays,
  ],
  facts: [
    { title: "Commercial", subtitle: "Warehouses and multi-unit" },
    { title: "Residential", subtitle: "New builds and re-coats" },
    { title: "Calgary", subtitle: "and surrounding area" },
  ] satisfies FactItem[],
};

export const SERVICES_CONTENT = {
  headingPrefix: "Our",
  headingAccent: "Services",
  subtitle: "Built around your wall.",
  items: [
    {
      title: "Residential Stucco",
      description: "Beautiful, durable finishes for your home.",
      image: "/images/services/residential.jpg",
      icon: "home",
      href: "#contact",
    },
    {
      title: "Commercial Stucco",
      description: "Professional solutions for businesses.",
      image: "/images/services/commercial.jpg",
      icon: "building",
      href: "#contact",
    },
    {
      title: "Repairs & Patching",
      description: "Restore and protect your stucco.",
      image: "/images/services/repairs.jpg",
      icon: "wrench",
      href: "#contact",
    },
    {
      title: "Colour & Texture Options",
      description: "Endless styles to match your vision.",
      image: "/images/services/colours-textures.jpg",
      icon: "palette",
      href: "#contact",
    },
    {
      title: "Custom Stucco Solutions",
      description: "Tailored to your unique needs.",
      image: "/images/services/custom-trim.jpg",
      icon: "crown",
      href: "#contact",
    },
  ] satisfies ServiceItem[],
};

export const VALUES_CONTENT = {
  heading: "Built on care. Driven by quality.",
  items: [
    {
      title: "Prepared surfaces",
      description: "A good finish starts with the wall underneath.",
      image: IMAGES.sheathingScaffold,
    },
    {
      title: "Clean lines",
      description: "Sharp edges around doors, windows and joints.",
      image: IMAGES.workDoor,
    },
    {
      title: "Hand-finished craft",
      description: "Consistent trowel work from base coat to texture.",
      image: IMAGES.trowelFinish,
    },
    {
      title: "Weather-ready",
      description: "Finishes chosen to handle Alberta seasons.",
      image: IMAGES.stuccoTexture,
    },
  ] satisfies ValueStep[],
};

export const BEFORE_AFTER_CONTENT = {
  heading: "From sheathing to finish",
  beforeLabel: "In progress",
  afterLabel: "Finished",
  beforeImage: IMAGES.multiunitProgress,
  afterImage: IMAGES.multiunitFinished,
} as const;

export const PROJECTS_CONTENT = {
  introHeading: "Built with purpose. Made to last.",
  slides: [
    {
      number: "01",
      title: "Multi-unit residential",
      description:
        "Clean white and charcoal stucco across a four-storey build.",
      image: IMAGES.multiunitCorner,
    },
    {
      number: "02",
      title: "Two-storey commercial centre",
      description:
        "Crisp white, charcoal and terracotta accents built for Calgary winters.",
      image: IMAGES.commercialWinter,
    },
    {
      number: "03",
      title: "Retail plaza facade",
      description:
        "Dark textured stucco columns with sharp architectural reveals.",
      image: IMAGES.retailPlaza,
    },
  ] satisfies ProjectSlide[],
};

export const CONTACT_CONTENT = {
  heading: "Ready to finish your wall?",
  ctaLabel: "Request a quote",
  email: "info@example.com",
  backgroundImage: IMAGES.workCommercial,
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

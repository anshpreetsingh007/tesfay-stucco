export interface NavLinkItem {
  href: string;
  label: string;
}

export interface PromiseWord {
  text: string;
  accent?: boolean;
}

export type ServiceIconName =
  | "home"
  | "building"
  | "wrench"
  | "palette"
  | "crown";

export interface ServiceFeature {
  title: string;
  description: string;
}

export interface ServiceProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ServiceItem {
  slug: string;
  title: string;
  description: string;
  image: string;
  icon: ServiceIconName;
  href: string;
  heroEyebrow: string;
  headlineTop: string;
  headlineAccent: string;
  overview: string;
  highlights: string[];
  featuresHeading: string;
  features: ServiceFeature[];
  processHeading: string;
  process: ServiceProcessStep[];
  idealFor: string[];
  systemNotes: string[];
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
  logo: "/images/logo.png",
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
  { href: "/#footer", label: "About" },
  { href: "/#services", label: "Services" },
  { href: "/#proj", label: "Projects" },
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
};

export const SERVICES_CONTENT = {
  headingPrefix: "Our",
  headingAccent: "Services",
  subtitle: "Built around your wall.",
  items: [
    {
      slug: "residential-stucco",
      title: "Residential Stucco",
      description: "Beautiful, durable finishes for your home.",
      image: "/images/services/residential.jpg",
      icon: "home",
      href: "/services/residential-stucco",
      heroEyebrow: "Residential Exterior Finishes · Calgary",
      headlineTop: "Built for Alberta homes.",
      headlineAccent: "Finished to stand out.",
      overview:
        "From custom infills and estate homes to full exterior re-coats, we prepare every substrate, flash every opening, and trowel crisp acrylic or conventional stucco systems built for Calgary freeze-thaw cycles.",
      highlights: [
        "New Home Construction",
        "Full Exterior Re-Coats",
        "Acrylic & Conventional Systems",
      ],
      featuresHeading: "What is included in our residential scope",
      features: [
        {
          title: "Complete wall preparation",
          description:
            "Building paper or weather-resistive barriers, starter tracks, corner beads, and window flashings installed cleanly before any coat hits the wall.",
        },
        {
          title: "EIFS & continuous insulation",
          description:
            "Optional exterior foam insulation assemblies that boost thermal comfort and curb thermal bridging through cold Alberta winters.",
        },
        {
          title: "Acrylic & traditional systems",
          description:
            "Elastomeric acrylic topcoats for hairline crack resistance and rich colour retention, or classic cement-lime finishes with timeless character.",
        },
        {
          title: "Foundation parging & ties",
          description:
            "Matched concrete foundation parging and clean terminations where stone, wood, soffit, and stucco planes meet.",
        },
      ],
      processHeading: "How we coat a residential home",
      process: [
        {
          step: "01",
          title: "Site walk & substrate check",
          description:
            "We inspect framing, sheathing, moisture exposure, and architectural details to quote the exact assembly your home needs.",
        },
        {
          step: "02",
          title: "Paper, wire lath & trim beads",
          description:
            "Fastened drainage planes, galvanized wire or EPS board, and laser-straight control joints around every window and door.",
        },
        {
          step: "03",
          title: "Reinforced base coat",
          description:
            "High-bond polymer base coat embedded with fibreglass mesh for impact strength and clean shadow reveals.",
        },
        {
          step: "04",
          title: "Hand-troweled finish coat",
          description:
            "Consistent float or knockdown texture applied wall-by-wall in continuous runs, followed by a thorough yard cleanup.",
        },
      ],
      idealFor: [
        "Custom single-family homes and inner-city infills",
        "Older stucco homes needing a fresh acrylic re-coat",
        "Acreages and garages in Calgary, Airdrie, Cochrane, and Okotoks",
        "Siding-to-stucco exterior conversions",
      ],
      systemNotes: [
        "Available in fine sand-float, medium acrylic, dash, and lace/knockdown",
        "Crack-bridging elastomeric finish coat upgrades for south/west elevations",
        "Clean masking of windows, brick, decks, and landscaping throughout the build",
      ],
    },
    {
      slug: "commercial-stucco",
      title: "Commercial Stucco",
      description: "Professional solutions for businesses.",
      image: "/images/services/commercial.jpg",
      icon: "building",
      href: "/services/commercial-stucco",
      heroEyebrow: "Commercial & Multi-Unit Envelope · Calgary",
      headlineTop: "Clean commercial facades.",
      headlineAccent: "Delivered on schedule.",
      overview:
        "We partner with general contractors, developers, and property managers across Calgary for retail plazas, office buildings, warehouses, and multi-unit residential complexes that demand consistent lines at scale.",
      highlights: [
        "Multi-Unit & Mid-Rise",
        "Retail Plazas & Offices",
        "Warehouses & Industrial Bays",
      ],
      featuresHeading: "Commercial capabilities",
      features: [
        {
          title: "High-production scaffolding & lifts",
          description:
            "Coordinated staging across multi-elevation facades so base coats and finish runs stay uniform without lap marks.",
        },
        {
          title: "Architectural reveals & bands",
          description:
            "Crisp horizontal control joints, contrasting accent panels, and clean transitions to storefront glazing, metal cladding, and masonry.",
        },
        {
          title: "Schedule & GC coordination",
          description:
            "Clear communication with site superintendents, inspection milestones, and safety-first staging alongside other exterior trades.",
        },
        {
          title: "Durable EIFS & stucco assemblies",
          description:
            "High-impact mesh zones at ground level and durable acrylic finishes built to handle high traffic and prairie wind.",
        },
      ],
      processHeading: "Our commercial workflow",
      process: [
        {
          step: "01",
          title: "Drawings & scope takeoff",
          description:
            "Detailed elevation breakdown covering sq. ft. pricing, reveal profiles, colour splits, and scaffold sequencing.",
        },
        {
          step: "02",
          title: "Substrate, WRB & insulation",
          description:
            "Precision attachment of air/moisture barriers, EPS insulation boards, and heavy-duty starter beads.",
        },
        {
          step: "03",
          title: "Impact mesh & base levelling",
          description:
            "Straight-edged base planes and reinforced entry corners designed for commercial wear and tear.",
        },
        {
          step: "04",
          title: "Uniform finish & sign-off",
          description:
            "Multi-crew finish application for zero batch seams, followed by deficiency walk and handover.",
        },
      ],
      idealFor: [
        "Multi-family townhomes, condos, and four-storey apartments",
        "Strip malls, medical offices, and mixed-use retail buildings",
        "Industrial bays, tilt-up accents, and parapet upgrades",
        "Commercial facade refreshes and tenant branding updates",
      ],
      systemNotes: [
        "High-impact double-mesh options available at grade and loading bays",
        "Supports multi-colour elevation splits and architectural V-grooves",
        "Cold-weather hoarding and heated curing options for shoulder-season builds",
      ],
    },
    {
      slug: "repairs-patching",
      title: "Repairs & Patching",
      description: "Restore and protect your stucco.",
      image: "/images/services/repairs.jpg",
      icon: "wrench",
      href: "/services/repairs-patching",
      heroEyebrow: "Stucco Restoration & Parging · Calgary",
      headlineTop: "Invisible repairs.",
      headlineAccent: "Lasting wall protection.",
      overview:
        "Hail damage, settlement cracks, water intrusion, or utility penetrations left unsealed quickly turn into expensive structural rot. We cut out failed areas, rebuild the moisture barrier and lath, and feather matched textures seamlessly.",
      highlights: [
        "Hail & Impact Damage",
        "Crack & Moisture Repair",
        "Custom Texture & Colour Match",
      ],
      featuresHeading: "What our repair service solves",
      features: [
        {
          title: "Root-cause moisture diagnosis",
          description:
            "We check beyond the visible crack for soft sheathing, missing kick-out flashing, or failed caulking before closing the wall.",
        },
        {
          title: "Cut-out & structural lath tie-in",
          description:
            "Damaged stucco is cleanly cut back, building paper overlapped properly, and new wire lath or EPS integrated with fibreglass mesh.",
        },
        {
          title: "Precision texture feathering",
          description:
            "Our trowels match aggregate size, knockdown profile, or dash pattern so the repair blends naturally into the surrounding elevation.",
        },
        {
          title: "Window & utility cutouts",
          description:
            "Clean stucco patching after new doors, windows, AC lines, hose bibs, or electrical panel upgrades.",
        },
      ],
      processHeading: "How we handle every repair",
      process: [
        {
          step: "01",
          title: "Damage assessment",
          description:
            "On-site look at cracks, bulging, hail pockmarks, or wet spots to define a clean patch scope.",
        },
        {
          step: "02",
          title: "Clean removal & weatherproofing",
          description:
            "Remove loose stucco, repair any compromised sheathing, and lap new moisture paper and metal lath.",
        },
        {
          step: "03",
          title: "Flush base coat",
          description:
            "Level the patch plane to match adjacent stucco thickness and lock edges with alkali-resistant mesh.",
        },
        {
          step: "04",
          title: "Matched texture & seal",
          description:
            "Match your finish texture and tint — or apply a clean corner-to-corner acrylic overcoat for seamless uniformity.",
        },
      ],
      idealFor: [
        "Hail-dented exterior walls and insurance claims in Calgary",
        "Post-renovation patches around new windows or patio doors",
        "Cracked foundation parging and spalling near driveways or steps",
        "Faded or chalky elevations needing sealing and elastomeric paint",
      ],
      systemNotes: [
        "Feather-edge blending techniques minimize visible patch lines",
        "Custom colour matching and full-elevation refresh coats available",
        "Includes polyurethane sealant inspection around adjacent wall penetrations",
      ],
    },
    {
      slug: "colour-texture-options",
      title: "Colour & Texture Options",
      description: "Endless styles to match your vision.",
      image: "/images/services/colours-textures.jpg",
      icon: "palette",
      href: "/services/colour-texture-options",
      heroEyebrow: "Architectural Finishes & Swatches · Calgary",
      headlineTop: "Textures you can feel.",
      headlineAccent: "Colours built not to fade.",
      overview:
        "Stucco finishes shape how light hits your entire building. We help homeowners, designers, and builders pair the right aggregate size, trowel texture, and UV-stable pigment with stone, brick, and Hardie accents.",
      highlights: [
        "Fine Sand-Float to Lace",
        "Custom Pigmented Acrylics",
        "On-Site Sample Boards",
      ],
      featuresHeading: "Popular textures & finish choices",
      features: [
        {
          title: "Fine sand-float (Smooth Sand)",
          description:
            "Clean, contemporary, tight-grain finish ideal for modern infills and sharp geometric commercial facades.",
        },
        {
          title: "Knockdown & California lace",
          description:
            "Warm dimensional shadow texture created by spraying and lightly troweling back the peaks for depth and forgiving maintenance.",
        },
        {
          title: "Medium dash & traditional rough",
          description:
            "Classic textured prairie look with high durability and rich character on heritage homes and estate elevations.",
        },
        {
          title: "Integral UV-stable colour",
          description:
            "Colour mixed directly through the finish coat so chips don't flash white, paired with UV-resistant pigments suited to bright Calgary sun.",
        },
      ],
      processHeading: "Choosing your finish with confidence",
      process: [
        {
          step: "01",
          title: "Curb-appeal pairing",
          description:
            "Review architectural renderings or exterior materials — roof shingle, stone, black windows, wood soffits — to narrow tones.",
        },
        {
          step: "02",
          title: "Real sample boards",
          description:
            "View actual troweled stucco boards outdoors in natural daylight rather than guessing from tiny paper chips.",
        },
        {
          step: "03",
          title: "Elevation & reveal mapping",
          description:
            "Decide where accent colours, darker charcoals, or smooth feature bands create maximum architectural contrast.",
        },
        {
          step: "04",
          title: "Batch-consistent application",
          description:
            "Tinted batches are boxed and applied evenly so colour and aggregate grain stay consistent wall to wall.",
        },
      ],
      idealFor: [
        "New builds choosing multi-tone modern stucco palettes",
        "Exterior refreshes updating dated beige or pink dash stucco",
        "Commercial brand colours matched to corporate exterior specs",
        "Projects pairing smooth sand feature walls with textured main bodies",
      ],
      systemNotes: [
        "Custom tint matching available across leading North American stucco colour decks",
        "Elastomeric breathable options protect against sun fading and wind-driven rain",
        "Low-dirt-pickup acrylic formulations stay cleaner near busy roads",
      ],
    },
    {
      slug: "custom-stucco-solutions",
      title: "Custom Stucco Solutions",
      description: "Tailored to your unique needs.",
      image: "/images/services/custom-trim.jpg",
      icon: "crown",
      href: "/services/custom-stucco-solutions",
      heroEyebrow: "Architectural Detailing & Custom Mouldings · Calgary",
      headlineTop: "Bespoke trims, reveals",
      headlineAccent: "& architectural profiles.",
      overview:
        "Great architecture lives in the crisp edges around windows, cornices, recessed channels, and entry columns. We fabricate and install custom foam mouldings, smooth feature bands, and tailored stucco transitions.",
      highlights: [
        "Custom Window Trim & Cornices",
        "Architectural Reveals & Channels",
        "Feature Walls & Entry Columns",
      ],
      featuresHeading: "Custom detailing we craft on site",
      features: [
        {
          title: "Window surrounds & sills",
          description:
            "Custom-cut sloped window sills, keystones, and clean perimeter build-outs mesh-wrapped for crisp rain shedding and curb appeal.",
        },
        {
          title: "Architectural reveals & grooves",
          description:
            "Recessed horizontal and vertical reveal channels that break up large modern walls with clean shadow lines.",
        },
        {
          title: "Belly bands & cornice mouldings",
          description:
            "Continuous decorative bands dividing storeys, rooflines, or material transitions between stone wainscoting and upper stucco.",
        },
        {
          title: "Custom columns, arches & chimneys",
          description:
            "Tailored stucco wraps for curved entryways, porch pillars, outdoor kitchens, and chimney chases.",
        },
      ],
      processHeading: "From architectural detail to finished trim",
      process: [
        {
          step: "01",
          title: "Detail & profile planning",
          description:
            "Confirm profile depths, sill slopes, reveal widths, and alignment with window mullions and roof fascias.",
        },
        {
          step: "02",
          title: "Precision profile installation",
          description:
            "Adhere and square CNC-cut EPS trim profiles and recessed reveal tracks using laser levels across elevations.",
        },
        {
          step: "03",
          title: "Wrapped mesh reinforcement",
          description:
            "Wrap every profile corner, mitre joint, and sill return in base coat and overlap mesh to prevent corner cracking.",
        },
        {
          step: "04",
          title: "Contrasting or tone-on-tone finish",
          description:
            "Finish trims ultra-smooth or colour-contrasted for clean, museum-sharp architectural lines.",
        },
      ],
      idealFor: [
        "Luxury custom homes with architectural reveals or recessed LED channels",
        "Classic residences adding window trim surrounds and cornice bands",
        "Feature entry walls, curved stairwells, and chimney chases",
        "Mixed-material exteriors uniting stucco, metal, and natural stone",
      ],
      systemNotes: [
        "Sloped top sills shed snowmelt and water away from the trim face",
        "Supports contrasting smooth trim against textured field stucco",
        "Built with closed-cell foam cores wrapped in polymer-modified cement base coat",
      ],
    },
  ] satisfies ServiceItem[],
};

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES_CONTENT.items.find((item) => item.slug === slug);
}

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

export const FAQ_CONTENT = {
  eyebrow: "Common Questions",
  headingPrefix: "Stucco",
  headingAccent: "answers.",
  subtitle: "What Calgary homeowners and builders ask before starting.",
  items: [
    {
      question: "Acrylic vs. conventional stucco — which holds up better in Calgary?",
      answer:
        "Both perform well when the drainage plane and base coat are installed properly. Elastomeric acrylic finishes offer superior hairline-crack flexibility and UV colour stability through rapid Calgary chinook freeze-thaw swings, while traditional cement stucco delivers classic texture and rock-hard surface durability.",
    },
    {
      question: "Can you install or repair stucco during colder shoulder months?",
      answer:
        "Yes. When overnight lows drop below curing temperatures, we hoard and heat active elevations with insulated tarps so adhesives, base coats, and finish textures cure to full manufacturer strength.",
    },
    {
      question: "Will a stucco patch or hail repair match my existing wall?",
      answer:
        "We carefully match aggregate size, float or knockdown pattern, and tint pigment on every repair. Where years of sun exposure have weathered the original wall, we also offer seamless corner-to-corner acrylic overcoats.",
    },
    {
      question: "What areas outside Calgary do you serve?",
      answer:
        "Along with residential and commercial projects across Calgary, our crews regularly service Airdrie, Cochrane, Okotoks, Chestermere, and nearby acreages.",
    },
  ] satisfies FaqItem[],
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
  serviceAreas: "Calgary · Airdrie · Cochrane · Okotoks · Chestermere",
  pages: [
    { href: "/#footer", label: "About" },
    { href: "/#services", label: "Services" },
    { href: "/#proj", label: "Projects" },
    { href: "/#faq", label: "FAQ" },
    { href: "/#contact", label: "Request a quote" },
  ] satisfies NavLinkItem[],
  location: "Calgary, Alberta",
  copyright: "© 2026 Tesfay Stucco Inc",
} as const;

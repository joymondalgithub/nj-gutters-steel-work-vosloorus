export type ServiceSlug =
  | "gutters"
  | "paving"
  | "carports"
  | "gamazine-installation"
  | "painting"
  | "aluminum-door"
  | "baglars"
  | "gates-motors-installation"
  | "gates-installation";

export type ProjectCategory =
  | "Gutters"
  | "Paving"
  | "Carports"
  | "Gamazine & Painting"
  | "Aluminum & Baglars"
  | "Gates & Motors";

export type ServiceLocation =
  | "Vosloorus"
  | "Surrounding Areas";

export interface ManagedImage {
  /** Fallback image used if the primary local asset fails to load. */
  url: string;
  /** Primary local image asset path in public/images/. */
  localPath: string;
  alt: string;
  /** Optional Tailwind object-position class for edge-to-edge focal alignment */
  objectPosition?: string;
  /** Natural aspect ratio class matching the image dimensions */
  aspectClass?: string;
}

export interface FaqItem {
  id: string;
  category:
    | "General & Quotes"
    | "Gutters, Paving & Carports"
    | "Gamazine, Painting & Aluminum"
    | "Baglars & Gate Automation";
  question: string;
  /** Direct, concise answer shown immediately */
  leadAnswer: string;
  /** Supporting context and Vosloorus details */
  details: string;
}

export interface ServiceProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface ServiceItem {
  slug: ServiceSlug;
  title: string;
  shortTitle: string;
  projectCategory: ProjectCategory;
  tagline: string;
  summary: string;
  description: string;
  timeline: string;
  priceRangeHint: string;
  estimatorBaseMin: number;
  estimatorBaseMax: number;
  image: ManagedImage;
  deliverables: string[];
  idealFor: string[];
  processSteps: ServiceProcessStep[];
  faqs: FaqItem[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: ProjectCategory;
  serviceSlug: ServiceSlug;
  location: ServiceLocation;
  year: string;
  sqftOrScale: string;
  duration: string;
  scopeSummary: string;
  challenge: string;
  craftsmanshipSolution: string;
  highlights: string[];
  image: ManagedImage;
}

export interface BeforeAfterItem {
  id: string;
  title: string;
  location: ServiceLocation;
  category: string;
  serviceSlug: ServiceSlug;
  summary: string;
  beforeLabel: string;
  afterLabel: string;
  scopeHighlights: string[];
  beforeImage: ManagedImage;
  afterImage: ManagedImage;
}

export interface ServiceAreaItem {
  id: string;
  city: string;
  state: string;
  region: string;
  isHeadquarters?: boolean;
  headline: string;
  description: string;
  localFocus: string;
  popularProjects: string[];
  serviceCities: ServiceLocation[];
  image: ManagedImage;
}

export const ADDRESS = {
  street: "Vosloorus",
  city: "Vosloorus",
  state: "Gauteng",
  postalCode: "1475",
  country: "South Africa",
  full: "Vosloorus (and surrounding areas), Gauteng, South Africa",
  short: "Vosloorus (and surrounding areas)",
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Vosloorus+Gauteng+South+Africa",
  directionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=Vosloorus,Gauteng,South+Africa",
  googleMapsEmbedUrl:
    "https://maps.google.com/maps?q=Vosloorus,Gauteng,South+Africa&t=&z=12&ie=UTF8&iwloc=&output=embed",
} as const;

export const SERVICE_REGION = {
  label: "Vosloorus & Surrounding Areas",
} as const;

export const SITE_INFO = {
  name: "N.J Gutters and steel work",
  shortName: "N.J Gutters and steel work",
  monogram: "NJ",
  tagline: "Expert Gutters, Steel Fabrication & Property Maintenance in Vosloorus",
  logoUrl: "/images/nj-mark.svg",
  phoneDisplay: "0685330689",
  phoneInternational: "0685330689",
  phoneHref: "tel:0685330689",
  phoneSchema: "0685330689",
  whatsappNumber: "27685330689",
  licenseBadge: "Vosloorus & Surrounding Areas",
  leaderName: "N.J Gutters and steel work",
  leaderTitle: "Vosloorus (and surrounding areas)",
  freeEstimatesOffer: "FREE QUOTES",
  bilingualTagline: "Expert Gutters, Steel Fabrication & Property Maintenance",
  bilingualShort: "Vosloorus • Fast Response",
  address: ADDRESS,
  serviceRegion: SERVICE_REGION,
} as const;

export function buildWhatsAppHref(message: string): string {
  return `https://wa.me/${SITE_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const SITE_MEDIA = {
  hero: {
    url: "/images/hero-gutters-steel.jpg",
    localPath: "/images/hero-gutters-steel.jpg",
    alt: "Expert gutters, steel fabrication, and property maintenance in Vosloorus by N.J Gutters and steel work",
  },
  aboutTeamBanner: {
    url: "/images/about-steel-work.jpg",
    localPath: "/images/about-steel-work.jpg",
    alt: "Quality steel work, gutters, carports, and property installation in Vosloorus",
    aspectClass: "aspect-video",
  },
} as const;

export const TRUST_HIGHLIGHTS = [
  {
    label: "Primary Service Area",
    value: "Vosloorus",
    detail: "Serving Vosloorus and surrounding areas",
  },
  {
    label: "On-Site Consultations",
    value: "FREE QUOTES",
    detail: "Clear written scope with zero obligation",
  },
  {
    label: "Direct Contact",
    value: "0685330689",
    detail: "Call or WhatsApp for fast scheduling",
  },
  {
    label: "Full-Scope Craft",
    value: "9 Core Specialties",
    detail: "Gutters, Paving, Carports, Gamazine, Painting, Aluminum, Baglars & Gates",
  },
] as const;

export const SERVICES: ServiceItem[] = [
  {
    slug: "gutters",
    title: "Gutters",
    shortTitle: "Gutters",
    projectCategory: "Gutters",
    tagline: "Seamless and durable gutter installation, repairs, and rainwater drainage in Vosloorus.",
    summary:
      "Weather-resistant residential and commercial gutters, downpipes, fascia alignment, and leak-free rainwater management across Vosloorus and surrounding areas.",
    description:
      "Protect your walls and foundation from stormwater damage. N.J Gutters and steel work supplies and installs strong, properly sloped gutters and downpipes tailored to your roofline in Vosloorus.",
    timeline: "1 – 3 Days (Scope Dependent)",
    priceRangeHint: "Free On-Site Quote",
    estimatorBaseMin: 2500,
    estimatorBaseMax: 14000,
    image: {
      url: "/images/services/gutters.jpg",
      localPath: "/images/services/gutters.jpg",
      alt: "Professional gutter installation and roofline drainage in Vosloorus",
      objectPosition: "object-center",
      aspectClass: "aspect-[4/3]",
    },
    deliverables: [
      "Full roof gutter supply and precision installation",
      "Downpipes, bends, and stormwater runoff routing",
      "Fascia board checks and bracket reinforcement",
      "Leak sealing and replacement of rusted sections",
      "Clean site handover and water-flow testing",
    ],
    idealFor: [
      "New homes and extensions in Vosloorus",
      "Replacing leaking, sagging, or rusted gutters",
      "Protecting exterior gamazine and painted walls from rain splashback",
    ],
    processSteps: [
      {
        step: "01",
        title: "Free On-Site Roofline Check",
        description:
          "We measure your eaves and plan downpipe placement in Vosloorus or surrounding areas.",
      },
      {
        step: "02",
        title: "Written Quote & Material Plan",
        description:
          "You receive a clear quote covering gutter profiles, brackets, and timeline.",
      },
      {
        step: "03",
        title: "Precision Slope Installation",
        description:
          "Our team mounts brackets securely and seals every joint for smooth drainage.",
      },
      {
        step: "04",
        title: "Flow Test & Handover",
        description:
          "We test drainage and leave your property clean and ready for heavy rain.",
      },
    ],
    faqs: [
      {
        id: "gutters-1",
        category: "Gutters, Paving & Carports",
        question: "Do you handle both new gutter installations and gutter repairs?",
        leadAnswer:
          "Yes—we install full gutter systems as well as repair or replace damaged sections and downpipes in Vosloorus.",
        details:
          "Call 0685330689 for a free on-site assessment and written quote.",
      },
    ],
  },
  {
    slug: "paving",
    title: "Paving",
    shortTitle: "Paving",
    projectCategory: "Paving",
    tagline: "Durable driveway, yard, walkway, and patio paving built on compacted foundations.",
    summary:
      "Clean interlocking brick paving, driveway paving, walkways, and yard surfacing with proper ground compaction and drainage levels.",
    description:
      "Upgrade your yard or driveway with neat, long-lasting paving. We excavate, compact the base layer, set edge restraints, and lay pavers with crisp lines and proper runoff slope.",
    timeline: "2 – 6 Days",
    priceRangeHint: "Free On-Site Quote",
    estimatorBaseMin: 4500,
    estimatorBaseMax: 28000,
    image: {
      url: "/images/services/paving.jpg",
      localPath: "/images/services/paving.jpg",
      alt: "Clean driveway and yard paving installation in Vosloorus",
      objectPosition: "object-center",
      aspectClass: "aspect-[4/3]",
    },
    deliverables: [
      "Ground clearing, leveling, and base compaction",
      "Interlocking brick, cobble, or bevel paving installation",
      "Driveway, walkway, and carport floor paving",
      "Cement kerbing and edge locking",
      "Sand sweeping and final compaction",
    ],
    idealFor: [
      "Muddy or uneven yards needing clean, low-maintenance surfacing",
      "Driveways and under-carport parking bays",
      "Walkways around the house and gate entrances",
    ],
    processSteps: [
      {
        step: "01",
        title: "Site Measurement & Quote",
        description:
          "We measure square meters, check drainage slope, and confirm paver style.",
      },
      {
        step: "02",
        title: "Excavation & Base Compaction",
        description:
          "Prepare and compact the sub-base so pavers stay level without sinking.",
      },
      {
        step: "03",
        title: "Paver Laying & Cutting",
        description:
          "Lay pavers in your chosen pattern with tight joints and clean edge cuts.",
      },
      {
        step: "04",
        title: "Grouting Sand & Clean-Up",
        description:
          "Brush in jointing sand, compact, and sweep the yard clean.",
      },
    ],
    faqs: [
      {
        id: "paving-1",
        category: "Gutters, Paving & Carports",
        question: "How do you prevent paving from sinking over time?",
        leadAnswer:
          "We excavate soft topsoil, compact the sub-base properly, and lock edges with concrete kerbing.",
        details:
          "Proper drainage slope also prevents standing water from weakening the base.",
      },
    ],
  },
  {
    slug: "carports",
    title: "Carports",
    shortTitle: "Carports",
    projectCategory: "Carports",
    tagline: "Custom steel carports, shade structures, and covered parking built for strength.",
    summary:
      "Heavy-duty steel-frame carports, IBR/corrugated roof sheeting, single or double bays, and neat gutter integration.",
    description:
      "Protect your vehicles from hail, sun, and rain with a custom steel carport fabricated and installed by N.J Gutters and steel work. Built with solid steel posts, welded trusses, and durable roof sheeting.",
    timeline: "2 – 5 Days",
    priceRangeHint: "Free On-Site Quote",
    estimatorBaseMin: 6500,
    estimatorBaseMax: 32000,
    image: {
      url: "/images/services/carports.jpg",
      localPath: "/images/services/carports.jpg",
      alt: "Custom steel carport fabrication and installation in Vosloorus",
      objectPosition: "object-center",
      aspectClass: "aspect-[4/3]",
    },
    deliverables: [
      "Heavy-duty steel posts concreted into solid footings",
      "Welded steel trusses and purlins",
      "IBR or corrugated galvanized/chromadek roof sheeting",
      "Optional gutter and downpipe integration",
      "Anti-rust primer and protective steel paint finish",
    ],
    idealFor: [
      "Single, double, or tandem vehicle parking in Vosloorus",
      "Covered patio or entertainment extensions",
      "Businesses needing shaded staff or customer parking",
    ],
    processSteps: [
      {
        step: "01",
        title: "Bay Sizing & Free Quote",
        description:
          "We measure your parking area and confirm height, span, and roof style.",
      },
      {
        step: "02",
        title: "Steel Fabrication & Footings",
        description:
          "Cut and weld steel frames and set upright posts in concrete footings.",
      },
      {
        step: "03",
        title: "Roof Sheeting & Flashing",
        description:
          "Fasten roof sheets securely with waterproof washers and neat fascia trim.",
      },
      {
        step: "04",
        title: "Paint Touch-Up & Inspection",
        description:
          "Seal welds, finish paint coats, and inspect structural stability.",
      },
    ],
    faqs: [
      {
        id: "carports-1",
        category: "Gutters, Paving & Carports",
        question: "Can you add gutters onto a new or existing carport?",
        leadAnswer:
          "Yes—we fabricate carports and install matching gutters and downpipes in one seamless job.",
        details:
          "This keeps rainwater off your paving and away from adjacent walls.",
      },
    ],
  },
  {
    slug: "gamazine-installation",
    title: "Gamazine installation",
    shortTitle: "Gamazine",
    projectCategory: "Gamazine & Painting",
    tagline: "Textured, weather-resistant gamazine wall coatings for interiors and exteriors.",
    summary:
      "Clean surface preparation, primer application, and seamless troweled gamazine wall finishes for boundary walls, exteriors, and feature rooms.",
    description:
      "Gamazine gives walls a rich, stone-textured finish that resists cracking, fading, and moisture. Our team prepares walls thoroughly and applies even, durable gamazine coats across Vosloorus.",
    timeline: "2 – 5 Days",
    priceRangeHint: "Free On-Site Quote",
    estimatorBaseMin: 3500,
    estimatorBaseMax: 22000,
    image: {
      url: "/images/services/gamazine.jpg",
      localPath: "/images/services/gamazine.jpg",
      alt: "Professional gamazine wall coating installation in Vosloorus",
      objectPosition: "object-center",
      aspectClass: "aspect-[4/3]",
    },
    deliverables: [
      "Wall cleaning, crack filling, and loose-paint scraping",
      "Bonding primer coat for strong adhesion",
      "Uniform troweled gamazine application (interior or exterior)",
      "Crisp edge masking around windows, doors, and trim",
      "Full site protection and clean-up",
    ],
    idealFor: [
      "Exterior house walls and boundary walls in Vosloorus",
      "Feature walls in living rooms and passageways",
      "Upgrading weathered plaster to a low-maintenance finish",
    ],
    processSteps: [
      {
        step: "01",
        title: "Wall Inspection & Color Choice",
        description:
          "We measure wall area, check plaster condition, and confirm your gamazine shade.",
      },
      {
        step: "02",
        title: "Prep & Bonding Primer",
        description:
          "Repair cracks, mask windows and paving, and roll on bonding primer.",
      },
      {
        step: "03",
        title: "Gamazine Trowel Application",
        description:
          "Apply gamazine evenly across full wall sections for consistent texture.",
      },
      {
        step: "04",
        title: "Unmasking & Final Check",
        description:
          "Remove masking tape cleanly and inspect every wall in natural light.",
      },
    ],
    faqs: [
      {
        id: "gamazine-1",
        category: "Gamazine, Painting & Aluminum",
        question: "Is gamazine good for exterior walls and boundary walls?",
        leadAnswer:
          "Yes—gamazine is highly durable, weather-resistant, and hides minor plaster imperfections.",
        details:
          "With proper priming and gutter drainage, it stays looking fresh for years.",
      },
    ],
  },
  {
    slug: "painting",
    title: "Painting",
    shortTitle: "Painting",
    projectCategory: "Gamazine & Painting",
    tagline: "Crisp interior and exterior painting with thorough prep and durable finishes.",
    summary:
      "Interior walls, ceilings, boundary walls, steel structures, and exterior facades painted with thorough prep, crack filling, and weather-resistant coatings.",
    description:
      "A lasting paint job starts with proper preparation. We wash, scrape, fill cracks, prime, and apply even coats of quality interior or exterior paint for sharp lines and lasting protection in Vosloorus.",
    timeline: "2 – 6 Days",
    priceRangeHint: "Free On-Site Quote",
    estimatorBaseMin: 2000,
    estimatorBaseMax: 15000,
    image: {
      url: "/images/services/painting.jpg",
      localPath: "/images/services/painting.jpg",
      alt: "Interior and exterior house painting preparation in Vosloorus",
      objectPosition: "object-center",
      aspectClass: "aspect-[4/3]",
    },
    deliverables: [
      "Interior walls, ceilings, doors, and trim",
      "Exterior walls, boundary walls, fascia, and steelwork",
      "Crack filling, sanding, scraping, and primer",
      "Weatherproof exterior coatings and washable interior paint",
      "Drop-sheet protection for floors and paving",
    ],
    idealFor: [
      "Refreshing interiors and exteriors in Vosloorus",
      "Protecting sun-exposed walls and steel structures",
      "Pairing with gamazine or gutter installations",
    ],
    processSteps: [
      {
        step: "01",
        title: "Surface Walkthrough & Quote",
        description:
          "We inspect wall conditions, note repairs, and provide a free written quote.",
      },
      {
        step: "02",
        title: "Masking, Patching & Priming",
        description:
          "Protect floors, fill cracks and holes, sand smooth, and spot-prime.",
      },
      {
        step: "03",
        title: "Finish Coats",
        description:
          "Cut sharp ceiling and trim lines and apply uniform finish coats.",
      },
      {
        step: "04",
        title: "Clean-Up & Walkthrough",
        description:
          "Remove masking, clean up, and inspect every surface with you.",
      },
    ],
    faqs: [
      {
        id: "paint-1",
        category: "Gamazine, Painting & Aluminum",
        question: "Do you paint both houses and steel structures like gates and carports?",
        leadAnswer:
          "Yes—we handle interior/exterior house painting as well as anti-rust steel painting.",
        details:
          "Call 0685330689 for a free on-site quote in Vosloorus.",
      },
    ],
  },
  {
    slug: "aluminum-door",
    title: "Aluminum door",
    shortTitle: "Aluminum Door",
    projectCategory: "Aluminum & Baglars",
    tagline: "Modern, weather-sealed aluminum doors and sliding/hinged installations.",
    summary:
      "Supply and installation of sleek aluminum front doors, sliding patio doors, and pivot or hinged doors with neat plastering and weatherproofing.",
    description:
      "Upgrade your home's entrance and security with low-maintenance aluminum doors. We measure accurately, fit frames plumb and level, seal against drafts and rain, and ensure smooth locking hardware.",
    timeline: "1 – 3 Days",
    priceRangeHint: "Free On-Site Quote",
    estimatorBaseMin: 3500,
    estimatorBaseMax: 18000,
    image: {
      url: "/images/services/aluminum-door.jpg",
      localPath: "/images/services/aluminum-door.jpg",
      alt: "Modern aluminum door installation in Vosloorus",
      objectPosition: "object-center",
      aspectClass: "aspect-[4/3]",
    },
    deliverables: [
      "Accurate opening measurement and frame sizing",
      "Hinged, sliding, or double aluminum door installation",
      "Weatherproof silicone sealing and threshold alignment",
      "Lockset, handle, and roller adjustment",
      "Plaster touch-up around newly fitted frames",
    ],
    idealFor: [
      "Replacing warped wooden doors with modern aluminum",
      "Patio and lounge sliding door installations",
      "New room or garage access doors",
    ],
    processSteps: [
      {
        step: "01",
        title: "Opening Measurement",
        description:
          "We measure your doorway and confirm door style, glass, and frame finish.",
      },
      {
        step: "02",
        title: "Old Frame Removal (If Needed)",
        description:
          "Carefully remove existing frame without damaging surrounding brickwork.",
      },
      {
        step: "03",
        title: "Plumb Frame & Door Fitting",
        description:
          "Anchor the aluminum frame squarely, hang the door, and test latches.",
      },
      {
        step: "04",
        title: "Sealing & Handover",
        description:
          "Apply exterior weatherproofing sealant and verify smooth operation.",
      },
    ],
    faqs: [
      {
        id: "aluminum-1",
        category: "Gamazine, Painting & Aluminum",
        question: "Do you fit aluminum doors into existing brick openings?",
        leadAnswer:
          "Yes—we remove old frames if needed, fit the new aluminum door plumb, and seal the edges neatly.",
        details:
          "We also pair aluminum doors with custom security gates and baglars.",
      },
    ],
  },
  {
    slug: "baglars",
    title: "Baglars",
    shortTitle: "Baglars",
    projectCategory: "Aluminum & Baglars",
    tagline: "Strong custom steel burglar bars (baglars) for windows and doors.",
    summary:
      "Custom-measured, welded steel burglar bars (baglars) for residential and business windows and doors—built for security and neat appearance.",
    description:
      "Secure your property without sacrificing neat curb appeal. N.J Gutters and steel work fabricates and installs strong steel baglars tailored to your window and door dimensions in Vosloorus.",
    timeline: "1 – 3 Days",
    priceRangeHint: "Free On-Site Quote",
    estimatorBaseMin: 1800,
    estimatorBaseMax: 12000,
    image: {
      url: "/images/about-steel-work.jpg",
      localPath: "/images/about-steel-work.jpg",
      alt: "Custom welded steel baglars and security bars in Vosloorus",
      objectPosition: "object-center",
      aspectClass: "aspect-video",
    },
    deliverables: [
      "Custom window and door measurements",
      "Heavy-duty welded steel bar fabrication",
      "Tamper-resistant mounting into brick or steel frames",
      "Anti-rust primer and finish paint in your chosen color",
      "Clean, rattle-free installation",
    ],
    idealFor: [
      "Securing ground-floor windows and sliding doors",
      "New home builds and rental properties in Vosloorus",
      "Matching baglar designs across the whole house",
    ],
    processSteps: [
      {
        step: "01",
        title: "Window & Door Survey",
        description:
          "We measure every opening and agree on bar pattern and spacing.",
      },
      {
        step: "02",
        title: "Steel Cutting & Welding",
        description:
          "Fabricate each baglar unit to exact size with clean, strong welds.",
      },
      {
        step: "03",
        title: "Primer & Paint",
        description:
          "Coat steel with rust-inhibiting primer and durable topcoat.",
      },
      {
        step: "04",
        title: "Secure Anchor Installation",
        description:
          "Fasten securely into masonry or frames and test window opening clearance.",
      },
    ],
    faqs: [
      {
        id: "baglars-1",
        category: "Baglars & Gate Automation",
        question: "Are your baglars custom-made to fit any window size?",
        leadAnswer:
          "Yes—every baglar is measured on-site and fabricated to fit your exact window or door.",
        details:
          "We also match paint colors to your window frames or boundary gates.",
      },
    ],
  },
  {
    slug: "gates-motors-installation",
    title: "Gates motors installation",
    shortTitle: "Gate Motors",
    projectCategory: "Gates & Motors",
    tagline: "Reliable sliding and swing gate motor installations, remotes, and safety beams.",
    summary:
      "Complete gate motor installations, rack and pinion alignment, battery backup setup, remote programming, and safety beam wiring in Vosloorus.",
    description:
      "Enjoy convenient, secure access to your property. We install and configure gate motors for sliding and swing gates, ensuring smooth track alignment, reliable battery backup, and programmed remotes.",
    timeline: "1 – 2 Days",
    priceRangeHint: "Free On-Site Quote",
    estimatorBaseMin: 4000,
    estimatorBaseMax: 14000,
    image: {
      url: "/images/services/gate-motors.jpg",
      localPath: "/images/services/gate-motors.jpg",
      alt: "Automated gate motor installation and track setup in Vosloorus",
      objectPosition: "object-center",
      aspectClass: "aspect-[4/3]",
    },
    deliverables: [
      "Concrete motor base mounting and anti-theft bracket",
      "Steel or nylon gear rack alignment along the gate",
      "Motor wiring, battery backup, and limit switch setup",
      "Remote control programming and auto-close configuration",
      "Safety beam and smooth travel testing",
    ],
    idealFor: [
      "Automating existing manual sliding or swing gates",
      "Replacing worn-out gate motors in Vosloorus",
      "Pairing with a brand-new custom steel gate installation",
    ],
    processSteps: [
      {
        step: "01",
        title: "Gate Weight & Track Check",
        description:
          "We inspect your gate rollers and track to ensure smooth movement before motorizing.",
      },
      {
        step: "02",
        title: "Base & Rack Mounting",
        description:
          "Pour or anchor the motor base plate and weld/bolt the gear rack level.",
      },
      {
        step: "03",
        title: "Wiring & Programming",
        description:
          "Connect power, battery backup, safety beams, and program remotes.",
      },
      {
        step: "04",
        title: "Testing & Handover",
        description:
          "Test manual override key, auto-close, and obstacle sensing with you.",
      },
    ],
    faqs: [
      {
        id: "gate-motors-1",
        category: "Baglars & Gate Automation",
        question: "Can you install a gate motor on my existing manual gate?",
        leadAnswer:
          "Yes—as long as the gate rolls smoothly (or after we service the track/wheels), we can automate it.",
        details:
          "If your gate needs wheel or track repairs first, our steel team handles that on the same visit.",
      },
    ],
  },
  {
    slug: "gates-installation",
    title: "Gates installation",
    shortTitle: "Gates",
    projectCategory: "Gates & Motors",
    tagline: "Custom steel sliding gates, swing gates, pedestrian gates, and track installation.",
    summary:
      "Fabrication and installation of heavy-duty steel driveway gates, pedestrian gates, steel tracks, guide rollers, and security locks in Vosloorus.",
    description:
      "Your front gate is your home's first line of security. We fabricate and install custom sliding and swing steel gates with solid steel posts, level concrete tracks, and clean finishes ready for manual or automated use.",
    timeline: "2 – 5 Days",
    priceRangeHint: "Free On-Site Quote",
    estimatorBaseMin: 4500,
    estimatorBaseMax: 25000,
    image: {
      url: "/images/services/gates.jpg",
      localPath: "/images/services/gates.jpg",
      alt: "Custom steel driveway and pedestrian gate installation in Vosloorus",
      objectPosition: "object-center",
      aspectClass: "aspect-[4/3]",
    },
    deliverables: [
      "Custom steel sliding, swing, or pedestrian gate fabrication",
      "Concrete driveway track beam and angle-iron rail",
      "Heavy-duty wheels, guide brackets, and catch posts",
      "Anti-rust primer and durable paint finish",
      "Ready for manual lock or gate motor automation",
    ],
    idealFor: [
      "New boundary walls and driveway entrances in Vosloorus",
      "Replacing bent, rusted, or sagging gates",
      "Upgrading from swing gates to space-saving sliding gates",
    ],
    processSteps: [
      {
        step: "01",
        title: "Entrance Measurement & Design",
        description:
          "We measure your driveway opening and confirm gate height, style, and opening direction.",
      },
      {
        step: "02",
        title: "Steel Fabrication",
        description:
          "Cut, weld, and grind your gate frame cleanly, then apply primer and paint.",
      },
      {
        step: "03",
        title: "Track & Post Installation",
        description:
          "Set concrete track and steel guide posts plumb and level.",
      },
      {
        step: "04",
        title: "Gate Hanging & Alignment",
        description:
          "Mount the gate, test smooth rolling and locking, and hand over keys.",
      },
    ],
    faqs: [
      {
        id: "gates-1",
        category: "Baglars & Gate Automation",
        question: "Do you build both the gate and install the gate motor?",
        leadAnswer:
          "Yes—we fabricate and install the steel gate, lay the track, and fit the gate motor as a complete package.",
        details:
          "Call 0685330689 to arrange a free measurement in Vosloorus.",
      },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "proj-01-carport-gutters",
    title: "Double Steel Carport & Seamless Gutter System",
    category: "Carports",
    serviceSlug: "carports",
    location: "Vosloorus",
    year: "2026",
    sqftOrScale: "Double Bay • Steel Frame",
    duration: "3 Days",
    scopeSummary:
      "Heavy-duty double steel carport with IBR roof sheeting, anti-rust charcoal paint, and integrated rainwater gutters.",
    challenge:
      "Providing wide-span shaded parking while directing stormwater cleanly away from the driveway.",
    craftsmanshipSolution:
      "Concreted upright steel posts, welded custom trusses, and fitted sloped gutters with downpipes.",
    highlights: ["Double Steel Carport", "IBR Sheeting", "Integrated Gutters"],
    image: {
      url: "/images/picture/WhatsApp Image 2026-12-03 at 6.16.52 AM.jpeg",
      localPath: "/images/picture/WhatsApp Image 2026-12-03 at 6.16.52 AM.jpeg",
      alt: "Double IBR steel carport installation in Vosloorus",
      objectPosition: "object-center",
      aspectClass: "aspect-[4/3]",
    },
  },
  {
    id: "proj-02-sliding-gate-motor",
    title: "Custom Steel Sliding Gate & Motor Automation",
    category: "Gates & Motors",
    serviceSlug: "gates-installation",
    location: "Vosloorus",
    year: "2026",
    sqftOrScale: "4.5m Driveway Gate • Automated",
    duration: "3 Days",
    scopeSummary:
      "Custom steel sliding driveway gate with concrete track, anti-theft motor cage, backup battery, and remote access.",
    challenge:
      "Replacing an old sagging swing gate on a sloped driveway with a smooth automated sliding gate.",
    craftsmanshipSolution:
      "Poured a level concrete track beam, fabricated a rigid steel gate, and installed a reliable gate motor.",
    highlights: ["Steel Sliding Gate", "Gate Motor", "Concrete Track"],
    image: {
      url: "/images/picture/WhatsApp Image 2026-12-03 at 6.16.51 AM (3).jpeg",
      localPath: "/images/picture/WhatsApp Image 2026-12-03 at 6.16.51 AM (3).jpeg",
      alt: "Custom steel sliding driveway gate in Vosloorus",
      objectPosition: "object-center",
      aspectClass: "aspect-[3/4]",
    },
  },
  {
    id: "proj-03-driveway-paving",
    title: "Full Yard & Driveway Interlocking Paving",
    category: "Paving",
    serviceSlug: "paving",
    location: "Vosloorus",
    year: "2026",
    sqftOrScale: "120 m² • Driveway & Yard",
    duration: "4 Days",
    scopeSummary:
      "Complete driveway and front yard interlocking paving with compacted sub-base, cement kerbing, and stormwater slope.",
    challenge:
      "Eliminating mud and standing water during summer rains across a wide front yard.",
    craftsmanshipSolution:
      "Excavated soft soil, compacted crusher run base, and laid interlocking pavers with clean kerbs.",
    highlights: ["Compacted Base", "Interlocking Pavers", "Stormwater Slope"],
    image: {
      url: "/images/services/paving.jpg",
      localPath: "/images/services/paving.jpg",
      alt: "Interlocking driveway paving installation in Vosloorus",
      objectPosition: "object-center",
      aspectClass: "aspect-[4/3]",
    },
  },
  {
    id: "proj-04-gamazine-exterior",
    title: "Exterior Gamazine Wall Coating & Trim Painting",
    category: "Gamazine & Painting",
    serviceSlug: "gamazine-installation",
    location: "Surrounding Areas",
    year: "2026",
    sqftOrScale: "210 m² • Full Exterior",
    duration: "4 Days",
    scopeSummary:
      "Full exterior wall preparation, bonding primer, troweled gamazine installation, and crisp fascia/trim painting.",
    challenge:
      "Restoring weathered exterior plaster and hairline cracks for long-term weather protection.",
    craftsmanshipSolution:
      "Filled all cracks, sealed with bonding primer, and troweled uniform gamazine across every elevation.",
    highlights: ["Gamazine Finish", "Crack Repair", "Trim Painting"],
    image: {
      url: "/images/picture/WhatsApp Image 2026-12-03 at 6.16.50 AM (2).jpeg",
      localPath: "/images/picture/WhatsApp Image 2026-12-03 at 6.16.50 AM (2).jpeg",
      alt: "Exterior gamazine wall coating and trim painting in Vosloorus",
      objectPosition: "object-center",
      aspectClass: "aspect-[3/4]",
    },
  },
  {
    id: "proj-05-aluminum-baglars",
    title: "Aluminum Entrance Door & Custom Steel Baglars",
    category: "Aluminum & Baglars",
    serviceSlug: "aluminum-door",
    location: "Vosloorus",
    year: "2026",
    sqftOrScale: "Front Entrance & 6 Windows",
    duration: "2 Days",
    scopeSummary:
      "Modern charcoal aluminum entrance door paired with custom welded steel baglars across all front windows.",
    challenge:
      "Upgrading security and front curb appeal while keeping window ventilation unobstructed.",
    craftsmanshipSolution:
      "Fitted the aluminum frame plumb with weatherproofing and anchored matching painted steel baglars.",
    highlights: ["Aluminum Door", "Steel Baglars", "Weather Sealed"],
    image: {
      url: "/images/picture/WhatsApp Image 2026-12-03 at 6.16.49 AM (2).jpeg",
      localPath: "/images/picture/WhatsApp Image 2026-12-03 at 6.16.49 AM (2).jpeg",
      alt: "Modern charcoal aluminum entrance door installation in Vosloorus",
      objectPosition: "object-center",
      aspectClass: "aspect-[3/4]",
    },
  },
  {
    id: "proj-06-roof-gutters",
    title: "Full Roofline Gutters & Downpipe Replacement",
    category: "Gutters",
    serviceSlug: "gutters",
    location: "Surrounding Areas",
    year: "2026",
    sqftOrScale: "48 Linear Meters • Full House",
    duration: "2 Days",
    scopeSummary:
      "Complete removal of rusted gutters and installation of new sloped gutters, brackets, and downpipes.",
    challenge:
      "Stopping rainwater overflow that was staining exterior walls and pooling near the foundation.",
    craftsmanshipSolution:
      "Aligned fascia brackets for accurate fall, sealed corners, and routed downpipes to garden drains.",
    highlights: ["New Gutters", "Downpipes", "Leak-Free Joints"],
    image: {
      url: "/images/picture/WhatsApp Image 2026-12-03 at 6.16.44 AM.jpeg",
      localPath: "/images/picture/WhatsApp Image 2026-12-03 at 6.16.44 AM.jpeg",
      alt: "Full roofline gutter and downpipe replacement in Vosloorus",
      objectPosition: "object-center",
      aspectClass: "aspect-[4/3]",
    },
  },
];

export const ARCHIVE_PROJECTS: ProjectItem[] = [
  {
    id: "proj-07-gate-motor-upgrade",
    title: "Existing Sliding Gate Track Repair & Motor Install",
    category: "Gates & Motors",
    serviceSlug: "gates-motors-installation",
    location: "Vosloorus",
    year: "2026",
    sqftOrScale: "Gate Motor & Track Service",
    duration: "1 Day",
    scopeSummary:
      "Replaced worn gate wheels, leveled the steel track, and installed a new battery-backed gate motor with remotes.",
    challenge: "Heavy gate binding mid-travel and preventing reliable automation.",
    craftsmanshipSolution:
      "Welded new heavy-duty rollers, aligned the gear rack, and programmed safety auto-close.",
    highlights: ["Gate Motor", "Wheel Replacement", "Battery Backup"],
    image: {
      url: "/images/services/gate-motors.jpg",
      localPath: "/images/services/gate-motors.jpg",
      alt: "Automated sliding gate motor installation in Vosloorus",
      objectPosition: "object-center",
      aspectClass: "aspect-[4/3]",
    },
  },
  {
    id: "proj-08-interior-painting",
    title: "Full Interior Wall Painting & Ceiling Refresh",
    category: "Gamazine & Painting",
    serviceSlug: "painting",
    location: "Vosloorus",
    year: "2026",
    sqftOrScale: "3-Bedroom Home • Interior",
    duration: "3 Days",
    scopeSummary:
      "Complete interior crack filling, sanding, ceiling white refresh, and washable neutral wall paint.",
    challenge:
      "Covering dark existing wall colors and hairline plaster cracks evenly.",
    craftsmanshipSolution:
      "Spot-primed repairs, masked all doors and floors, and applied two crisp finish coats.",
    highlights: ["Interior Painting", "Crack Filling", "Clean Cut Lines"],
    image: {
      url: "/images/picture/WhatsApp Image 2026-12-03 at 6.16.46 AM.jpeg",
      localPath: "/images/picture/WhatsApp Image 2026-12-03 at 6.16.46 AM.jpeg",
      alt: "Freshly painted residential walls and trim in Vosloorus",
      objectPosition: "object-center",
      aspectClass: "aspect-[3/4]",
    },
  },
  {
    id: "proj-09-custom-steel-baglars",
    title: "Custom Welded Steel Window & Door Baglars",
    category: "Aluminum & Baglars",
    serviceSlug: "baglars",
    location: "Vosloorus",
    year: "2026",
    sqftOrScale: "8 Windows & 2 Doors • Security",
    duration: "2 Days",
    scopeSummary:
      "Fabrication and secure masonry installation of heavy-duty charcoal steel baglars across all ground-floor windows and doors.",
    challenge:
      "Matching existing aluminum window frames while providing strong tamper-resistant anchoring.",
    craftsmanshipSolution:
      "Custom-measured every opening, welded uniform steel bars, primed, painted, and anchored solidly into brick.",
    highlights: ["Custom Steel Baglars", "Anti-Rust Paint", "Flush Frame Fit"],
    image: {
      url: "/images/picture/WhatsApp Image 2026-12-03 at 6.16.49 AM.jpeg",
      localPath: "/images/picture/WhatsApp Image 2026-12-03 at 6.16.49 AM.jpeg",
      alt: "Custom welded steel security gate and baglars in Vosloorus",
      objectPosition: "object-center",
      aspectClass: "aspect-[3/4]",
    },
  },
];

export const BEFORE_AFTER_PAIRS: BeforeAfterItem[] = [
  {
    id: "ba-01-arched-carport",
    title: "Arched Steel Carport Frame to Covered Driveway Carport",
    location: "Vosloorus",
    category: "Carports",
    serviceSlug: "carports",
    summary:
      "Custom-welded arched steel trusses and upright posts transformed into a fully sheeted, weatherproof covered carport with clean concrete driveway.",
    beforeLabel: "BEFORE",
    afterLabel: "AFTER",
    scopeHighlights: [
      "Concreted steel posts & arched trusses",
      "Full polycarbonate & steel roof sheeting",
      "Side weather enclosure & fascia trim",
      "Clean swept driveway handover",
    ],
    beforeImage: {
      url: "/images/picture/WhatsApp Image 2026-12-03 at 6.16.47 AM.jpeg",
      localPath: "/images/picture/WhatsApp Image 2026-12-03 at 6.16.47 AM.jpeg",
      alt: "Before: Arched steel carport frame under construction in Vosloorus",
      objectPosition: "object-center",
      aspectClass: "aspect-[3/4]",
    },
    afterImage: {
      url: "/images/picture/WhatsApp Image 2026-12-03 at 6.16.50 AM (1).jpeg",
      localPath: "/images/picture/WhatsApp Image 2026-12-03 at 6.16.50 AM (1).jpeg",
      alt: "After: Completed arched steel carport with full roof sheeting in Vosloorus",
      objectPosition: "object-center",
      aspectClass: "aspect-[3/4]",
    },
  },
  {
    id: "ba-02-double-ibr-carport",
    title: "Double Steel Carport Frame to Completed IBR Roof Structure",
    location: "Vosloorus",
    category: "Carports",
    serviceSlug: "carports",
    summary:
      "Wide-span double carport structural framing and partial sheeting completed into a rigid, shaded IBR steel carport.",
    beforeLabel: "BEFORE",
    afterLabel: "AFTER",
    scopeHighlights: [
      "Heavy-duty steel I-beam & box-section frame",
      "Full galvanized IBR roof sheeting",
      "Neat perimeter fascia framing",
      "Anti-rust charcoal steel coating",
    ],
    beforeImage: {
      url: "/images/picture/WhatsApp Image 2026-12-03 at 6.16.52 AM (1).jpeg",
      localPath: "/images/picture/WhatsApp Image 2026-12-03 at 6.16.52 AM (1).jpeg",
      alt: "Before: Double steel carport frame and roof sheeting in progress in Vosloorus",
      objectPosition: "object-center",
      aspectClass: "aspect-[4/3]",
    },
    afterImage: {
      url: "/images/picture/WhatsApp Image 2026-12-03 at 6.16.52 AM.jpeg",
      localPath: "/images/picture/WhatsApp Image 2026-12-03 at 6.16.52 AM.jpeg",
      alt: "After: Completed double IBR steel carport in Vosloorus",
      objectPosition: "object-center",
      aspectClass: "aspect-[4/3]",
    },
  },
  {
    id: "ba-03-steel-carport-finish",
    title: "Carport Frame & Rough Wall to Painted Boundary & Finished Carport",
    location: "Vosloorus",
    category: "Carports & Painting",
    serviceSlug: "carports",
    summary:
      "Unfinished boundary wall, exposed carport framing, and rough gravel transformed with fresh exterior wall paint, charcoal steel fascia, and leveled stone surfacing.",
    beforeLabel: "BEFORE",
    afterLabel: "AFTER",
    scopeHighlights: [
      "Full boundary & house wall painting",
      "Charcoal steel carport fascia & posts",
      "Clean leveled crushed-stone driveway",
      "Neat perimeter & drainage finish",
    ],
    beforeImage: {
      url: "/images/picture/WhatsApp Image 2026-12-03 at 6.16.45 AM (1).jpeg",
      localPath: "/images/picture/WhatsApp Image 2026-12-03 at 6.16.45 AM (1).jpeg",
      alt: "Before: Carport frame and unpainted boundary wall in Vosloorus",
      objectPosition: "object-center",
      aspectClass: "aspect-[3/4]",
    },
    afterImage: {
      url: "/images/picture/WhatsApp Image 2026-12-03 at 6.16.47 AM (2).jpeg",
      localPath: "/images/picture/WhatsApp Image 2026-12-03 at 6.16.47 AM (2).jpeg",
      alt: "After: Finished steel carport and freshly painted boundary wall in Vosloorus",
      objectPosition: "object-center",
      aspectClass: "aspect-[3/4]",
    },
  },
];

export const PROCESS_STEPS = [
  {
    number: "01",
    title: "Free On-Site Measurement & Quote",
    subtitle: "Vosloorus & Surrounding Areas",
    description:
      "We visit your property in Vosloorus or nearby areas, take exact measurements, inspect ground or wall conditions, and provide a clear free quote.",
    deliverables: [
      "On-site property walkthrough & measurements",
      "Clear, honest Free Quote with zero obligation",
      "Direct communication on 0685330689",
    ],
  },
  {
    number: "02",
    title: "Material Selection & Fabrication",
    subtitle: "Steel, Gutters, Pavers & Finishes Confirmed",
    description:
      "We confirm steel gauge, gutter profile, paver pattern, gamazine or paint shade, and schedule your start date.",
    deliverables: [
      "Material and color confirmation",
      "Transparent pricing with no surprise add-ons",
      "Scheduled start date and timeline",
    ],
  },
  {
    number: "03",
    title: "Skilled Installation & Clean Site",
    subtitle: "Fabrication, Welding, Paving & Finishing",
    description:
      "Our crew completes every phase—from footings and welding to paving, gamazine, gutters, and gate motors—keeping your yard neat each day.",
    deliverables: [
      "Solid footings, straight welds & level paving",
      "Protected windows, doors & adjacent surfaces",
      "Daily job-site clean-up",
    ],
  },
  {
    number: "04",
    title: "Final Testing & Handover",
    subtitle: "Quality Check & Your Complete Satisfaction",
    description:
      "We test gutter flow, gate motor remotes, door locks, and paint/gamazine finishes with you before final handover.",
    deliverables: [
      "Full operational & visual inspection",
      "Touch-ups completed on the spot",
      "Direct support from our Vosloorus team",
    ],
  },
] as const;

export const SERVICE_AREAS: ServiceAreaItem[] = [
  {
    id: "area-vosloorus",
    city: "Vosloorus",
    state: "Gauteng",
    region: "Headquarters • Vosloorus",
    isHeadquarters: true,
    headline: "Vosloorus Gutters, Steel Fabrication & Property Maintenance",
    description:
      "N.J Gutters and steel work serves homeowners and businesses across Vosloorus with gutters, paving, carports, gamazine installation, painting, aluminum doors, baglars, gate motors, and custom steel gates.",
    localFocus:
      "Fast local response across all Vosloorus extensions with free on-site measurements and quotes.",
    popularProjects: [
      "Seamless gutters & downpipe drainage",
      "Driveway & yard interlocking paving",
      "Custom steel carports, gates & baglars",
      "Gamazine, painting & aluminum doors",
    ],
    serviceCities: ["Vosloorus", "Surrounding Areas"],
    image: {
      url: "/images/services/paving.jpg",
      localPath: "/images/services/paving.jpg",
      alt: "Completed interlocking paving installation in Vosloorus",
      objectPosition: "object-center",
      aspectClass: "aspect-[4/3]",
    },
  },
  {
    id: "area-surrounding",
    city: "Surrounding Areas",
    state: "Gauteng",
    region: "Extended Service Area",
    headline: "Surrounding Areas (Katlehong, Spruitview, Dawn Park & Boksburg)",
    description:
      "We extend our full gutter, steel fabrication, paving, gamazine, and gate automation services to communities surrounding Vosloorus.",
    localFocus:
      "Reliable scheduling, quality steelwork, and clean property installations.",
    popularProjects: [
      "Steel carports & automated sliding gates",
      "Gutters, gamazine & exterior painting",
      "Yard paving & aluminum door fitting",
      "Window baglars & gate motor repairs",
    ],
    serviceCities: ["Vosloorus", "Surrounding Areas"],
    image: {
      url: "/images/picture/WhatsApp Image 2026-12-03 at 6.16.51 AM (3).jpeg",
      localPath: "/images/picture/WhatsApp Image 2026-12-03 at 6.16.51 AM (3).jpeg",
      alt: "Custom steel sliding gate and arched carport in Vosloorus surrounding areas",
      objectPosition: "object-center",
      aspectClass: "aspect-[3/4]",
    },
  },
];

export const ALL_FAQS: FaqItem[] = [
  {
    id: "faq-free-quotes",
    category: "General & Quotes",
    question: "Do you offer free quotes in Vosloorus and surrounding areas?",
    leadAnswer:
      "Yes—we provide free, no-obligation on-site measurements and quotes in Vosloorus and surrounding areas.",
    details:
      "Call or WhatsApp 0685330689 to book a convenient site visit.",
  },
  {
    id: "faq-services-list",
    category: "General & Quotes",
    question: "What services does N.J Gutters and steel work offer?",
    leadAnswer:
      "We specialize in Gutters, Paving, Carports, Gamazine installation, Painting, Aluminum door, Baglars, Gates motors installation, and Gates installation.",
    details:
      "Whether you need one service or a full property upgrade, our team handles everything under one roof.",
  },
  {
    id: "faq-carports-gutters",
    category: "Gutters, Paving & Carports",
    question: "Can you install a carport, paving, and gutters together?",
    leadAnswer:
      "Yes—bundling paving, a steel carport, and gutters ensures proper water runoff and saves time.",
    details:
      "We align the paving slope, concrete the carport posts, and connect gutters to keep your yard dry.",
  },
  {
    id: "faq-gamazine-paint",
    category: "Gamazine, Painting & Aluminum",
    question: "Do you prepare walls before applying gamazine or paint?",
    leadAnswer:
      "Yes—every gamazine and painting project includes cleaning, crack filling, and proper priming.",
    details:
      "Thorough prep prevents peeling and ensures a long-lasting finish.",
  },
  {
    id: "faq-gates-motors",
    category: "Baglars & Gate Automation",
    question: "Do you fabricate custom steel gates, baglars, and install gate motors?",
    leadAnswer:
      "Yes—we fabricate custom sliding and swing gates, window baglars, and install gate motors with battery backup and remotes.",
    details:
      "Call 0685330689 for a free measurement at your property.",
  },
];

import type { Language } from "@/context/LanguageContext";
import type { ProjectCategory } from "@/data/siteData";

const EN_STRINGS = {
  nav: {
    home: "Home",
    services: "Services",
    projects: "Projects",
    about: "About",
    process: "Process & FAQ",
    serviceAreas: "Service Areas",
    contact: "Contact",
    cta: "Request Free Quote",
    viewAllServices: "View All 9 Services",
    topHours: "Vosloorus & Surrounding Areas • Free Quotes",
    callLabel: "Call",
    freeEstimates: "Free Quote",
  },
  footer: {
    summary:
      "N.J Gutters and steel work provides Expert Gutters, Steel Fabrication & Property Maintenance in Vosloorus—specializing in Gutters, Paving, Carports, Gamazine installation, Painting, Aluminum doors, Baglars, Gate motors, and Gates installation.",
    servicesTitle: "Our Services",
    exploreAllServices: "Explore All 9 Services",
    companyTitle: "Company & Areas",
    contactTitle: "Contact & Location",
    leaderLabel: "Business Name",
    scheduleBtn: "Schedule Free Quote",
    rights: "All rights reserved.",
    viewMaps: "Google Maps",
  },
  home: {
    heroTitle:
      "Expert Gutters, Steel Fabrication & Property Maintenance in Vosloorus",
    heroSubtitle:
      "delivers Gutters, Paving, Carports, Gamazine installation, Painting, Aluminum doors, Baglars, Gates motors installation, and Gates installation across Vosloorus and surrounding areas.",
    heroPrimaryCta: "Request Free Quote",
    heroCallCta: "Call 0685330689",
    showcaseEyebrow: "Gutters, Steel & Property Work",
    showcaseBtn: "Featured Work",
    servicesEyebrow: "Core Specialties",
    servicesHeading:
      "Gutters, Paving, Carports, Gamazine, Painting, Aluminum Doors, Baglars & Gates",
    servicesCompareLink: "Compare All 9 Services",
    explorePrefix: "Explore",
    freeEstimateLink: "Free Quote →",
    portfolioEyebrow: "OUR RECENT PROJECTS",
    portfolioHeading: "Our Recent Projects in Vosloorus & Surrounding Areas",
    portfolioSubheading:
      "Filter our recent gutters, steel fabrication, paving, and property installation projects by service or area and request a free quote for your property.",
    portfolioAllLink: "Browse All Projects",
    baEyebrow: "Transformation Spotlight",
    baHeading: "Before & After Property Installation Comparison",
    processEyebrow: "How We Work",
    processHeading: "4-Step Process & Free On-Site Quotes",
    processLink: "Explore Detailed Process & FAQ",
    aboutEyebrow: "Craftsmanship & Integrity",
    aboutHeading: "Honest Quotes, Strong Steelwork & Lasting Finishes",
    aboutBody:
      "Great gutters and steel work start with solid measurements, strong welds, proper ground compaction, and pride in every detail. Serving Vosloorus and surrounding areas, we handle gutters, paving, carports, gamazine, painting, aluminum doors, baglars, gate motors, and gates.",
    aboutBtn: "About N.J Gutters and steel work",
    areasBtn: "Explore Vosloorus Service Areas",
    areasEyebrow: "Local Service Areas",
    areasHeading: "Serving Vosloorus & Surrounding Areas",
    areasAllLink: "View All Service Areas",
    hqLabel: "Vosloorus Location",
    localProjectsLink: "Local Projects",
    faqEyebrow: "Homeowner Guidance",
    faqHeading: "Quotes, Timelines & Project FAQs",
    faqAllLink: "Search Full FAQ Knowledge Base",
    conciergeHeading: "Start Your Vosloorus Project With a Free Quote",
    conciergeSubheading:
      "Call 0685330689 or use our 3-step Free Quote Concierge to schedule your on-site measurement in Vosloorus or surrounding areas.",
    directPhoneLabel: "Direct Phone",
    emailsLabel: "Service Region",
    hqTitle: "Vosloorus Location",
    hoursTitle: "Business Hours",
    hoursDescription: "Call 0685330689 to confirm availability.",
    viewMapsListing: "View Google Maps Listing",
    getDirections: "Get Directions",
  },
  projects: {
    allLabel: "All",
    allLocationsLabel: "All Locations",
    filterByService: "Filter by Service",
    filterByLocation: "Filter by Area",
    showing: "Showing",
    completedProject: "completed project",
    completedProjects: "completed projects",
    resetFilters: "Reset Filters",
    noMatchTitle: "No projects match that exact combination yet.",
    noMatchBody:
      "We offer all 9 gutters, steel fabrication, and property maintenance services in Vosloorus and surrounding areas—reset filters to view all projects.",
    showAllBtn: "Show All Projects",
    seeMoreBtn: "See More Projects",
    seeLessBtn: "Show Featured Only",
    moreBuildsSuffix: "More Projects",
    viewCaseStudy: "View Details",
    photosSuffix: "Photos",
    estimateSimilar: "Quote Similar",
    caseStudyLabel: "Project Details",
    viewsLabel: "Views",
    completedLabel: "Completed",
    siteChallenge: "Project Challenge",
    solution: "Our Solution",
    scopeHighlights: "Scope Highlights",
    estimateModalBtn: "Quote a Similar Project",
    exploreServiceBtn: "Explore Service Details",
    pageTitle: "Vosloorus Projects Gallery",
    pageSubtitle:
      "Filter our gutters, paving, carports, gamazine, painting, aluminum doors, baglars, and gate installations by category or area.",
    baEyebrow: "Side-by-Side Comparison",
    baHeading: "Interactive Before & After Transformation",
    ctaTitle: "Planning a Similar Project?",
    ctaBody:
      "Schedule a free on-site measurement and quote in Vosloorus or surrounding areas.",
  },
  estimator: {
    eyebrow: "Interactive Planning Helper",
    title: "Project Scope & Quote Planner",
    badge: "Non-binding planning guide",
    step1: "1. Select Service",
    step2: "2. Project Size / Scope Depth",
    step3: "3. Material & Finish Standard",
    typicalLabel: "Typical:",
    permitsTitle: "Include Material Supply & Full Site Prep",
    permitsSubtitle:
      "Leave checked if you want us to supply all materials and handle full site preparation",
    rangeEyebrow: "Vosloorus & Surrounding Areas Quote Guide",
    durationLabel: "Typical Duration:",
    useInForm: "Use in Quote Form",
    disclaimer:
      "Final pricing depends on site measurements, ground/wall condition, and selected materials—verified during your free on-site quote.",
    scales: {
      compact: {
        label: "Focused / Single Item",
        desc: "Single aluminum door, window baglars, gate motor, or gutter repair",
      },
      standard: {
        label: "Standard Residential",
        desc: "Full house gutters, single/double carport, driveway paving, or sliding gate",
      },
      custom: {
        label: "Full Property Package",
        desc: "Combined paving, carport, gutters, gamazine, painting, and automated gate",
      },
    },
    finishes: {
      essential: {
        label: "Clean Standard Finish",
        desc: "Durable materials, neat welds, strong everyday value",
      },
      signature: {
        label: "Heavy-Duty Steel & Finish",
        desc: "Thicker steel gauge, chromadek sheeting, gamazine & premium hardware",
      },
      architectural: {
        label: "Custom Full Upgrade",
        desc: "Bespoke gate designs, double carports, full automation & exterior coatings",
      },
    },
  },
  form: {
    heading: "Free Quote Request",
    subheading:
      "Complete 3 quick steps for a free on-site quote in Vosloorus or surrounding areas. Or call 0685330689.",
    step1: "1. Service & Area",
    step2: "2. Timeline & Scope",
    step3: "3. Your Contact",
    selectService: "Select Primary Service",
    selectCity: "Select Area",
    nextStep2: "Continue to Timeline & Scope",
    timelineLabel: "Target Project Timeline",
    timelines: [
      "As Soon As Possible",
      "Within 1–3 Months",
      "3–6 Months (Planning)",
      "6+ Months",
    ],
    languageLabel: "Preferred Contact Method",
    notesLabel: "Project Scope & Details",
    back: "Back",
    nextStep3: "Continue to Contact Info",
    selectedLabel: "Selected:",
    nameLabel: "Full Name *",
    namePlaceholder: "Your full name",
    phoneLabel: "Phone Number *",
    emailLabel: "Email Address (Optional)",
    submit: "Request Free Quote",
    errorRequired:
      "Please provide your full name and callback phone number so our team can schedule your free quote.",
    confirmedEyebrow: "Free Quote Request Received",
    thankYou: "Thank You,",
    confirmedBody:
      "Your free quote request has been prepared for N.J Gutters and steel work in Vosloorus. We will contact you shortly.",
    summaryTitle: "Inquiry Summary",
    serviceSelected: "Service Selected",
    cityTimeline: "Area & Timeline",
    callbackPhone: "Callback Phone",
    preferredLang: "Contact Preference",
    scopeNotes: "Scope Notes:",
    newInquiry: "Start New Quote",
    directLine: "Direct line:",
  },
  servicesPage: {
    heroTitle:
      "Gutters, Paving, Carports, Gamazine, Painting, Aluminum Doors, Baglars & Gates",
    heroSubtitle:
      "All 9 gutters, steel fabrication, and property installation services handled by one dependable team across Vosloorus and surrounding areas.",
    typicalRange: "Typical Timeline:",
    scopeTitle: "Included Scope & Deliverables",
    exploreDetails: "Explore Details",
    requestEstimate: "Request Free Quote",
    bottomTitle: "Planning Multiple Property Upgrades Together?",
    bottomBody:
      "Combine gutters, paving, a steel carport, gamazine, painting, aluminum doors, baglars, and an automated gate under one schedule.",
    launchEstimator: "Launch Quote Planner",
  },
  serviceDetail: {
    requestPrefix: "Request Free",
    estimateSuffix: "Quote",
    scopeEyebrow: "Scope Breakdown",
    scopeHeadingPrefix: "What's Included in Our",
    scopeHeadingSuffix: "Service",
    idealFor: "Ideal For Vosloorus Property Owners",
    benchmarkTitle: "Planning Benchmark",
    durationPrefix: "Typical Duration:",
    benchmarkNote:
      "Every property is unique. We provide an exact written quote after a free on-site measurement in Vosloorus or surrounding areas.",
    execEyebrow: "Step-by-Step Execution",
    execHeadingPrefix: "How We Deliver",
    recentEyebrow: "Completed Examples",
    recentHeadingPrefix: "Recent",
    recentHeadingSuffix: "Projects",
    allProjectsLink: "All Completed Projects",
    faqEyebrowSuffix: "Answers",
    faqHeading: "Frequently Asked Questions",
    allServicesLabel: "All 9 Gutters & Steel Work Services",
  },
  aboutPage: {
    heroTitle:
      "Expert Gutters, Steel Fabrication & Property Maintenance in Vosloorus",
    heroSubtitle:
      "N.J Gutters and steel work serves homeowners and businesses in Vosloorus and surrounding areas with reliable workmanship and free quotes.",
    execLabel: "Local Steel & Property Team",
    execNote: "Vosloorus (and surrounding areas) • Call 0685330689 • Free Quotes",
    whoEyebrow: "Who We Are",
    whoHeading:
      "One Dependable Team for Gutters, Steel Work, Paving & Property Installations",
    whoP1:
      "Property owners deserve straightforward communication, fair pricing, and workmanship that holds up. At N.J Gutters and steel work, we stay hands-on from the first free on-site measurement to the final cleanup.",
    whoP2:
      "Serving Vosloorus and surrounding areas, we handle Gutters, Paving, Carports, Gamazine installation, Painting, Aluminum doors, Baglars, Gates motors installation, and Gates installation.",
    cardTitle: "Business & Contact Details",
    licenseLabel: "Service Areas",
    leaderLabel: "Business Name",
    phoneLabel: "Direct Phone",
    emailLabel: "Service Focus",
    officeLabel: "Location",
    hoursLabel: "Business Hours",
    standardsEyebrow: "Our Standards",
    standardsHeading: "What Sets Our Team Apart on Every Job",
    pillars: [
      {
        title: "Solid Foundations & Strong Welds",
        description:
          "We never cut corners on concrete footings, steel welds, ground compaction for paving, or gutter drainage slopes.",
      },
      {
        title: "9 Complete Services Under One Roof",
        description:
          "Gutters, Paving, Carports, Gamazine installation, Painting, Aluminum door, Baglars, Gates motors installation, and Gates installation.",
      },
      {
        title: "FREE QUOTES • Fast Local Response",
        description:
          "We visit your property in Vosloorus or nearby areas, take exact measurements, and provide a clear written quote.",
      },
      {
        title: "Clean & Respectful Job Sites",
        description:
          "We protect adjacent walls, windows, and driveways, keep tools organized, and clean up at the end of every workday.",
      },
    ],
    bilingualHeading:
      "Reliable Gutters & Steel Work Across Vosloorus",
    bilingualBody:
      "Every property owner deserves clear pricing, durable materials, and neat finishing from start to handover.",
    bilingualBullets: [
      "Free on-site quotes in Vosloorus and surrounding areas",
      "Written scopes & direct phone support on 0685330689",
    ],
    scheduleBtn: "Schedule Free Quote",
  },
  processPage: {
    heroTitle: "Our 4-Step Gutters & Steel Work Process",
    heroSubtitle:
      "A smooth property installation starts with an accurate free on-site measurement, solid materials, and clean execution.",
    deliverablesLabel: "Key Phase Deliverables",
    faqEyebrow: "Searchable Knowledge Base",
    faqHeading: "Frequently Asked Questions",
    faqSubtitle:
      "Search or filter questions on free quotes, gutters, paving, carports, gamazine, painting, aluminum doors, baglars, and gate motors.",
    ctaHeading: "Ready for Step 01: Your Free On-Site Quote?",
    bookBtn: "Book Free Quote",
  },
  serviceAreasPage: {
    heroTitle: "Vosloorus & Surrounding Areas Service Coverage",
    heroSubtitle:
      "Based in Vosloorus, N.J Gutters and steel work serves Vosloorus and surrounding areas.",
    hqBadge: "(HQ)",
    hqEyebrow: "Service Area",
    localFocusLabel: "Local Project Focus",
    popularProjectsLabel: "Popular Local Projects",
    nearbyLabel: "Primary Service Areas",
    estimateIn: "Free Quote in",
    browseProjects: "Browse Projects",
    bottomEyebrow: "Service Areas",
    bottomHeading: "Located in Vosloorus or Surrounding Areas?",
    bottomBody:
      "We regularly take on gutters, paving, carports, gamazine, painting, aluminum doors, baglars, and gate motor installations across Vosloorus and nearby communities.",
    checkAddressBtn: "Request Free Quote",
  },
  contactPage: {
    heroTitle: "Free On-Site Quotes & Project Scope Planner",
    heroSubtitle:
      "Call 0685330689 or request your free quote online for Gutters, Paving, Carports, Gamazine installation, Painting, Aluminum door, Baglars, Gates motors installation, and Gates installation in Vosloorus.",
    phoneTitle: "Phone (Click to Call)",
    phoneSub: "FREE QUOTES • Vosloorus",
    emailsTitle: "Service Areas",
    leaderTitle: "Business & Location",
    hoursTitle: "Business Hours",
    hoursDescription: "Call 0685330689 to confirm availability.",
    mapsEyebrow: "Google Maps Listing",
    serviceAreasLabel: "Primary Service Areas:",
  },
  faq: {
    searchPlaceholder:
      "Search questions (e.g., gutters, paving, carports, gamazine, baglars, gate motors)...",
    allCategory: "All",
    noResultsTitle: "No matching questions found.",
    noResultsBody:
      "Try clearing your search filter or call us directly at 0685330689.",
    categoryMap: {
      "General & Quotes": "General & Quotes",
      "Gutters, Paving & Carports": "Gutters, Paving & Carports",
      "Gamazine, Painting & Aluminum": "Gamazine, Painting & Aluminum",
      "Baglars & Gate Automation": "Baglars & Gate Automation",
    },
  },
  categoryLabels: {
    All: "All",
    Gutters: "Gutters",
    Paving: "Paving",
    Carports: "Carports",
    "Gamazine & Painting": "Gamazine & Painting",
    "Aluminum & Baglars": "Aluminum & Baglars",
    "Gates & Motors": "Gates & Motors",
  } as Record<"All" | ProjectCategory, string>,
};

export const UI_STRINGS = {
  en: EN_STRINGS,
} as const;

export function getUiStrings(language: Language) {
  void language;
  return UI_STRINGS.en;
}

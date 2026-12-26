export type ProjectMetricIcon =
  | "calendar"
  | "briefcase"
  | "users"
  | "bed"
  | "file-text"
  | "calendar-check"
  | "layout"
  | "message-square"
  | "sparkles";

export interface ProjectMetric {
  icon: ProjectMetricIcon;
  label: string;
}

export interface ProjectCaseStudyKpi {
  value: string;
  label: string;
  sublabel: string;
}

export interface ProjectCaseStudyPillar {
  number: string;
  title: string;
  description: string;
}

export interface ProjectCaseStudy {
  headline: string;
  subtitle: string;
  metaBadge: string;
  overview: string;
  clientLabel: string;
  deliverablesSummary: string;
  focusLabel: string;
  challenge: string;
  solution: string;
  kpis: ProjectCaseStudyKpi[];
  pillars: ProjectCaseStudyPillar[];
  heroPills: string[];
  deliverables: string[];
  summaryCard: {
    eyebrow: string;
    title: string;
    description: string;
  };
  enquiryService: string;
}

export interface ProjectItem {
  id: string;
  number: string;
  name: string;
  category: string;
  categoryIcon: "factory" | "medical" | "building";
  tags: string[];
  metrics: ProjectMetric[];
  highlight: string;
  matClass: string;
  description: string;
  technologies: string[];
  href: string;
  accentLabel: string;
  image?: string;
  imageWidth?: number;
  imageHeight?: number;
  caseStudy: ProjectCaseStudy;
}

export const projects: ProjectItem[] = [
  {
    id: "adarsh-engineering-fabricators",
    number: "01",
    name: "Adarsh Engineering Fabricators",
    category: "Industrial Fabrication Services",
    categoryIcon: "factory",
    tags: ["Web Design", "Lead Gen", "Manufacturing", "B2B Portal"],
    metrics: [
      { icon: "calendar", label: "10+ Years Experience" },
      { icon: "briefcase", label: "300+ Projects Done" },
      { icon: "users", label: "100+ Happy Clients" },
    ],
    highlight: "10+ Years Experience  •  300+ Projects Done  •  100+ Happy Clients",
    matClass: "bg-[#EAE4DC] dark:bg-[#192F26]",
    description:
      "Official business website for an industrial fabrication company, featuring structured service showcases, capability overviews, and enquiry-driven lead generation.",
    technologies: ["Next.js", "React", "Tailwind CSS", "SEO"],
    href: "https://www.adarshengineeringfabricators.com/",
    accentLabel: "Completed Project",
    image: "/images/project-adarsh-clean.jpg",
    imageWidth: 1878,
    imageHeight: 887,
    caseStudy: {
      headline: "Engineering a High-Trust B2B Showcase for Fabrication Excellence",
      subtitle:
        "How we structured capability showcases, past-project credibility, and direct quote flows for a growing industrial fabrication company.",
      metaBadge: "Industrial B2B Web",
      overview:
        "We engineered a high-trust industrial web presence highlighting fabrication capabilities, past project scale, and streamlined quote requests tailored for commercial B2B enquiries.",
      clientLabel: "Adarsh Engineering Fabricators",
      deliverablesSummary: "UI/UX, Service Catalog, Quote Flows, Light/Dark Mode, SEO",
      focusLabel: "Commercial B2B Lead Generation",
      challenge:
        "Industrial buyers evaluate vendors on precision, scale, and reliability before making contact. The business needed a structured digital platform that organized six fabrication verticals clearly and turned visitors directly into qualified quote enquiries.",
      solution:
        "We built a crisp architectural interface anchored by bold capability metrics, a categorized services dropdown, project highlights, client feedback, and prominent 'Get a Quote' entry points—paired with fast loading and responsive mobile ergonomics.",
      kpis: [
        {
          value: "10+",
          label: "Years Experience",
          sublabel: "Industry credibility highlighted above the fold",
        },
        {
          value: "300+",
          label: "Projects Completed",
          sublabel: "Proven track record visible on first load",
        },
        {
          value: "100+",
          label: "Happy Clients",
          sublabel: "Trust signals paired with client feedback",
        },
        {
          value: "100%",
          label: "Quality Assurance",
          sublabel: "Positioned alongside core service lines",
        },
      ],
      pillars: [
        {
          number: "01",
          title: "Architectural Visual Language",
          description:
            "Warm architectural surfaces, strong industrial typography, and structured cards that communicate engineering precision immediately.",
        },
        {
          number: "02",
          title: "6-Vertical Service Navigation",
          description:
            "Dedicated organization for Aluminium Windows, Structural Glazing, ACP Cladding, Glass Facades, Flush Doors, and Fabrication Works.",
        },
        {
          number: "03",
          title: "Conversion-Focused Quote Flow",
          description:
            "Persistent 'Get a Quote' header action, capability CTAs, and clean contact routing built for contractors and commercial clients.",
        },
      ],
      heroPills: ["Aluminium & Glass", "ACP Cladding", "B2B Quote Flow"],
      deliverables: [
        "Structured service & capability showcase",
        "Lead-generation enquiry flows",
        "Mobile-first responsive layout",
        "On-page SEO & fast load performance",
      ],
      summaryCard: {
        eyebrow: "Built for Reliability",
        title: "Structured for Commercial Enquiries",
        description:
          "Combines clean capability discovery, built-in theme switching, and direct quote actions so architects, builders, and facility teams can evaluate Adarsh Engineering Fabricators in seconds.",
      },
      enquiryService: "Website Design & Development",
    },
  },
  {
    id: "dr-arpit-sohane",
    number: "02",
    name: "Dr. Arpit Sohane",
    category: "Healthcare & Neonatology",
    categoryIcon: "medical",
    tags: ["Medical Portfolio", "Appointment Booking", "UI/UX", "Patient Portal"],
    metrics: [
      { icon: "bed", label: "60+ NICU Beds" },
      { icon: "file-text", label: "7+ Research Papers" },
      { icon: "calendar-check", label: "Instant Booking" },
    ],
    highlight: "60+ NICU Beds  •  7+ Research Papers  •  Instant Booking",
    matClass: "bg-[#DAEDF5] dark:bg-[#143034]",
    description:
      "Professional medical portfolio and appointment-ready web presence for a DM Neonatology & Pediatric Specialist, designed for clarity, trust, and patient accessibility.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Responsive UI"],
    href: "https://www.drarpitsohane.com/",
    accentLabel: "Completed Project",
    image: "/images/project-arpit.jpg",
    imageWidth: 1667,
    imageHeight: 908,
    caseStudy: {
      headline: "Building a Trust-First Digital Presence for Neonatal & Pediatric Care",
      subtitle:
        "How we designed a calm, credential-forward medical website and appointment-ready flow for a DM Neonatology & Pediatric Specialist.",
      metaBadge: "Level III NICU Care",
      overview:
        "Designed a calm, reassuring healthcare website presenting specialist credentials, published research, clinical services, and easy appointment booking for parents and hospitals.",
      clientLabel: "Dr. Arpit Sohane, DM Neonatology",
      deliverablesSummary: "UI/UX, Booking CTA Flow, Digital Card, Research Showcase",
      focusLabel: "Healthcare Trust & Patient Clarity",
      challenge:
        "Neonatal healthcare decisions carry urgency and emotion for parents. Dr. Arpit Sohane needed an approachable yet authoritative digital home that clearly presented clinical credentials, Level III NICU experience, published research, and effortless OPD booking.",
      solution:
        "We crafted a serene clinical palette with unmistakable credential badges, registration visibility, structured clinical & research navigation, bilingual language support, and a prominent 'Book OPD' flow alongside a shareable Digital Card.",
      kpis: [
        {
          value: "60+",
          label: "NICU Beds Managed",
          sublabel: "Clinical capacity presented clearly up front",
        },
        {
          value: "7+",
          label: "Research Papers",
          sublabel: "Peer-reviewed publications showcased cleanly",
        },
        {
          value: "OPD",
          label: "Direct Booking Flow",
          sublabel: "Clear header action for fast appointments",
        },
        {
          value: "2x",
          label: "Language Support",
          sublabel: "Accessible switching for English & Hindi",
        },
      ],
      pillars: [
        {
          number: "01",
          title: "Empathy-First Clinical UI",
          description:
            "Soft healthcare blues, clean white surfaces, and legible typography tailored for stressed parents viewing on mobile or desktop.",
        },
        {
          number: "02",
          title: "Credentials & Research Library",
          description:
            "Highlights Gold Medalist honors, DM Neonatology (Pune) training, Registration No. MP-23104, and published clinical research.",
        },
        {
          number: "03",
          title: "Fast OPD & Digital Card Access",
          description:
            "One-tap 'Book OPD' button, dedicated Digital Card route, and structured sections for education, services, and direct contact.",
        },
      ],
      heroPills: ["NICU Capacity", "Research & Papers", "OPD & Digital Card"],
      deliverables: [
        "Specialist profile & research showcase",
        "Appointment-ready booking CTAs",
        "Accessible, trust-focused UI/UX",
        "Fast mobile experience for patients",
      ],
      summaryCard: {
        eyebrow: "Patient-Centered Design",
        title: "Clarity & Reassurance at Every Scroll",
        description:
          "Brings clinical expertise, research authority, bilingual accessibility, and direct OPD booking together so families and referring hospitals can connect with confidence.",
      },
      enquiryService: "Booking, Queue & Appointment Portals",
    },
  },
  {
    id: "ms-enterprises",
    number: "03",
    name: "M.S. Enterprises",
    category: "Business & Commercial Solutions",
    categoryIcon: "building",
    tags: ["Commercial Blinds", "Corporate Web", "Catalog System", "SEO Optimized"],
    metrics: [
      { icon: "layout", label: "Responsive Catalog" },
      { icon: "message-square", label: "Direct Inquiry" },
      { icon: "sparkles", label: "SEO Optimized" },
    ],
    highlight: "Responsive Catalog  •  Direct Inquiry  •  SEO Optimized",
    matClass: "bg-[#EAE7DF] dark:bg-[#192E25]",
    description:
      "Official corporate website for M.S. Enterprises, built with clean service presentation, fast loading performance, and direct client enquiry integration.",
    technologies: ["Next.js", "React", "Tailwind CSS", "SEO"],
    href: "https://www.msenterprises.live/",
    accentLabel: "Completed Project",
    image: "/images/project-ms.png",
    imageWidth: 1878,
    imageHeight: 902,
    caseStudy: {
      headline: "Crafting a Refined Digital Catalog for Custom Window Blinds & Interiors",
      subtitle:
        "How we transformed two decades of Mumbai craftsmanship into an editorial corporate catalog with direct quote integration.",
      metaBadge: "Mumbai · Est. 2003",
      overview:
        "Built a polished digital storefront and product catalog for commercial window blinds and shading solutions—pairing refined editorial visuals with direct client enquiry flows.",
      clientLabel: "M.S. Enterprises (Est. 2003, Mumbai)",
      deliverablesSummary: "Editorial UI, Product Catalog, Gallery, Direct Quote Flow, SEO",
      focusLabel: "Interior Catalog & Commercial Enquiries",
      challenge:
        "With over 20 years serving Mumbai homes, offices, and commercial buildings, M.S. Enterprises needed a digital catalog that matched the refinement of their custom-fitted blinds while making product browsing and quote requests effortless.",
      solution:
        "We paired warm editorial serif typography with clean navigation across Products, Applications, Gallery, and Reviews—leading visitors straight to 'Explore Products' and 'Request a Quote' without clutter.",
      kpis: [
        {
          value: "2003",
          label: "Established in Mumbai",
          sublabel: "Decades of local craftsmanship emphasized",
        },
        {
          value: "4",
          label: "Core Environments",
          sublabel: "Homes, offices, commercial & industrial spaces",
        },
        {
          value: "Direct",
          label: "Quote Integration",
          sublabel: "Dedicated quote triggers across key sections",
        },
        {
          value: "SEO",
          label: "Search-Ready Build",
          sublabel: "Fast, structured catalog for organic discovery",
        },
      ],
      pillars: [
        {
          number: "01",
          title: "Editorial Interior Aesthetic",
          description:
            "Warm linen tones, refined serif display typography, and balanced imagery that let shading textures and spaces stand out.",
        },
        {
          number: "02",
          title: "Organized Product & Gallery Flow",
          description:
            "Clear separation across Products, Applications, Gallery, and Reviews so homeowners and interior buyers compare options quickly.",
        },
        {
          number: "03",
          title: "Seamless Quote Requests",
          description:
            "Direct 'Request a Quote' and header 'Get a Quote' actions guide visitors from browsing zebra blinds to booking a consultation.",
        },
      ],
      heroPills: ["Custom-Fitted Blinds", "Product Gallery", "Direct Quote Flow"],
      deliverables: [
        "Responsive product & application catalog",
        "Clean corporate brand presentation",
        "Direct quote & enquiry integration",
        "SEO-friendly, high-speed delivery",
      ],
      summaryCard: {
        eyebrow: "Built for Discovery",
        title: "Showcase Craftsmanship, Capture Leads",
        description:
          "Delivers fast product browsing, visual application context, and friction-free quote requests tailored for residential and commercial interior projects in Mumbai.",
      },
      enquiryService: "Digital Catalog & WhatsApp Ordering Store",
    },
  },
];

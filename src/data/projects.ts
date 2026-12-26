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
  caseStudy: {
    overview: string;
    deliverables: string[];
    enquiryService: string;
  };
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
      overview:
        "We engineered a high-trust industrial web presence highlighting fabrication capabilities, past project scale, and streamlined quote requests tailored for commercial B2B enquiries.",
      deliverables: [
        "Structured service & capability showcase",
        "Lead-generation enquiry flows",
        "Mobile-first responsive layout",
        "On-page SEO & fast load performance",
      ],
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
      overview:
        "Designed a calm, reassuring healthcare website presenting specialist credentials, published research, clinical services, and easy appointment booking for parents and hospitals.",
      deliverables: [
        "Specialist profile & research showcase",
        "Appointment-ready booking CTAs",
        "Accessible, trust-focused UI/UX",
        "Fast mobile experience for patients",
      ],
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
      overview:
        "Built a polished digital storefront and product catalog for commercial window blinds and shading solutions—pairing refined editorial visuals with direct client enquiry flows.",
      deliverables: [
        "Responsive product & application catalog",
        "Clean corporate brand presentation",
        "Direct quote & enquiry integration",
        "SEO-friendly, high-speed delivery",
      ],
      enquiryService: "Digital Catalog & WhatsApp Ordering Store",
    },
  },
];

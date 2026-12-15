export interface ProjectItem {
  id: string;
  name: string;
  category: string;
  description: string;
  technologies: string[];
  href: string;
  accentLabel: string;
}

export const projects: ProjectItem[] = [
  {
    id: "adarsh-engineering-fabricators",
    name: "Adarsh Engineering Fabricators",
    category: "Industrial Fabrication Services",
    description:
      "Official business website for an industrial fabrication company, featuring structured service showcases, capability overviews, and enquiry-driven lead generation.",
    technologies: ["Next.js", "React", "Tailwind CSS", "SEO"],
    href: "https://www.adarshengineeringfabricators.com/",
    accentLabel: "Completed Project",
  },
  {
    id: "dr-arpit-sohane",
    name: "Dr. Arpit Sohane",
    category: "DM Neonatology & Pediatric Specialist",
    description:
      "Professional medical portfolio and appointment-ready web presence for a DM Neonatology & Pediatric Specialist, designed for clarity, trust, and patient accessibility.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Responsive UI"],
    href: "https://www.drarpitsohane.com/",
    accentLabel: "Completed Project",
  },
];

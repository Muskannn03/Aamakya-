export type ServiceIconKey =
  | "smartphone"
  | "user-check"
  | "calendar-check"
  | "layout-dashboard"
  | "store"
  | "shopping-cart"
  | "refresh-cw"
  | "building-2"
  | "hotel"
  | "layers"
  | "trending-up"
  | "code-2"
  | "pen-tool"
  | "monitor"
  | "settings";

export interface ServiceCardData {
  id: string;
  icon: ServiceIconKey;
  title: string;
  description: string;
  tags: string[];
  enquiryService?: string;
  theme: "forest" | "beige";
  baseRadius: string;
  hoverRadius: string;
}

const RADIUS_PAIRS: Array<{ base: string; hover: string }> = [
  { base: "36px 72px 44px 64px", hover: "56px 40px 64px 36px" },
  { base: "64px 36px 56px 44px", hover: "40px 60px 36px 64px" },
  { base: "44px 64px 36px 72px", hover: "60px 44px 56px 40px" },
  { base: "56px 40px 68px 36px", hover: "36px 64px 44px 60px" },
  { base: "40px 68px 48px 56px", hover: "64px 36px 60px 40px" },
  { base: "68px 40px 44px 60px", hover: "44px 60px 64px 36px" },
];

function buildCards(
  raw: Array<
    Pick<
      ServiceCardData,
      "id" | "icon" | "title" | "description" | "tags" | "enquiryService"
    >
  >
): ServiceCardData[] {
  return raw.map((item, idx) => {
    const radius = RADIUS_PAIRS[idx % RADIUS_PAIRS.length];
    return {
      ...item,
      theme: idx % 2 === 0 ? "forest" : "beige",
      baseRadius: radius.base,
      hoverRadius: radius.hover,
    };
  });
}

export const FEATURED_SERVICES: ServiceCardData[] = buildCards([
  {
    id: "website-design-development",
    icon: "monitor",
    title: "Website Design & Development",
    description:
      "High-performing, responsive websites engineered to represent your brand and convert visitors into clients.",
    tags: ["Business Websites", "Portfolios", "Landing Pages"],
    enquiryService: "Website Design & Development",
  },
  {
    id: "app-development",
    icon: "smartphone",
    title: "App Development",
    description:
      "Fast, intuitive mobile and web applications built for Android, iOS, and modern cross-platform experiences.",
    tags: ["Mobile Apps", "iOS & Android", "Cross-Platform"],
    enquiryService: "App Development",
  },
  {
    id: "ecommerce-digital-stores",
    icon: "shopping-cart",
    title: "E-Commerce & Digital Stores",
    description:
      "Online storefronts, redesigns, CMS admin-panel stores, and digital catalogs with direct WhatsApp ordering.",
    tags: ["Online Stores", "WhatsApp Orders", "Redesigns"],
    enquiryService: "E-Commerce Website Development",
  },
  {
    id: "custom-software-erp-systems",
    icon: "building-2",
    title: "Custom Software & ERP Systems",
    description:
      "Tailored software and unified ERP platforms built to streamline billing, HR, inventory, and daily operations.",
    tags: ["Custom Software", "ERP Systems", "Automation"],
    enquiryService: "ERP Systems",
  },
  {
    id: "booking-management-portals",
    icon: "calendar-check",
    title: "Booking & Management Portals",
    description:
      "Online scheduling, queue tokens, hotel management, and smart QR attendance & member check-in systems.",
    tags: ["Bookings", "Hotel Systems", "Check-Ins"],
    enquiryService: "Booking, Queue & Appointment Portals",
  },
  {
    id: "ui-ux-seo-maintenance",
    icon: "layers",
    title: "UI/UX, SEO & Maintenance",
    description:
      "Intuitive interface design, search optimization, ongoing care, security updates, and strategic IT consulting.",
    tags: ["UI/UX Design", "SEO Growth", "Maintenance"],
    enquiryService: "UI/UX Design",
  },
]);

export const ALL_SERVICES: ServiceCardData[] = buildCards([
  {
    id: "app-development",
    icon: "smartphone",
    title: "App Development",
    description:
      "Fast, intuitive mobile and web applications built for Android, iOS, and modern cross-platform experiences.",
    tags: ["Mobile Apps", "iOS & Android", "Cross-Platform"],
  },
  {
    id: "attendance-member-check-in-systems",
    icon: "user-check",
    title: "Attendance & Member Check-In Systems",
    description:
      "Smart digital attendance, QR check-ins, and membership tracking systems for gyms, studios, offices, and events.",
    tags: ["QR Check-In", "Memberships", "Real-Time Logs"],
  },
  {
    id: "booking-queue-appointment-portals",
    icon: "calendar-check",
    title: "Booking, Queue & Appointment Portals",
    description:
      "Effortless online scheduling, token queues, and automated confirmation portals that save time for teams and clients.",
    tags: ["Online Booking", "Queue Tokens", "Reminders"],
  },
  {
    id: "cms-admin-panel-store",
    icon: "layout-dashboard",
    title: "CMS / Admin-Panel Store",
    description:
      "Manage products, orders, inventory, and content easily through a clean, custom-built admin dashboard.",
    tags: ["Admin Panel", "CMS", "Order Control"],
  },
  {
    id: "digital-catalog-whatsapp-ordering-store",
    icon: "store",
    title: "Digital Catalog & WhatsApp Ordering Store",
    description:
      "Interactive product catalogs that let customers browse effortlessly and place orders directly via WhatsApp.",
    tags: ["Digital Catalog", "WhatsApp Orders", "Mobile-First"],
  },
  {
    id: "e-commerce-website-development",
    icon: "shopping-cart",
    title: "E-Commerce Website Development",
    description:
      "Scalable online storefronts with smooth checkout flows, payment gateways, and conversion-focused product pages.",
    tags: ["Online Stores", "Payments", "Inventory"],
  },
  {
    id: "e-commerce-website-redesign",
    icon: "refresh-cw",
    title: "E-Commerce Website Redesign",
    description:
      "Modernize your existing store with faster load times, refreshed visuals, and higher-converting checkout journeys.",
    tags: ["Store Redesign", "Speed Boost", "CRO"],
  },
  {
    id: "erp-systems",
    icon: "building-2",
    title: "ERP Systems",
    description:
      "Unified enterprise resource planning software to manage finance, HR, inventory, billing, and daily operations.",
    tags: ["Operations", "Billing & HR", "Analytics"],
  },
  {
    id: "hotel-management-systems",
    icon: "hotel",
    title: "Hotel Management Systems",
    description:
      "Streamlined room bookings, guest check-ins, housekeeping status, and billing systems for hotels and stays.",
    tags: ["Room Bookings", "Front Desk", "Guest Billing"],
  },
  {
    id: "it-consulting-solutions",
    icon: "layers",
    title: "IT Consulting & Solutions",
    description:
      "Strategic technology guidance to modernize infrastructure and support business growth.",
    tags: ["IT Strategy", "Integration", "Support"],
  },
  {
    id: "seo-digital-optimization",
    icon: "trending-up",
    title: "SEO & Digital Optimization",
    description:
      "Data-driven strategies to improve search visibility, performance and organic digital reach.",
    tags: ["SEO", "Web Vitals", "Organic Growth"],
  },
  {
    id: "software-development",
    icon: "code-2",
    title: "Software Development",
    description:
      "Tailored software systems built to streamline operations, automate workflows, and scale your business.",
    tags: ["Custom Solutions", "Web Apps", "Automation"],
  },
  {
    id: "ui-ux-design",
    icon: "pen-tool",
    title: "UI/UX Design",
    description:
      "Human-centered interfaces that balance visual sophistication with intuitive user experiences.",
    tags: ["Interface Design", "UX Strategy", "Prototypes"],
  },
  {
    id: "website-design-development",
    icon: "monitor",
    title: "Website Design & Development",
    description:
      "High-performing, responsive websites engineered to represent your brand and convert visitors into clients.",
    tags: ["Business Websites", "Portfolios", "E-commerce"],
  },
  {
    id: "website-maintenance",
    icon: "settings",
    title: "Website Maintenance",
    description:
      "Proactive care, security updates and reliable technical support for your digital assets.",
    tags: ["Updates", "Security", "Performance"],
  },
]);

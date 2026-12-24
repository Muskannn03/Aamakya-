import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Aamakya Technologies",
    short_name: "Aamakya",
    description:
      "Aamakya Technologies helps businesses establish, strengthen, and grow their digital presence through innovative web development, software solutions, UI/UX design, and IT consulting.",
    start_url: "/",
    display: "standalone",
    background_color: "#F7F4EB",
    theme_color: "#3B4929",
    icons: [
      {
        src: "/images/logo-mark.jpg",
        sizes: "1024x1024",
        type: "image/jpeg",
      },
    ],
  };
}

import type { MetadataRoute } from "next";
import { clinic } from "@/lib/clinic";
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${clinic.url}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${clinic.url}/aviso-de-privacidad`, lastModified: "2026-11-26", changeFrequency: "yearly", priority: 0.3 },
  ];
}

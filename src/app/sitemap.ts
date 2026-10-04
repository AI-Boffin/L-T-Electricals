import type { MetadataRoute } from "next";
import { business } from "@/lib/business";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = business.url;
  return [
    { url: baseUrl, changeFrequency: "monthly", priority: 1 },
    { url: `${baseUrl}/eicr`, changeFrequency: "monthly", priority: 0.8 },
    ...["privacy", "cookies", "terms"].map(slug => ({ url: `${baseUrl}/${slug}`, changeFrequency: "yearly" as const, priority: 0.3 })),
  ];
}

import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl, changeFrequency: "monthly", priority: 1 },
    { url: `${siteUrl}/resume/Apurvaansh-Sharma-Resume.pdf`, changeFrequency: "monthly", priority: 0.6 },
  ];
}

import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://vantara.in";
  return [
    { url: `${base}/en`, priority: 1.0 },
    { url: `${base}/en/about-us`, priority: 0.8 },
    { url: `${base}/en/resources`, priority: 0.8 },
    { url: `${base}/en/contact-us`, priority: 0.7 },
  ];
}


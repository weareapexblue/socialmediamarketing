import type { MetadataRoute } from "next";

import { blogPosts } from "@/lib/blog";
import { industryGuides } from "@/lib/industries";
import { locationPages } from "@/lib/locations";
import { servicePages } from "@/lib/services";
import { siteConfig } from "@/lib/site";
import { contentModifiedAt } from "@/lib/content-dates";

export default function sitemap(): MetadataRoute.Sitemap {
  const basePages = [
    "",
    "/about",
    "/sample-social-media-calendar",
    "/services",
    "/pricing",
    "/contact",
    "/how-it-works",
    "/maryland-social-media-management",
    "/locations",
    "/industries-we-serve",
    "/blog",
    "/privacy"
  ];

  return [
    ...basePages.map((path) => ({
      url: `${siteConfig.url}${path}`,
      lastModified: new Date(`${contentModifiedAt(path || "/")}T00:00:00-04:00`),
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : 0.8
    })),
    ...servicePages.map((service) => ({
      url: `${siteConfig.url}/services/${service.slug}`,
      lastModified: new Date(`${contentModifiedAt(`/services/${service.slug}`)}T00:00:00-04:00`),
      changeFrequency: "monthly" as const,
      priority: 0.9
    })),
    ...locationPages.map((location) => ({
      url: `${siteConfig.url}/locations/${location.slug}`,
      lastModified: new Date(`${contentModifiedAt(`/locations/${location.slug}`)}T00:00:00-04:00`),
      changeFrequency: "monthly" as const,
      priority: 0.85
    })),
    ...industryGuides.map((guide) => ({
      url: `${siteConfig.url}/industries/${guide.slug}`,
      lastModified: new Date(`${contentModifiedAt(`/industries/${guide.slug}`)}T00:00:00-04:00`),
      changeFrequency: "monthly" as const,
      priority: 0.85
    })),
    ...blogPosts.map((post) => ({
      url: `${siteConfig.url}/blog/${post.slug}`,
      lastModified: new Date(`${post.updatedAt}T00:00:00-04:00`),
      changeFrequency: "monthly" as const,
      priority: 0.75
    }))
  ];
}

import { MetadataRoute } from "next";
import { guides, useCases, alternatives } from "@/data/content-pages";
import { getAllBlogSlugs } from "@/data/blog-posts";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://guildforger.online";
  const currentDate = new Date();

  // Static pages
  const staticPages: MetadataRoute.Sitemap = [
    // Homepage - highest priority
    {
      url: baseUrl,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 1,
    },
    // Main navigation pages
    {
      url: `${baseUrl}/features`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    // Legal pages
    {
      url: `${baseUrl}/terms`,
      lastModified: currentDate,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${baseUrl}/privacy`,
      lastModified: currentDate,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${baseUrl}/cookies`,
      lastModified: currentDate,
      changeFrequency: "yearly",
      priority: 0.2,
    },
    // Keyword landing pages (high priority for SEO)
    {
      url: `${baseUrl}/guild-platform`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/guild-management-software`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/mmo-guild-tools`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/esports-team-platform`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/gaming-community-builder`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/discord-alternative-guilds`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.95,
    },
    // Comparison and alternatives pages
    {
      url: `${baseUrl}/alternatives`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    // Use cases listing
    {
      url: `${baseUrl}/use-cases`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    // FAQ page
    {
      url: `${baseUrl}/faq`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.7,
    },
  ];

  // Dynamic guide pages
  const guidePages: MetadataRoute.Sitemap = Object.values(guides).map((page) => ({
    url: `${baseUrl}/guides/${page.slug}`,
    lastModified: currentDate,
    changeFrequency: "monthly" as const,
    priority: 0.85,
  }));

  // Dynamic use case pages
  const useCasePages: MetadataRoute.Sitemap = Object.values(useCases).map((page) => ({
    url: `${baseUrl}/use-cases/${page.slug}`,
    lastModified: currentDate,
    changeFrequency: "monthly" as const,
    priority: 0.85,
  }));

  // Dynamic alternative pages
  const alternativePages: MetadataRoute.Sitemap = Object.values(alternatives).map((page) => ({
    url: `${baseUrl}/alternatives/${page.slug}`,
    lastModified: currentDate,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  // Blog pages
  const blogSlugs = getAllBlogSlugs();
  const blogPages: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/blog`,
      lastModified: currentDate,
      changeFrequency: "weekly" as const,
      priority: 0.85,
    },
    ...blogSlugs.map((slug) => ({
      url: `${baseUrl}/blog/${slug}`,
      lastModified: currentDate,
      changeFrequency: "monthly" as const,
      priority: 0.75,
    })),
  ];

  return [...staticPages, ...guidePages, ...useCasePages, ...alternativePages, ...blogPages];
}

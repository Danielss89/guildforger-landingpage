import { MetadataRoute } from "next";
import { guides, useCases, alternatives } from "@/data/content-pages";
import { getAllBlogPosts } from "@/data/blog-posts";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://guildforger.online";
  // lastmod is the date a page's content last changed (from the git history), not the
  // build time: bump the date here when you change a page's content.
  const pagesUpdated = new Date("2026-01-23");
  const privacyUpdated = new Date("2026-12-07");
  const contentPagesUpdated = new Date("2026-01-23"); // src/data/content-pages.ts
  const blogPosts = getAllBlogPosts(); // newest first
  const blogTemplateUpdated = new Date("2026-12-02"); // src/app/blog/[slug]/page.tsx: shared by every post
  const postWritten = (post: (typeof blogPosts)[number]) => new Date(post.dateModified ?? post.date);
  const postUpdated = (post: (typeof blogPosts)[number]) =>
    new Date(Math.max(postWritten(post).getTime(), blogTemplateUpdated.getTime()));
  // The /blog index lists the posts, it does not render the post template.
  const blogUpdated = blogPosts.length
    ? new Date(Math.max(...blogPosts.map((post) => postWritten(post).getTime())))
    : pagesUpdated;

  // Static pages
  const staticPages: MetadataRoute.Sitemap = [
    // Homepage - highest priority
    {
      url: baseUrl,
      lastModified: new Date("2026-02-11"),
      changeFrequency: "weekly",
      priority: 1,
    },
    // Main navigation pages
    {
      url: `${baseUrl}/features`,
      lastModified: pagesUpdated,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/features/forums`,
      lastModified: pagesUpdated,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/guides`,
      lastModified: pagesUpdated,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: pagesUpdated,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: pagesUpdated,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    // Legal pages
    {
      url: `${baseUrl}/terms`,
      lastModified: pagesUpdated,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${baseUrl}/privacy`,
      lastModified: privacyUpdated,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${baseUrl}/cookies`,
      lastModified: new Date("2026-02-08"),
      changeFrequency: "yearly",
      priority: 0.2,
    },
    // Comparison and alternatives pages
    {
      url: `${baseUrl}/alternatives`,
      lastModified: pagesUpdated,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    // Use cases listing
    {
      url: `${baseUrl}/use-cases`,
      lastModified: pagesUpdated,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    // FAQ page
    {
      url: `${baseUrl}/faq`,
      lastModified: pagesUpdated,
      changeFrequency: "monthly",
      priority: 0.7,
    },
  ];

  // Dynamic guide pages
  const guidePages: MetadataRoute.Sitemap = Object.values(guides).map((page) => ({
    url: `${baseUrl}/guides/${page.slug}`,
    lastModified: contentPagesUpdated,
    changeFrequency: "monthly" as const,
    priority: 0.85,
  }));

  // Dynamic use case pages
  const useCasePages: MetadataRoute.Sitemap = Object.values(useCases).map((page) => ({
    url: `${baseUrl}/use-cases/${page.slug}`,
    lastModified: contentPagesUpdated,
    changeFrequency: "monthly" as const,
    priority: 0.85,
  }));

  // Dynamic alternative pages
  const alternativePages: MetadataRoute.Sitemap = Object.values(alternatives).map((page) => ({
    url: `${baseUrl}/alternatives/${page.slug}`,
    lastModified: contentPagesUpdated,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  // Blog pages
  const blogPages: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/blog`,
      lastModified: blogUpdated,
      changeFrequency: "weekly" as const,
      priority: 0.85,
    },
    ...blogPosts.map((post) => ({
      url: `${baseUrl}/blog/${post.slug}`,
      lastModified: postUpdated(post),
      changeFrequency: "monthly" as const,
      priority: 0.75,
    })),
  ];

  return [...staticPages, ...guidePages, ...useCasePages, ...alternativePages, ...blogPages];
}

import { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { getAllBlogPosts } from "@/data/blog-posts";

export const metadata: Metadata = {
  title: "Blog - GuildForger",
  description:
    "Tips, guides, and insights for running successful roleplay communities. Learn about community management, storytelling, and the latest GuildForger features.",
  keywords: [
    "roleplay blog",
    "roleplay community tips",
    "forum management",
    "roleplay guides",
    "guildforger updates",
    "play-by-post forum software",
    "pbp roleplay platform",
    "literate roleplay forum",
    "text-based rpg website builder",
  ],
  openGraph: {
    title: "Blog - GuildForger",
    description:
      "Tips, guides, and insights for running successful roleplay communities.",
    type: "website",
  },
  alternates: {
    canonical: "https://guildforger.online/blog",
  },
};

function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "Blog" },
];

const relatedLinks = [
  {
    title: "How to Start a Roleplay Community",
    href: "/guides/how-to-start-roleplay-community",
    description: "Step-by-step guide to launching your own RP community.",
  },
  {
    title: "Roleplay Glossary",
    href: "/glossary",
    description: "Common roleplay terms and definitions.",
  },
  {
    title: "Use Cases",
    href: "/use-cases",
    description: "Discover how GuildForger supports different roleplay styles.",
  },
];

export default function BlogPage() {
  const posts = getAllBlogPosts();

  const webPageJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "GuildForger Blog",
    description:
      "Tips, guides, and insights for running successful roleplay communities.",
    url: "https://guildforger.online/blog",
    isPartOf: {
      "@type": "WebSite",
      name: "GuildForger",
      url: "https://guildforger.online",
    },
    publisher: {
      "@type": "Organization",
      name: "GuildForger",
      url: "https://guildforger.online",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageJsonLd) }}
      />
      <Header />
      <main className="py-20 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} />
          <header className="mb-16 text-center">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl mb-6">
              Blog
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Tips, guides, and insights for running successful roleplay
              communities.
            </p>
          </header>

          {posts.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-muted-foreground text-lg">
                No blog posts yet. Check back soon!
              </p>
            </div>
          ) : (
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {posts.map((post) => (
                <article
                  key={post.slug}
                  className="group rounded-2xl border bg-card overflow-hidden hover:border-primary/50 transition-colors"
                >
                  <Link href={`/blog/${post.slug}`} className="block p-6">
                    <time
                      dateTime={post.date}
                      className="text-sm text-muted-foreground"
                    >
                      {formatDate(post.date)}
                    </time>
                    <h2 className="mt-2 text-xl font-semibold group-hover:text-primary transition-colors line-clamp-2">
                      {post.title}
                    </h2>
                    <p className="mt-3 text-muted-foreground line-clamp-3">
                      {post.description}
                    </p>
                    <span className="mt-4 inline-flex items-center text-sm font-medium text-primary">
                      Read the full article
                      <svg
                        className="ml-1 h-4 w-4 group-hover:translate-x-1 transition-transform"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 5l7 7-7 7"
                        />
                      </svg>
                    </span>
                  </Link>
                </article>
              ))}
            </div>
          )}

          {/* Related Links */}
          <div className="mt-16 border-t pt-12">
            <h2 className="text-xl font-bold mb-6">Related Resources</h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {relatedLinks.map((link, index) => (
                <Link
                  key={index}
                  href={link.href}
                  className="block rounded-lg border p-4 hover:border-primary/50 hover:shadow-sm transition-all"
                >
                  <span className="font-medium text-primary hover:underline">
                    {link.title}
                  </span>
                  {link.description && (
                    <p className="text-sm text-muted-foreground mt-1">
                      {link.description}
                    </p>
                  )}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

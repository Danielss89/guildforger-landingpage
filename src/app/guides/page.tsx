import { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { guides } from "@/data/content-pages";
import { NotifyCtaLink } from "@/components/notify-cta-button";

export const metadata: Metadata = {
  title: "Guild Management Guides - GuildForger",
  description:
    "Expert guides for building and managing gaming guilds. Learn how to build a guild, recruit quality members, and use the right tools to keep your community thriving.",
  keywords: [
    "guild management guides",
    "how to build a gaming guild",
    "guild recruitment guide",
    "mmo guild management",
    "guild leader tips",
    "raid guild organization",
    "dkp system guide",
    "guild officer guide",
    "esports team management",
  ],
  openGraph: {
    title: "Guild Management Guides - GuildForger",
    description:
      "Expert guides for building and managing gaming guilds.",
    type: "website",
  },
  alternates: {
    canonical: "https://guildforger.online/guides",
  },
};

const guidesList = Object.values(guides).map((guide) => ({
  slug: guide.slug,
  title: guide.title,
  description: guide.description,
}));

const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "Guides" },
];

const relatedLinks = [
  {
    title: "Use Cases",
    href: "/use-cases",
    description: "See how different types of guilds use GuildForger.",
  },
  {
    title: "Platform Comparisons",
    href: "/alternatives",
    description: "See how GuildForger compares to other platforms.",
  },
  {
    title: "Features",
    href: "/features",
    description: "Explore all the tools GuildForger offers.",
  },
];

export default function GuidesPage() {
  const webPageJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Guild Management Guides",
    description:
      "Expert guides for building and managing gaming guilds.",
    url: "https://guildforger.online/guides",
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
      <main className="pt-32 pb-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} />
          <header className="mb-16 text-center">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl mb-6">
              Guild Management Guides
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Expert guides for building and managing successful gaming guilds.
              From getting started to advanced leadership strategies.
            </p>
          </header>

          {/* Guides Grid */}
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {guidesList.map((guide) => (
              <article
                key={guide.slug}
                className="group rounded-2xl border bg-card overflow-hidden hover:border-primary/50 transition-colors"
              >
                <Link href={`/guides/${guide.slug}`} className="block p-6">
                  <h2 className="text-xl font-semibold group-hover:text-primary transition-colors line-clamp-2">
                    {guide.title}
                  </h2>
                  <p className="mt-3 text-muted-foreground line-clamp-3">
                    {guide.description}
                  </p>
                  <span className="mt-4 inline-flex items-center text-sm font-medium text-primary">
                    Read the guide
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

          {/* CTA Section */}
          <div className="mt-16 text-center rounded-2xl border bg-card p-8 lg:p-12">
            <h2 className="text-2xl font-bold mb-4">
              Ready to Build Your Guild?
            </h2>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
              GuildForger gives you everything you need - recruitment, DKP systems,
              event scheduling, and more. Start free and grow at your own pace.
            </p>
            <NotifyCtaLink className="inline-flex items-center justify-center rounded-md bg-primary px-8 py-4 text-base font-semibold text-primary-foreground shadow-sm hover:bg-primary/90 transition-colors btn-glow">
              Get Started Free
            </NotifyCtaLink>
          </div>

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

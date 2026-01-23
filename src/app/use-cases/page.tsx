import { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { useCases } from "@/data/content-pages";
import { NotifyCtaLink } from "@/components/notify-cta-button";

export const metadata: Metadata = {
  title: "Gaming Guild Use Cases - GuildForger",
  description:
    "Discover how GuildForger supports different gaming communities. MMO guilds, esports teams, gaming clans, tabletop RPG groups, LARP organizations, and more.",
  keywords: [
    "guild use cases",
    "mmo guild",
    "esports team",
    "gaming clan",
    "tabletop rpg",
    "larp organization",
    "multi-game community",
    "guild management platform",
  ],
  openGraph: {
    title: "Gaming Guild Use Cases - GuildForger",
    description:
      "Discover how GuildForger supports different gaming communities and guild management needs.",
    type: "website",
  },
  alternates: {
    canonical: "https://guildforger.online/use-cases",
  },
};

const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "Use Cases" },
];

const useCasesList = Object.values(useCases).map((useCase) => ({
  slug: useCase.slug,
  title: useCase.title,
  description: useCase.description,
  keywords: useCase.keywords.slice(0, 3),
}));

// Group use cases by category
const useCaseCategories = [
  {
    name: "MMO & RPG Guilds",
    description: "World of Warcraft, FFXIV, ESO, and other MMO guild management.",
    slugs: ["mmo-guild", "tabletop-rpg-group", "larp-organization"],
  },
  {
    name: "Competitive Gaming",
    description: "Esports teams, competitive clans, and tournament organizations.",
    slugs: ["esports-team", "gaming-clan"],
  },
  {
    name: "Multi-Game Organizations",
    description: "Gaming communities spanning multiple games and platforms.",
    slugs: ["multi-game-community"],
  },
];

const relatedLinks = [
  {
    title: "How to Build a Gaming Guild",
    href: "/guides/how-to-build-gaming-guild",
    description: "Step-by-step guide to launching your guild.",
  },
  {
    title: "Guild Recruitment Strategies",
    href: "/guides/guild-recruitment-strategies",
    description: "Proven tactics to recruit quality members.",
  },
  {
    title: "Platform Alternatives",
    href: "/alternatives",
    description: "Compare GuildForger to Discord, Guilded, and more.",
  },
];

export default function UseCasesPage() {
  const webPageJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Gaming Guild Use Cases - GuildForger",
    description:
      "Discover how GuildForger supports different gaming communities and guild management needs.",
    url: "https://guildforger.online/use-cases",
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

          {/* Hero Section */}
          <header className="mb-16 text-center">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl mb-6">
              Gaming Guild Use Cases
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              GuildForger supports every type of gaming community. Explore how guilds,
              clans, teams, and organizations use our platform to build engaged communities.
            </p>
          </header>

          {/* Intro Section */}
          <section className="mb-16 max-w-4xl mx-auto">
            <div className="prose prose-lg dark:prose-invert max-w-none space-y-4 text-muted-foreground">
              <p>
                Every gaming guild has unique needs. An MMO guild needs raid scheduling
                and loot tracking. An esports team needs practice management and
                performance tracking. A multi-game community needs organization-wide
                structure. GuildForger adapts to your community with customizable features.
              </p>
              <p>
                Browse our use cases to see how GuildForger&apos;s features apply to your
                specific type of community. Each guide includes guild-specific tips,
                recommended features, and inspiration for building engagement.
              </p>
            </div>
          </section>

          {/* Categories Section */}
          <section className="mb-16">
            <h2 className="text-2xl font-bold mb-8">Explore by Community Type</h2>
            <div className="grid gap-8 md:grid-cols-2">
              {useCaseCategories.map((category) => (
                <div key={category.name} className="border rounded-2xl p-6 bg-card">
                  <h3 className="text-lg font-semibold mb-2 text-primary">{category.name}</h3>
                  <p className="text-muted-foreground text-sm mb-4">{category.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {category.slugs.map((slug) => {
                      const useCase = useCases[slug];
                      if (!useCase) return null;
                      return (
                        <Link
                          key={slug}
                          href={`/use-cases/${slug}`}
                          className="px-3 py-1 bg-muted rounded-full text-xs font-medium hover:bg-primary/10 hover:text-primary transition-colors"
                        >
                          {useCase.title.split(" - ")[0].replace(" Platform", "").replace(" Community", "")}
                        </Link>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* All Use Cases Grid */}
          <section className="mb-16">
            <h2 className="text-2xl font-bold mb-8">All Use Cases</h2>
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {useCasesList.map((useCase) => (
                <article
                  key={useCase.slug}
                  className="group rounded-2xl border bg-card overflow-hidden hover:border-primary/50 transition-colors"
                >
                  <Link href={`/use-cases/${useCase.slug}`} className="block p-6">
                    <h3 className="text-xl font-semibold group-hover:text-primary transition-colors line-clamp-2">
                      {useCase.title.split(" - ")[0]}
                    </h3>
                    <p className="mt-3 text-muted-foreground line-clamp-3 text-sm">
                      {useCase.description}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-1">
                      {useCase.keywords.map((keyword, index) => (
                        <span
                          key={index}
                          className="px-2 py-0.5 bg-muted rounded text-xs text-muted-foreground"
                        >
                          {keyword}
                        </span>
                      ))}
                    </div>
                    <span className="mt-4 inline-flex items-center text-sm font-medium text-primary">
                      Learn more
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
          </section>

          {/* CTA Section */}
          <section className="mb-16 text-center bg-card border rounded-2xl p-8">
            <h2 className="text-2xl font-bold mb-4">Ready to Build Your Guild?</h2>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
              Whatever your gaming community, GuildForger has the tools you need. Progression systems,
              events, virtual economy, and more - all customizable to fit your guild.
            </p>
            <NotifyCtaLink
              className="inline-flex items-center justify-center rounded-md bg-primary px-8 py-4 text-base font-semibold text-primary-foreground shadow-sm hover:bg-primary/90 transition-colors"
            >
              Get Started Free
            </NotifyCtaLink>
          </section>

          {/* Related Links */}
          <section className="border-t pt-12">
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
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}

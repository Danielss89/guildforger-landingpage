import { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { alternatives } from "@/data/content-pages";
import { NotifyCtaLink } from "@/components/notify-cta-button";

export const metadata: Metadata = {
  title: "Roleplay Platform Alternatives - Compare WorldForger",
  description:
    "Compare WorldForger to other roleplay platforms. Comprehensive roleplay platform comparison covering Myth-Weavers, RPG Crossing, RpNation, Discord, ProBoards, Jcink, and more. Find the best roleplay forum for your community.",
  keywords: [
    "roleplay platform comparison",
    "myth-weavers alternative",
    "rpg crossing alternative",
    "gamers plane alternative",
    "ongoingworlds alternative",
    "proboards alternative",
    "jcink alternative",
    "discord alternative roleplay",
    "rpnation alternative",
    "best roleplay platform",
    "best roleplay forum",
    "roleplay website alternatives",
    "play by post alternative",
  ],
  openGraph: {
    title: "Roleplay Platform Alternatives - Compare WorldForger",
    description:
      "Compare WorldForger to other roleplay platforms. See how we stack up against Myth-Weavers, RPG Crossing, Discord, and more.",
  },
  alternates: {
    canonical: "https://worldforger.online/alternatives",
  },
};

const alternativesList = Object.values(alternatives).map((alt) => ({
  slug: alt.slug,
  title: alt.title,
  description: alt.description,
}));

// Platform category data for organizing alternatives
const platformCategories = [
  {
    name: "Dedicated RP Platforms",
    description: "Purpose-built platforms designed specifically for roleplay communities with specialized features like character sheets and game mechanics.",
    platforms: ["RpNation", "Myth-Weavers", "RPG Crossing", "Gamers Plane", "OngoingWorlds"],
  },
  {
    name: "General Forum Software",
    description: "Traditional forum platforms that roleplay communities have adapted, often requiring plugins or custom coding for RP-specific features.",
    platforms: ["ProBoards", "Jcink"],
  },
  {
    name: "Chat Platforms",
    description: "Real-time communication tools popular for casual roleplay but lacking permanent organization and long-form writing support.",
    platforms: ["Discord"],
  },
  {
    name: "AI Tools",
    description: "AI-powered roleplay applications that offer instant responses but lack the human connection and creative collaboration of real communities.",
    platforms: ["Character AI", "Janitor AI"],
  },
];

// Comparison table data
const comparisonData = [
  { platform: "WorldForger", type: "Dedicated RP", ownership: "Your own", chat: "Yes", quests: "Yes", mobile: "Yes" },
  { platform: "RpNation", type: "Shared Community", ownership: "Shared", chat: "No", quests: "No", mobile: "Partial" },
  { platform: "Myth-Weavers", type: "Dedicated RP", ownership: "Shared", chat: "No", quests: "No", mobile: "No" },
  { platform: "Discord", type: "Chat Platform", ownership: "Your own", chat: "Yes", quests: "No", mobile: "Yes" },
  { platform: "ProBoards", type: "General Forum", ownership: "Your own", chat: "No", quests: "No", mobile: "Partial" },
  { platform: "Jcink", type: "General Forum", ownership: "Your own", chat: "No", quests: "No", mobile: "Partial" },
];

export default function AlternativesPage() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://worldforger.online",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Alternatives",
        item: "https://worldforger.online/alternatives",
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <Header />
      <main className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav className="mb-8 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-foreground">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span className="text-foreground">Alternatives</span>
          </nav>

          {/* Hero Section */}
          <div className="mx-auto max-w-3xl text-center mb-16">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
              WorldForger vs The Competition
            </h1>
            <p className="mt-6 text-xl text-muted-foreground">
              See how WorldForger compares to other roleplay platforms. We built
              something specifically for roleplay communities - here&apos;s why it matters.
            </p>
          </div>

          {/* Expanded Intro Section */}
          <section className="mb-16 max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold mb-6">Why People Look for Roleplay Platform Alternatives</h2>
            <div className="prose prose-lg dark:prose-invert max-w-none space-y-4 text-muted-foreground">
              <p>
                Every year, thousands of roleplay community administrators find themselves searching for a new home for their creative communities. Whether it&apos;s outgrowing a platform&apos;s limitations, frustration with outdated interfaces, or simply wanting more control over their community&apos;s future, the search for the best roleplay forum is a common journey. The challenge is finding a platform that truly understands what collaborative storytelling communities need.
              </p>
              <p>
                What makes a good roleplay platform goes beyond basic forum functionality. The best roleplay platforms offer dedicated character management, organized spaces for both in-character and out-of-character content, real-time communication options, and game mechanics that enhance storytelling without getting in the way. They understand that roleplay communities have unique needs that general-purpose forum software simply wasn&apos;t designed to address.
              </p>
              <p>
                WorldForger approaches this differently than traditional forum software or shared community platforms. Instead of adapting generic tools to roleplay needs, we built our platform from the ground up for collaborative storytelling. This means native support for <Link href="/features" className="text-primary hover:underline">character profiles</Link>, quests, virtual economies, and the organizational structures that roleplay communities actually use - without requiring plugins, workarounds, or technical expertise.
              </p>
            </div>
          </section>

          {/* How to Choose Section */}
          <section className="mb-16 bg-card border rounded-2xl p-8">
            <h2 className="text-2xl font-bold mb-6">How to Choose the Right Roleplay Platform</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-lg font-semibold mb-4">Key Factors to Consider</h3>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">Features:</span>
                    <span>Does it have native character sheets, dice rolling, or quest systems, or will you need external tools?</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">Customization:</span>
                    <span>Can you brand your community and customize the experience without coding knowledge?</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">Ownership:</span>
                    <span>Do you control your community data, or is it locked in someone else&apos;s platform?</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">Communication:</span>
                    <span>Is there integrated real-time chat, or will members need to use Discord alongside your forum?</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">Mobile Experience:</span>
                    <span>Can members participate fully from their phones, or is it desktop-only?</span>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-4">Questions to Ask Before Switching</h3>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-primary">1.</span>
                    <span>What limitations are you hitting with your current platform that you want to solve?</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary">2.</span>
                    <span>How important is having your own branded space versus being part of a larger community?</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary">3.</span>
                    <span>What&apos;s your technical comfort level? Do you want to customize with code, or prefer visual tools?</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary">4.</span>
                    <span>How will you migrate existing content and members? Does the new platform offer support?</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary">5.</span>
                    <span>What&apos;s your budget, and what features are included at each price tier?</span>
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* Platform Categories Section */}
          <section className="mb-16">
            <h2 className="text-2xl font-bold mb-6">Types of Roleplay Platforms</h2>
            <p className="text-muted-foreground mb-8 max-w-3xl">
              Understanding the different categories of roleplay website alternatives helps you narrow down your search. Each type has strengths and trade-offs depending on your community&apos;s needs.
            </p>
            <div className="grid md:grid-cols-2 gap-6">
              {platformCategories.map((category) => (
                <div key={category.name} className="border rounded-xl p-6 bg-card">
                  <h3 className="text-lg font-semibold mb-2 text-primary">{category.name}</h3>
                  <p className="text-muted-foreground text-sm mb-4">{category.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {category.platforms.map((platform) => (
                      <span
                        key={platform}
                        className="px-3 py-1 bg-muted rounded-full text-xs font-medium"
                      >
                        {platform}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Quick Comparison Table */}
          <section className="mb-16">
            <h2 className="text-2xl font-bold mb-6">Quick Roleplay Platform Comparison</h2>
            <p className="text-muted-foreground mb-8 max-w-3xl">
              This table provides a quick overview of how the best roleplay forum options compare across key features. Click on any platform below for a detailed comparison.
            </p>
            <div className="overflow-x-auto border rounded-xl">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b bg-muted/50">
                    <th className="text-left p-4 font-semibold">Platform</th>
                    <th className="text-left p-4 font-semibold">Type</th>
                    <th className="text-left p-4 font-semibold">Community Ownership</th>
                    <th className="text-center p-4 font-semibold">Real-Time Chat</th>
                    <th className="text-center p-4 font-semibold">Quest System</th>
                    <th className="text-center p-4 font-semibold">Mobile Ready</th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonData.map((row, index) => (
                    <tr key={row.platform} className={index % 2 === 0 ? "bg-background" : "bg-muted/30"}>
                      <td className="p-4 font-medium">
                        {row.platform === "WorldForger" ? (
                          <span className="text-primary">{row.platform}</span>
                        ) : (
                          row.platform
                        )}
                      </td>
                      <td className="p-4 text-muted-foreground">{row.type}</td>
                      <td className="p-4 text-muted-foreground">{row.ownership}</td>
                      <td className="text-center p-4">
                        {row.chat === "Yes" ? (
                          <span className="text-green-600 dark:text-green-400">Yes</span>
                        ) : (
                          <span className="text-muted-foreground">No</span>
                        )}
                      </td>
                      <td className="text-center p-4">
                        {row.quests === "Yes" ? (
                          <span className="text-green-600 dark:text-green-400">Yes</span>
                        ) : (
                          <span className="text-muted-foreground">No</span>
                        )}
                      </td>
                      <td className="text-center p-4">
                        {row.mobile === "Yes" ? (
                          <span className="text-green-600 dark:text-green-400">Yes</span>
                        ) : row.mobile === "Partial" ? (
                          <span className="text-yellow-600 dark:text-yellow-400">Partial</span>
                        ) : (
                          <span className="text-muted-foreground">No</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Detailed Comparison Cards */}
          <section className="mb-16">
            <h2 className="text-2xl font-bold mb-6">Detailed Platform Comparisons</h2>
            <p className="text-muted-foreground mb-8 max-w-3xl">
              Explore in-depth comparisons of WorldForger against specific roleplay website alternatives. Each comparison covers features, pricing, and ideal use cases.
            </p>
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {alternativesList.map((alt) => (
                <Link
                  key={alt.slug}
                  href={`/alternatives/${alt.slug}`}
                  className="block rounded-2xl border bg-card p-8 shadow-sm hover:shadow-md hover:border-primary/50 transition-all"
                >
                  <h3 className="text-xl font-semibold mb-3 text-primary">
                    {alt.title.replace(" - ", ": ").split(":")[0]}
                  </h3>
                  <p className="text-muted-foreground text-sm line-clamp-3">
                    {alt.description}
                  </p>
                  <span className="inline-block mt-4 text-sm font-medium text-primary">
                    Compare WorldForger vs {alt.title.replace(" - ", ": ").split(":")[0].replace("WorldForger ", "").replace(" Alternative", "")} →
                  </span>
                </Link>
              ))}
            </div>
          </section>

          {/* Making the Switch Section */}
          <section className="mb-16 bg-card border rounded-2xl p-8">
            <h2 className="text-2xl font-bold mb-6">Making the Switch: Migration Tips</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-lg font-semibold mb-4">Tips for Migrating Your Community</h3>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">Plan Ahead:</span>
                    <span>Give your community advance notice. A 2-4 week heads-up lets members prepare and reduces confusion.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">Archive First:</span>
                    <span>Export and backup your existing content before making any changes. Most platforms allow data export.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">Parallel Run:</span>
                    <span>Consider running both platforms briefly so members can transition at their own pace.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">Staff First:</span>
                    <span>Have your staff team learn the new platform before the general community migrates.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">Celebrate the Move:</span>
                    <span>Frame migration as an exciting upgrade, not just a technical necessity.</span>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-4">What to Consider Before Moving</h3>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-primary">Content History:</span>
                    <span>Will your existing threads and posts transfer, or start fresh? Both approaches have merits.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary">Member Accounts:</span>
                    <span>How will members access the new platform? Consider SSO options or simplified signup.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary">URL Redirects:</span>
                    <span>If you have a custom domain, ensure links continue working or redirect properly.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary">Feature Parity:</span>
                    <span>Identify must-have features and nice-to-haves. Prioritize what matters most.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary">Support Availability:</span>
                    <span>Does the new platform offer migration assistance? WorldForger provides dedicated support for transitions.</span>
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* Internal Links Section */}
          <section className="mb-16">
            <h2 className="text-2xl font-bold mb-6">Learn More About Building Your Community</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <Link
                href="/guides/how-to-start-roleplay-community"
                className="block border rounded-xl p-6 hover:border-primary/50 transition-colors"
              >
                <h3 className="font-semibold mb-2">Starting a Roleplay Community</h3>
                <p className="text-sm text-muted-foreground">
                  Step-by-step guide to launching and growing a successful community from scratch.
                </p>
              </Link>
              <Link
                href="/guides/best-roleplay-forum-features"
                className="block border rounded-xl p-6 hover:border-primary/50 transition-colors"
              >
                <h3 className="font-semibold mb-2">Essential Forum Features</h3>
                <p className="text-sm text-muted-foreground">
                  The must-have features every serious roleplay platform needs in 2025.
                </p>
              </Link>
              <Link
                href="/guides/roleplay-community-management"
                className="block border rounded-xl p-6 hover:border-primary/50 transition-colors"
              >
                <h3 className="font-semibold mb-2">Community Management Tips</h3>
                <p className="text-sm text-muted-foreground">
                  Expert advice on moderation, engagement, and keeping your community thriving.
                </p>
              </Link>
            </div>
          </section>

          {/* CTA */}
          <div className="text-center">
            <h2 className="text-2xl font-bold mb-4">Ready to Try WorldForger?</h2>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
              See for yourself why communities are switching. Start free with no
              credit card required and experience the best roleplay platform built specifically for collaborative storytelling.
            </p>
            <NotifyCtaLink
              className="inline-flex items-center justify-center rounded-md bg-primary px-8 py-4 text-base font-semibold text-primary-foreground shadow-sm hover:bg-primary/90 transition-colors"
            >
              Start Free Today
            </NotifyCtaLink>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

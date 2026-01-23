import { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { alternatives } from "@/data/content-pages";
import { NotifyCtaLink } from "@/components/notify-cta-button";

export const metadata: Metadata = {
  title: "Guild Management Platform Alternatives - Compare GuildForger",
  description:
    "Compare GuildForger to other guild management platforms. Comprehensive comparison covering Discord, Guilded, Enjin, and more. Find the best platform for your gaming guild.",
  keywords: [
    "guild management platform comparison",
    "discord alternative for guilds",
    "guilded alternative",
    "enjin alternative",
    "best guild management platform",
    "guild website software",
    "gaming community platform",
    "dkp system",
    "raid management",
    "guild recruitment tools",
  ],
  openGraph: {
    title: "Guild Management Platform Alternatives - Compare GuildForger",
    description:
      "Compare GuildForger to other guild management platforms. See how we stack up against Discord, Guilded, Enjin, and more.",
  },
  alternates: {
    canonical: "https://guildforger.online/alternatives",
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
    name: "Chat Platforms",
    description: "Real-time communication tools that guilds use by default, but lack guild-specific management features like DKP, recruitment, and attendance tracking.",
    platforms: ["Discord", "Guilded"],
  },
  {
    name: "Guild Website Builders",
    description: "Dedicated platforms for creating guild websites with features like recruitment, roster management, and event scheduling.",
    platforms: ["Enjin", "Shivtr", "GamerLaunch"],
  },
  {
    name: "Spreadsheet Solutions",
    description: "Many guilds resort to Google Sheets or similar tools for tracking DKP, attendance, and rosters - functional but disconnected and manual.",
    platforms: ["Google Sheets", "Airtable"],
  },
];

// Comparison table data
const comparisonData = [
  { platform: "GuildForger", type: "All-in-One", recruitment: "Yes", dkp: "Yes", events: "Yes", mobile: "Yes" },
  { platform: "Discord", type: "Chat Platform", recruitment: "Bots", dkp: "Bots", events: "Limited", mobile: "Yes" },
  { platform: "Guilded", type: "Chat Platform", recruitment: "Basic", dkp: "No", events: "Yes", mobile: "Yes" },
  { platform: "Enjin", type: "Guild Website", recruitment: "Yes", dkp: "Paid", events: "Yes", mobile: "Partial" },
  { platform: "Google Sheets", type: "Manual", recruitment: "No", dkp: "Manual", events: "No", mobile: "Partial" },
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
        item: "https://guildforger.online",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Alternatives",
        item: "https://guildforger.online/alternatives",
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
      <main className="pt-32 pb-20">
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
              GuildForger vs The Competition
            </h1>
            <p className="mt-6 text-xl text-muted-foreground">
              See how GuildForger compares to other guild management solutions. We built
              something specifically for gaming guilds - here&apos;s why it matters.
            </p>
          </div>

          {/* Expanded Intro Section */}
          <section className="mb-16 max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold mb-6">Why Guild Leaders Look for Better Tools</h2>
            <div className="prose prose-lg dark:prose-invert max-w-none space-y-4 text-muted-foreground">
              <p>
                Every guild leader knows the struggle. You start with a Discord server, add some bots for DKP tracking, create Google Sheets for attendance, use a separate tool for applications... and suddenly you&apos;re managing a dozen different systems instead of focusing on your guild.
              </p>
              <p>
                The best guild management platforms bring everything together - recruitment, roster management, event scheduling, DKP systems, and member engagement - in one place. They understand that guild leaders need tools that work together seamlessly, not a patchwork of disconnected services.
              </p>
              <p>
                GuildForger approaches this differently than cobbling together Discord bots or using outdated guild website builders. We built our platform from the ground up for gaming guilds, with native support for raid scheduling, loot distribution, rank progression, and the organizational structures that serious guilds actually use.
              </p>
            </div>
          </section>

          {/* How to Choose Section */}
          <section className="mb-16 bg-card border rounded-2xl p-8">
            <h2 className="text-2xl font-bold mb-6">How to Choose the Right Guild Platform</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-lg font-semibold mb-4">Key Factors to Consider</h3>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">Features:</span>
                    <span>Does it have built-in DKP, attendance tracking, and recruitment, or will you need bots and external tools?</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">Integration:</span>
                    <span>Does it work alongside your existing Discord for voice, or try to replace everything?</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">Reliability:</span>
                    <span>Are features built-in and stable, or do you depend on third-party bots that break?</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">Organization:</span>
                    <span>Can you find information when you need it, or does everything disappear in chat scroll?</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">Mobile Experience:</span>
                    <span>Can officers manage the guild from their phones?</span>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-4">Questions to Ask Before Switching</h3>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-primary">1.</span>
                    <span>What guild management tasks are currently painful or time-consuming?</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary">2.</span>
                    <span>How many different tools/bots/sheets are you currently juggling?</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary">3.</span>
                    <span>What happens when a bot you depend on breaks or gets discontinued?</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary">4.</span>
                    <span>How will you bring your members along? Does the new platform integrate with Discord?</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary">5.</span>
                    <span>What&apos;s your budget, and what&apos;s included vs paid add-ons?</span>
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* Platform Categories Section */}
          <section className="mb-16">
            <h2 className="text-2xl font-bold mb-6">Types of Guild Management Solutions</h2>
            <p className="text-muted-foreground mb-8 max-w-3xl">
              Understanding the different approaches to guild management helps you decide what&apos;s right for your guild. Each has strengths and trade-offs.
            </p>
            <div className="grid md:grid-cols-3 gap-6">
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
            <h2 className="text-2xl font-bold mb-6">Quick Platform Comparison</h2>
            <p className="text-muted-foreground mb-8 max-w-3xl">
              This table provides a quick overview of how different guild management solutions compare across key features.
            </p>
            <div className="overflow-x-auto border rounded-xl">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b bg-muted/50">
                    <th className="text-left p-4 font-semibold">Platform</th>
                    <th className="text-left p-4 font-semibold">Type</th>
                    <th className="text-center p-4 font-semibold">Recruitment</th>
                    <th className="text-center p-4 font-semibold">DKP System</th>
                    <th className="text-center p-4 font-semibold">Events</th>
                    <th className="text-center p-4 font-semibold">Mobile</th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonData.map((row, index) => (
                    <tr key={row.platform} className={index % 2 === 0 ? "bg-background" : "bg-muted/30"}>
                      <td className="p-4 font-medium">
                        {row.platform === "GuildForger" ? (
                          <span className="text-primary">{row.platform}</span>
                        ) : (
                          row.platform
                        )}
                      </td>
                      <td className="p-4 text-muted-foreground">{row.type}</td>
                      <td className="text-center p-4">
                        {row.recruitment === "Yes" ? (
                          <span className="text-green-600 dark:text-green-400">Yes</span>
                        ) : row.recruitment === "Bots" || row.recruitment === "Basic" ? (
                          <span className="text-yellow-600 dark:text-yellow-400">{row.recruitment}</span>
                        ) : (
                          <span className="text-muted-foreground">{row.recruitment}</span>
                        )}
                      </td>
                      <td className="text-center p-4">
                        {row.dkp === "Yes" ? (
                          <span className="text-green-600 dark:text-green-400">Yes</span>
                        ) : row.dkp === "Bots" || row.dkp === "Paid" || row.dkp === "Manual" ? (
                          <span className="text-yellow-600 dark:text-yellow-400">{row.dkp}</span>
                        ) : (
                          <span className="text-muted-foreground">{row.dkp}</span>
                        )}
                      </td>
                      <td className="text-center p-4">
                        {row.events === "Yes" ? (
                          <span className="text-green-600 dark:text-green-400">Yes</span>
                        ) : row.events === "Limited" ? (
                          <span className="text-yellow-600 dark:text-yellow-400">{row.events}</span>
                        ) : (
                          <span className="text-muted-foreground">{row.events}</span>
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
              Explore in-depth comparisons of GuildForger against specific alternatives. Each comparison covers features, pricing, and ideal use cases.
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
                    View comparison →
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
                <h3 className="text-lg font-semibold mb-4">Tips for Transitioning Your Guild</h3>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">Keep Discord:</span>
                    <span>GuildForger works alongside Discord for voice chat. You don&apos;t need to move everyone at once.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">Start with Officers:</span>
                    <span>Have your leadership team learn the platform first before rolling out to the guild.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">Migrate Data:</span>
                    <span>Export your DKP history, roster data, and other records. We can help import them.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">Gradual Rollout:</span>
                    <span>Start with one feature (like events or recruitment) and expand from there.</span>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-4">What GuildForger Replaces</h3>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-primary">DKP Bots:</span>
                    <span>Built-in DKP, EPGP, and loot council systems - no bot maintenance required.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary">Google Sheets:</span>
                    <span>Roster management, attendance tracking, and reports built-in.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary">Application Forms:</span>
                    <span>Professional recruitment with customizable forms and approval workflows.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary">Event Bots:</span>
                    <span>Raid calendar with signups, role requirements, and attendance tracking.</span>
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* Internal Links Section */}
          <section className="mb-16">
            <h2 className="text-2xl font-bold mb-6">Learn More About Guild Management</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <Link
                href="/guides/how-to-build-gaming-guild"
                className="block border rounded-xl p-6 hover:border-primary/50 transition-colors"
              >
                <h3 className="font-semibold mb-2">Building a Gaming Guild</h3>
                <p className="text-sm text-muted-foreground">
                  Step-by-step guide to launching and growing a successful guild from scratch.
                </p>
              </Link>
              <Link
                href="/guides/guild-recruitment-strategies"
                className="block border rounded-xl p-6 hover:border-primary/50 transition-colors"
              >
                <h3 className="font-semibold mb-2">Recruitment Strategies</h3>
                <p className="text-sm text-muted-foreground">
                  Proven tactics to find and retain quality guild members.
                </p>
              </Link>
              <Link
                href="/use-cases"
                className="block border rounded-xl p-6 hover:border-primary/50 transition-colors"
              >
                <h3 className="font-semibold mb-2">Guild Use Cases</h3>
                <p className="text-sm text-muted-foreground">
                  See how different types of guilds use GuildForger.
                </p>
              </Link>
            </div>
          </section>

          {/* CTA */}
          <div className="text-center">
            <h2 className="text-2xl font-bold mb-4">Ready to Try GuildForger?</h2>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
              See for yourself why guilds are switching. Start free with no
              credit card required and experience the difference.
            </p>
            <NotifyCtaLink
              className="inline-flex items-center justify-center rounded-md bg-primary px-8 py-4 text-base font-semibold text-primary-foreground shadow-sm hover:bg-primary/90 transition-colors btn-glow"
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

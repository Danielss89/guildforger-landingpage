import { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { NotifyCtaButton } from "@/components/notify-cta-button";
import { Check, X, Minus, ArrowRight, ExternalLink } from "lucide-react";

export const metadata: Metadata = {
  title: "Roleplay Platform Comparison - WorldForger vs Alternatives",
  description:
    "Compare WorldForger to other roleplay platforms: RpNation, Discord, Myth-Weavers, RPG Crossing, Gamers Plane, OngoingWorlds, ProBoards, Jcink, and AI Roleplay. See features side-by-side.",
  keywords: [
    "roleplay platform comparison",
    "best roleplay platform",
    "roleplay forum comparison",
    "worldforger vs discord",
    "worldforger vs rpnation",
    "play by post platform comparison",
    "roleplay community software",
    "compare roleplay sites",
    "best forum for roleplay",
    "roleplay website features",
  ],
  openGraph: {
    title: "Roleplay Platform Comparison - WorldForger vs Alternatives",
    description:
      "Compare WorldForger to other roleplay platforms side-by-side. See which features each platform offers.",
    type: "website",
  },
  alternates: {
    canonical: "https://worldforger.online/compare",
  },
};

type FeatureStatus = "yes" | "no" | "partial" | "paid";

interface Platform {
  name: string;
  slug: string;
  type: "dedicated" | "general" | "chat" | "ai";
}

interface FeatureCategory {
  name: string;
  features: {
    name: string;
    description: string;
    platforms: Record<string, FeatureStatus>;
  }[];
}

const platforms: Platform[] = [
  { name: "WorldForger", slug: "worldforger", type: "dedicated" },
  { name: "RpNation", slug: "rpnation-alternative", type: "dedicated" },
  { name: "Discord", slug: "discord-alternative", type: "chat" },
  { name: "Myth-Weavers", slug: "mythweavers-alternative", type: "dedicated" },
  { name: "RPG Crossing", slug: "rpgcrossing-alternative", type: "dedicated" },
  { name: "Gamers Plane", slug: "gamersplane-alternative", type: "dedicated" },
  { name: "OngoingWorlds", slug: "ongoingworlds-alternative", type: "dedicated" },
  { name: "ProBoards", slug: "proboards-alternative", type: "general" },
  { name: "Jcink", slug: "jcink-alternative", type: "general" },
  { name: "AI Roleplay", slug: "ai-roleplay-alternative", type: "ai" },
];

const featureCategories: FeatureCategory[] = [
  {
    name: "Core Features",
    features: [
      {
        name: "Dedicated Forums",
        description: "Organized forum boards for roleplay threads",
        platforms: {
          worldforger: "yes",
          "rpnation-alternative": "yes",
          "discord-alternative": "no",
          "mythweavers-alternative": "yes",
          "rpgcrossing-alternative": "yes",
          "gamersplane-alternative": "yes",
          "ongoingworlds-alternative": "yes",
          "proboards-alternative": "yes",
          "jcink-alternative": "yes",
          "ai-roleplay-alternative": "no",
        },
      },
      {
        name: "Real-time Chat",
        description: "Instant messaging and live chat rooms",
        platforms: {
          worldforger: "yes",
          "rpnation-alternative": "no",
          "discord-alternative": "yes",
          "mythweavers-alternative": "partial",
          "rpgcrossing-alternative": "no",
          "gamersplane-alternative": "no",
          "ongoingworlds-alternative": "no",
          "proboards-alternative": "no",
          "jcink-alternative": "no",
          "ai-roleplay-alternative": "yes",
        },
      },
      {
        name: "Character Sheets",
        description: "Structured character profiles with custom fields",
        platforms: {
          worldforger: "yes",
          "rpnation-alternative": "partial",
          "discord-alternative": "no",
          "mythweavers-alternative": "yes",
          "rpgcrossing-alternative": "yes",
          "gamersplane-alternative": "yes",
          "ongoingworlds-alternative": "partial",
          "proboards-alternative": "no",
          "jcink-alternative": "partial",
          "ai-roleplay-alternative": "partial",
        },
      },
      {
        name: "Private Messaging",
        description: "Direct messages between members",
        platforms: {
          worldforger: "yes",
          "rpnation-alternative": "yes",
          "discord-alternative": "yes",
          "mythweavers-alternative": "yes",
          "rpgcrossing-alternative": "yes",
          "gamersplane-alternative": "yes",
          "ongoingworlds-alternative": "yes",
          "proboards-alternative": "yes",
          "jcink-alternative": "yes",
          "ai-roleplay-alternative": "no",
        },
      },
    ],
  },
  {
    name: "Game Systems",
    features: [
      {
        name: "Quest System",
        description: "Create missions with objectives and rewards",
        platforms: {
          worldforger: "yes",
          "rpnation-alternative": "no",
          "discord-alternative": "no",
          "mythweavers-alternative": "no",
          "rpgcrossing-alternative": "no",
          "gamersplane-alternative": "no",
          "ongoingworlds-alternative": "no",
          "proboards-alternative": "no",
          "jcink-alternative": "no",
          "ai-roleplay-alternative": "no",
        },
      },
      {
        name: "Virtual Economy",
        description: "Custom currencies, shops, and inventories",
        platforms: {
          worldforger: "yes",
          "rpnation-alternative": "partial",
          "discord-alternative": "no",
          "mythweavers-alternative": "no",
          "rpgcrossing-alternative": "no",
          "gamersplane-alternative": "no",
          "ongoingworlds-alternative": "no",
          "proboards-alternative": "no",
          "jcink-alternative": "no",
          "ai-roleplay-alternative": "no",
        },
      },
      {
        name: "Achievements",
        description: "Badges and awards for milestones",
        platforms: {
          worldforger: "yes",
          "rpnation-alternative": "partial",
          "discord-alternative": "no",
          "mythweavers-alternative": "no",
          "rpgcrossing-alternative": "no",
          "gamersplane-alternative": "no",
          "ongoingworlds-alternative": "no",
          "proboards-alternative": "no",
          "jcink-alternative": "no",
          "ai-roleplay-alternative": "no",
        },
      },
      {
        name: "Dice System",
        description: "Built-in dice rolling for tabletop mechanics",
        platforms: {
          worldforger: "yes",
          "rpnation-alternative": "yes",
          "discord-alternative": "partial",
          "mythweavers-alternative": "yes",
          "rpgcrossing-alternative": "yes",
          "gamersplane-alternative": "yes",
          "ongoingworlds-alternative": "no",
          "proboards-alternative": "no",
          "jcink-alternative": "no",
          "ai-roleplay-alternative": "no",
        },
      },
      {
        name: "XP & Levels",
        description: "Experience points and progression system",
        platforms: {
          worldforger: "yes",
          "rpnation-alternative": "no",
          "discord-alternative": "no",
          "mythweavers-alternative": "no",
          "rpgcrossing-alternative": "no",
          "gamersplane-alternative": "no",
          "ongoingworlds-alternative": "no",
          "proboards-alternative": "no",
          "jcink-alternative": "no",
          "ai-roleplay-alternative": "no",
        },
      },
    ],
  },
  {
    name: "Customization",
    features: [
      {
        name: "Custom Branding",
        description: "Your own logo, colors, and theme",
        platforms: {
          worldforger: "yes",
          "rpnation-alternative": "no",
          "discord-alternative": "partial",
          "mythweavers-alternative": "no",
          "rpgcrossing-alternative": "no",
          "gamersplane-alternative": "no",
          "ongoingworlds-alternative": "partial",
          "proboards-alternative": "yes",
          "jcink-alternative": "yes",
          "ai-roleplay-alternative": "no",
        },
      },
      {
        name: "Custom Domain",
        description: "Use your own domain name",
        platforms: {
          worldforger: "yes",
          "rpnation-alternative": "no",
          "discord-alternative": "no",
          "mythweavers-alternative": "no",
          "rpgcrossing-alternative": "no",
          "gamersplane-alternative": "no",
          "ongoingworlds-alternative": "no",
          "proboards-alternative": "paid",
          "jcink-alternative": "paid",
          "ai-roleplay-alternative": "no",
        },
      },
      {
        name: "No Coding Required",
        description: "Visual customization without HTML/CSS",
        platforms: {
          worldforger: "yes",
          "rpnation-alternative": "yes",
          "discord-alternative": "yes",
          "mythweavers-alternative": "yes",
          "rpgcrossing-alternative": "yes",
          "gamersplane-alternative": "yes",
          "ongoingworlds-alternative": "yes",
          "proboards-alternative": "partial",
          "jcink-alternative": "no",
          "ai-roleplay-alternative": "yes",
        },
      },
    ],
  },
  {
    name: "Platform & Access",
    features: [
      {
        name: "Mobile App",
        description: "Native mobile application",
        platforms: {
          worldforger: "yes",
          "rpnation-alternative": "no",
          "discord-alternative": "yes",
          "mythweavers-alternative": "no",
          "rpgcrossing-alternative": "no",
          "gamersplane-alternative": "no",
          "ongoingworlds-alternative": "no",
          "proboards-alternative": "no",
          "jcink-alternative": "no",
          "ai-roleplay-alternative": "yes",
        },
      },
      {
        name: "Mobile Responsive",
        description: "Works well on mobile browsers",
        platforms: {
          worldforger: "yes",
          "rpnation-alternative": "yes",
          "discord-alternative": "yes",
          "mythweavers-alternative": "partial",
          "rpgcrossing-alternative": "partial",
          "gamersplane-alternative": "partial",
          "ongoingworlds-alternative": "yes",
          "proboards-alternative": "partial",
          "jcink-alternative": "partial",
          "ai-roleplay-alternative": "yes",
        },
      },
      {
        name: "Free Tier",
        description: "Usable free plan available",
        platforms: {
          worldforger: "yes",
          "rpnation-alternative": "yes",
          "discord-alternative": "yes",
          "mythweavers-alternative": "yes",
          "rpgcrossing-alternative": "yes",
          "gamersplane-alternative": "yes",
          "ongoingworlds-alternative": "yes",
          "proboards-alternative": "yes",
          "jcink-alternative": "yes",
          "ai-roleplay-alternative": "partial",
        },
      },
      {
        name: "Ad-Free Experience",
        description: "No advertisements on free tier",
        platforms: {
          worldforger: "yes",
          "rpnation-alternative": "no",
          "discord-alternative": "partial",
          "mythweavers-alternative": "no",
          "rpgcrossing-alternative": "no",
          "gamersplane-alternative": "no",
          "ongoingworlds-alternative": "yes",
          "proboards-alternative": "no",
          "jcink-alternative": "no",
          "ai-roleplay-alternative": "no",
        },
      },
    ],
  },
  {
    name: "Community Features",
    features: [
      {
        name: "Own Your Community",
        description: "Dedicated space vs shared platform",
        platforms: {
          worldforger: "yes",
          "rpnation-alternative": "no",
          "discord-alternative": "yes",
          "mythweavers-alternative": "no",
          "rpgcrossing-alternative": "no",
          "gamersplane-alternative": "no",
          "ongoingworlds-alternative": "partial",
          "proboards-alternative": "yes",
          "jcink-alternative": "yes",
          "ai-roleplay-alternative": "no",
        },
      },
      {
        name: "Human Partners",
        description: "Real people for collaborative writing",
        platforms: {
          worldforger: "yes",
          "rpnation-alternative": "yes",
          "discord-alternative": "yes",
          "mythweavers-alternative": "yes",
          "rpgcrossing-alternative": "yes",
          "gamersplane-alternative": "yes",
          "ongoingworlds-alternative": "yes",
          "proboards-alternative": "yes",
          "jcink-alternative": "yes",
          "ai-roleplay-alternative": "no",
        },
      },
      {
        name: "SEO Discoverable",
        description: "Content indexed by search engines",
        platforms: {
          worldforger: "yes",
          "rpnation-alternative": "yes",
          "discord-alternative": "no",
          "mythweavers-alternative": "yes",
          "rpgcrossing-alternative": "yes",
          "gamersplane-alternative": "yes",
          "ongoingworlds-alternative": "yes",
          "proboards-alternative": "yes",
          "jcink-alternative": "yes",
          "ai-roleplay-alternative": "no",
        },
      },
    ],
  },
];

function FeatureIcon({ status }: { status: FeatureStatus }) {
  switch (status) {
    case "yes":
      return (
        <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400">
          <Check className="w-4 h-4" />
        </span>
      );
    case "no":
      return (
        <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400">
          <X className="w-4 h-4" />
        </span>
      );
    case "partial":
      return (
        <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-yellow-100 text-yellow-600 dark:bg-yellow-900/30 dark:text-yellow-400">
          <Minus className="w-4 h-4" />
        </span>
      );
    case "paid":
      return (
        <span className="inline-flex items-center justify-center px-2 h-6 rounded-full bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400 text-xs font-medium">
          $
        </span>
      );
  }
}

export default function ComparePage() {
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
        name: "Platform Comparison",
        item: "https://worldforger.online/compare",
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
            <span className="text-foreground">Platform Comparison</span>
          </nav>

          {/* Header */}
          <div className="mx-auto max-w-3xl text-center mb-16">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
              Roleplay Platform Comparison
            </h1>
            <p className="mt-6 text-xl text-muted-foreground">
              See how WorldForger compares to other roleplay platforms. We built
              something specifically for roleplay communities - here&apos;s the
              feature breakdown.
            </p>
          </div>

          {/* Legend */}
          <div className="flex flex-wrap justify-center gap-6 mb-12 p-4 rounded-lg bg-muted/50">
            <div className="flex items-center gap-2">
              <FeatureIcon status="yes" />
              <span className="text-sm">Full Support</span>
            </div>
            <div className="flex items-center gap-2">
              <FeatureIcon status="partial" />
              <span className="text-sm">Partial / Limited</span>
            </div>
            <div className="flex items-center gap-2">
              <FeatureIcon status="no" />
              <span className="text-sm">Not Available</span>
            </div>
            <div className="flex items-center gap-2">
              <FeatureIcon status="paid" />
              <span className="text-sm">Paid Add-on</span>
            </div>
          </div>

          {/* Comparison Tables by Category */}
          {featureCategories.map((category) => (
            <div key={category.name} className="mb-16">
              <h2 className="text-2xl font-bold mb-6">{category.name}</h2>
              <div className="overflow-x-auto rounded-lg border">
                <table className="w-full min-w-[800px]">
                  <thead>
                    <tr className="bg-muted/50">
                      <th className="text-left p-4 font-semibold sticky left-0 bg-muted/50 min-w-[200px]">
                        Feature
                      </th>
                      {platforms.map((platform) => (
                        <th
                          key={platform.slug}
                          className={`p-4 text-center font-semibold min-w-[100px] ${
                            platform.slug === "worldforger"
                              ? "bg-primary/10"
                              : ""
                          }`}
                        >
                          {platform.slug === "worldforger" ? (
                            <span className="text-primary">{platform.name}</span>
                          ) : (
                            <Link
                              href={`/alternatives/${platform.slug}`}
                              className="hover:text-primary hover:underline"
                            >
                              {platform.name}
                            </Link>
                          )}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {category.features.map((feature, index) => (
                      <tr
                        key={feature.name}
                        className={index % 2 === 0 ? "bg-card" : "bg-muted/20"}
                      >
                        <td className="p-4 sticky left-0 bg-inherit">
                          <div className="font-medium">{feature.name}</div>
                          <div className="text-sm text-muted-foreground">
                            {feature.description}
                          </div>
                        </td>
                        {platforms.map((platform) => (
                          <td
                            key={platform.slug}
                            className={`p-4 text-center ${
                              platform.slug === "worldforger"
                                ? "bg-primary/5"
                                : ""
                            }`}
                          >
                            <FeatureIcon
                              status={feature.platforms[platform.slug]}
                            />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}

          {/* Individual Platform Links */}
          <div className="mt-20">
            <h2 className="text-2xl font-bold mb-8 text-center">
              Detailed Platform Comparisons
            </h2>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {platforms
                .filter((p) => p.slug !== "worldforger")
                .map((platform) => (
                  <Link
                    key={platform.slug}
                    href={`/alternatives/${platform.slug}`}
                    className="flex items-center justify-between rounded-lg border p-4 hover:border-primary/50 hover:shadow-sm transition-all group"
                  >
                    <div>
                      <span className="font-medium group-hover:text-primary">
                        WorldForger vs {platform.name}
                      </span>
                      <span className="block text-sm text-muted-foreground mt-1">
                        {platform.type === "dedicated" && "Dedicated RP Platform"}
                        {platform.type === "general" && "General Forum Software"}
                        {platform.type === "chat" && "Chat Platform"}
                        {platform.type === "ai" && "AI Roleplay"}
                      </span>
                    </div>
                    <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-primary" />
                  </Link>
                ))}
            </div>
          </div>

          {/* CTA */}
          <div className="mt-20 rounded-2xl bg-gradient-to-r from-primary/10 to-primary/5 p-8 lg:p-12 text-center">
            <h2 className="text-3xl font-bold mb-4">Ready to Try WorldForger?</h2>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto text-lg">
              See for yourself why communities are switching. Start free with no
              credit card required and experience the difference.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <NotifyCtaButton size="lg">
                Start Free Today
                <ArrowRight className="ml-2 h-5 w-5" />
              </NotifyCtaButton>
              <Link
                href="/features"
                className="inline-flex items-center justify-center rounded-md border px-8 py-3 font-semibold hover:bg-muted transition-colors"
              >
                Explore WorldForger Features
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

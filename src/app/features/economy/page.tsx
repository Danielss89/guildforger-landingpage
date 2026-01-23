import { Metadata } from "next";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { NotifyCtaButton } from "@/components/notify-cta-button";
import Link from "next/link";
import {
  ShoppingBag,
  Coins,
  Package,
  Store,
  TrendingUp,
  Gift,
  ArrowRight,
  CheckCircle2,
  Lightbulb,
  Target,
  BookOpen,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Virtual Economy System - Currencies, Shops & Items | WorldForger",
  description:
    "Create a thriving virtual economy for your roleplay community. Custom currencies, player-run shops, item inventories, and automated rewards.",
  keywords: [
    "virtual economy roleplay",
    "rp currency system",
    "roleplay shop system",
    "virtual items roleplay",
    "rp economy software",
    "character inventory system",
    "roleplay marketplace",
  ],
  alternates: {
    canonical: "https://worldforger.online/features/economy",
  },
  openGraph: {
    title: "Virtual Economy - Build Your World's Marketplace",
    description:
      "Create custom currencies, shops, and inventories for your roleplay community. A complete economy system.",
    type: "website",
  },
};

const benefits = [
  {
    icon: Coins,
    title: "Custom Currencies",
    description:
      "Create currencies that fit your world - gold coins, galactic credits, souls, magical essence, or whatever your setting demands. Support multiple currencies with custom names, symbols, icons, and conversion rates. Whether your medieval fantasy needs gold, silver, and copper or your sci-fi setting uses credits and rare minerals, build the monetary system that makes sense for your world.",
  },
  {
    icon: Store,
    title: "Flexible Shop System",
    description:
      "Set up NPC-run shops with fixed inventories or enable player-run stores for a dynamic marketplace. Manage stock levels, scheduled availability windows, pricing tiers, and purchase restrictions. Create general stores, specialized vendors, black markets, auction houses, or any commerce model your economy requires.",
  },
  {
    icon: Package,
    title: "Item Inventories",
    description:
      "Characters have persistent inventories where purchased and earned items live. Create items with rich descriptions, images, stat effects, rarity levels, and usage restrictions. Items can be consumable, equippable, tradeable, or purely cosmetic. Track item quantities, conditions, and history across your entire community.",
  },
  {
    icon: Gift,
    title: "Automated Rewards",
    description:
      "Reward posting activity, quest completion, daily logins, achievements, or any trackable action with automatic currency payouts. Configure reward amounts, caps, and cooldowns. Incentivize the behaviors you want to see in your community while giving players tangible progress for their participation.",
  },
  {
    icon: TrendingUp,
    title: "Complete Transaction History",
    description:
      "Full logging of every transaction - purchases, sales, trades, rewards, gifts, and staff adjustments. Staff can review economic activity, identify issues, reverse fraudulent transactions, and maintain a healthy economy. Players see their own transaction history for transparency and record-keeping.",
  },
  {
    icon: ShoppingBag,
    title: "Player Trading",
    description:
      "Let players trade items and currency with each other directly. Safe, logged transactions with acceptance workflows prevent scams and disputes. Set trading restrictions by item type, player level, or community standing. Enable or disable features like gifting, bartering, or currency exchange.",
  },
];

const howItWorks = [
  {
    step: "1",
    title: "Design Your Currency System",
    description:
      "Create one or more currencies with names, symbols, icons, and starting values that fit your world. Set up currency denominations if needed - perhaps 100 copper equals 1 silver, and 100 silver equals 1 gold. Configure whether currencies can be traded between players, converted to other currencies, or are bound to specific systems like quest rewards only.",
  },
  {
    step: "2",
    title: "Create Your Items",
    description:
      "Build your item catalog with detailed entries for everything players can own. Set item properties like rarity, value, weight, effects, and usage restrictions. Create item categories for organization - weapons, armor, consumables, crafting materials, collectibles. Upload images and write descriptions that bring items to life within your world's lore.",
  },
  {
    step: "3",
    title: "Stock Your Shops",
    description:
      "Create shops and fill them with items. NPC shops can have unlimited or limited stock, special pricing for certain member groups, and scheduled availability for seasonal items. Enable player shops so members can sell items they have earned or crafted. Set up auction systems for rare items that deserve competitive bidding.",
  },
  {
    step: "4",
    title: "Configure Earning Methods",
    description:
      "Define how players earn currency. Set up activity rewards for posting in forums, completing quests, winning events, or achieving milestones. Configure daily login bonuses, referral rewards, or staff-granted stipends. Balance earning rates to maintain a healthy economy where currency has meaningful value.",
  },
  {
    step: "5",
    title: "Monitor & Adjust",
    description:
      "Use economic dashboards to track currency in circulation, popular items, transaction volumes, and wealth distribution. Identify inflation risks, underperforming shops, or overpowered reward rates. Make adjustments to keep your economy engaging without becoming trivial or frustrating.",
  },
];

const proTips = [
  {
    title: "Start with Currency Sinks",
    description:
      "Plan how currency leaves the economy, not just how it enters. Without ways to spend money - shops, services, entry fees, consumables - inflation will make currency worthless. Desirable items and ongoing costs keep the economy healthy and give earning meaning.",
  },
  {
    title: "Tier Your Rewards",
    description:
      "Vary reward amounts based on contribution quality. A 100-word post might earn 5 gold, while a 500-word detailed scene earns 25 gold. This encourages quality over quantity and prevents low-effort farming while still rewarding consistent participation.",
  },
  {
    title: "Create Exclusive Items",
    description:
      "Some items should be rare and desirable - limited edition event rewards, achievement unlocks, or high-tier shop items. These aspirational goals motivate long-term engagement as players work toward owning something special.",
  },
  {
    title: "Enable Player Commerce",
    description:
      "When players can sell to each other, the economy becomes self-sustaining. Someone who earns lots of a specific item can sell excess to someone who wants it. This creates natural market dynamics and social connections through trade.",
  },
];

const useCases = [
  {
    genre: "Medieval Fantasy",
    examples: [
      "Gold, silver, and copper coin systems",
      "Blacksmith and potion shop inventories",
      "Rare magical item auctions",
      "Guild banking and treasury systems",
      "Crafting material gathering and trading",
    ],
  },
  {
    genre: "Science Fiction",
    examples: [
      "Galactic credits and faction currencies",
      "Ship parts and modification shops",
      "Black market for contraband items",
      "Corporate salary and bounty systems",
      "Resource extraction and refinement",
    ],
  },
  {
    genre: "Modern & Urban",
    examples: [
      "Dollar-based realistic economies",
      "Property and vehicle ownership",
      "Business simulation and employment",
      "Luxury goods and status symbols",
      "Criminal enterprise income streams",
    ],
  },
  {
    genre: "School & Academy",
    examples: [
      "House points and merit systems",
      "School store with supplies and treats",
      "Club funding and event budgets",
      "Achievement badges and rewards",
      "Special privilege purchasing",
    ],
  },
];

const relatedLinks = [
  {
    title: "Quest System",
    href: "/features/quests",
    description: "Quests that reward currency",
  },
  {
    title: "Character Sheets",
    href: "/features/character-sheets",
    description: "Display wealth on profiles",
  },
  {
    title: "Forums",
    href: "/features/forums",
    description: "Earn currency by posting",
  },
  {
    title: "Fantasy Roleplay",
    href: "/use-cases/fantasy-roleplay",
    description: "Gold economies for fantasy worlds",
  },
];

export default function EconomyFeaturePage() {
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Features", href: "/features" },
    { label: "Economy" },
  ];

  const webPageJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Virtual Economy System",
    description:
      "Create a thriving virtual economy for your roleplay community with custom currencies, shops, and items.",
    url: "https://worldforger.online/features/economy",
    isPartOf: {
      "@type": "WebSite",
      name: "WorldForger",
      url: "https://worldforger.online",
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
        </div>

        {/* Hero Section */}
        <section className="mx-auto max-w-7xl px-6 lg:px-8 mb-20">
          <div className="mx-auto max-w-3xl text-center">
            <div className="flex justify-center mb-6">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <Coins className="h-8 w-8" />
              </div>
            </div>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl mb-6">
              Virtual Economy System{" "}
              <span className="gradient-text">for Immersive Worlds</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed mb-6">
              Build a thriving economy with custom currencies, shops, and item inventories.
              Reward player activity, enable trading, and add a layer of depth that makes
              your world feel alive. The complete RP currency system for communities that
              want economic gameplay alongside storytelling.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              A well-designed virtual economy transforms how players engage with your world.
              Characters work toward goals, save for purchases, trade with each other, and
              make meaningful choices about how to spend their hard-earned wealth. Economy
              systems create natural motivation loops that keep players coming back day after
              day, even between major story events.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              WorldForger&apos;s economy tools give you complete control over how wealth works
              in your setting. Create fantasy gold systems, sci-fi credit economies, modern
              salary structures, or entirely unique resource models. Define what players can
              buy, how they earn, and what trading looks like - all tailored to make your
              world&apos;s economy feel authentic and engaging.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
              <NotifyCtaButton size="lg">
                Build Your Economy Free
                <ArrowRight className="ml-2 h-4 w-4" />
              </NotifyCtaButton>
              <Link
                href="/features"
                className="inline-flex items-center justify-center rounded-md border px-6 py-3 text-sm font-semibold hover:bg-muted transition-colors"
              >
                Explore All Roleplay Features
              </Link>
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-16 bg-muted/30">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tight">
                A Complete Economy Toolkit
              </h2>
              <p className="mt-4 text-muted-foreground">
                Everything you need to run a functioning roleplay economy system
                that enhances immersion and drives engagement.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {benefits.map((benefit) => (
                <div
                  key={benefit.title}
                  className="bg-card rounded-2xl border p-8 card-hover"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary mb-4">
                    <benefit.icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{benefit.title}</h3>
                  <p className="text-muted-foreground text-sm">
                    {benefit.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section className="py-16">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tight">
                How to Build Your Virtual Economy
              </h2>
              <p className="mt-4 text-muted-foreground">
                From currency creation to bustling marketplace in five steps.
              </p>
            </div>

            <div className="space-y-8">
              {howItWorks.map((step) => (
                <div key={step.step} className="relative flex gap-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold flex-shrink-0">
                    {step.step}
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                    <p className="text-muted-foreground">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Pro Tips Section */}
        <section className="py-16 bg-muted/30">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-12">
              <div className="flex justify-center mb-4">
                <Lightbulb className="h-8 w-8 text-primary" />
              </div>
              <h2 className="text-3xl font-bold tracking-tight">
                Pro Tips for Economy Design
              </h2>
              <p className="mt-4 text-muted-foreground">
                Best practices for creating balanced, engaging virtual economies.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {proTips.map((tip, index) => (
                <div
                  key={index}
                  className="bg-card rounded-xl border p-6"
                >
                  <h3 className="text-lg font-semibold mb-2">{tip.title}</h3>
                  <p className="text-muted-foreground text-sm">{tip.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Use Cases Section */}
        <section className="py-16">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-12">
              <div className="flex justify-center mb-4">
                <Target className="h-8 w-8 text-primary" />
              </div>
              <h2 className="text-3xl font-bold tracking-tight">
                Economy Ideas for Every World
              </h2>
              <p className="mt-4 text-muted-foreground">
                See how different roleplay settings implement their virtual economies.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
              {useCases.map((useCase, index) => (
                <div
                  key={index}
                  className="bg-card rounded-2xl border p-6"
                >
                  <h3 className="text-xl font-semibold mb-4">{useCase.genre}</h3>
                  <ul className="space-y-2">
                    {useCase.examples.map((example, exIndex) => (
                      <li key={exIndex} className="flex items-start gap-3">
                        <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-muted-foreground">{example}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Economy Matters Section */}
        <section className="py-16 bg-muted/30">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-3xl">
              <div className="flex justify-center mb-4">
                <BookOpen className="h-8 w-8 text-primary" />
              </div>
              <h2 className="text-3xl font-bold tracking-tight text-center mb-8">
                Why Virtual Economies Enhance Roleplay
              </h2>
              <div className="prose prose-lg dark:prose-invert mx-auto">
                <p className="text-muted-foreground">
                  An economy gives characters something to do between scenes. In pure narrative
                  roleplay, engagement happens only when players actively write together. But
                  with an economy, there is always something to work toward - saving for that
                  rare item, restocking supplies, or building wealth for a future goal. This
                  secondary layer of engagement keeps players connected even during quiet periods.
                </p>
                <p className="text-muted-foreground">
                  Economies also create natural story hooks. A character who needs money might
                  take a risky job. Someone who finds a rare item must decide whether to keep it,
                  sell it, or use it as leverage. Wealth disparities between characters create
                  organic social dynamics - patronage, envy, generosity, or exploitation. These
                  economic relationships become story relationships.
                </p>
                <p className="text-muted-foreground">
                  Finally, economies reward participation fairly. In communities without progression
                  systems, long-time members have nothing to show for years of contribution except
                  reputation. An economy lets dedicated players accumulate visible proof of their
                  investment - rare items, impressive inventories, and the resources to fund
                  ambitious storylines. This tangible progress validates time spent and encourages
                  continued engagement.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Related Links */}
        <section className="py-16">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <h2 className="text-xl font-bold mb-6">Related Features & Resources</h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {relatedLinks.map((link, index) => (
                <Link
                  key={index}
                  href={link.href}
                  className="block rounded-lg border p-4 hover:border-primary/50 hover:shadow-sm transition-all"
                >
                  <span className="font-medium text-primary hover:underline">
                    {link.title}
                  </span>
                  <p className="text-sm text-muted-foreground mt-1">
                    {link.description}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-primary">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-bold tracking-tight text-primary-foreground">
                Ready to Build Your Economy?
              </h2>
              <p className="mt-6 text-lg text-primary-foreground/80">
                Create currencies, stock shops, and watch your world&apos;s economy flourish.
                Start free today.
              </p>
              <div className="mt-10">
                <NotifyCtaButton
                  size="xl"
                  className="bg-white text-primary hover:bg-white/90"
                >
                  Launch Your Economy
                  <ArrowRight className="ml-2 h-5 w-5" />
                </NotifyCtaButton>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

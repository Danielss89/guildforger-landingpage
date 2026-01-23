import { Metadata } from "next";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { NotifyCtaButton } from "@/components/notify-cta-button";
import Link from "next/link";
import {
  MessageSquare,
  Users,
  Shield,
  FolderTree,
  Sparkles,
  Clock,
  ArrowRight,
  CheckCircle2,
  Lock,
  Lightbulb,
  Target,
  BookOpen,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Guild Forums - Organized Discussion Boards for Gaming Communities | GuildForger",
  description:
    "Build organized guild forums with role-based permissions, announcement boards, strategy guides, and member discussions. The best forum software for gaming guilds.",
  keywords: [
    "guild forum software",
    "gaming community forums",
    "guild discussion boards",
    "mmo guild forums",
    "esports team forums",
    "clan forum platform",
    "guild announcement board",
  ],
  alternates: {
    canonical: "https://guildforger.online/features/forums",
  },
  openGraph: {
    title: "Guild Forums - Built for Gaming Communities",
    description:
      "Create organized guild forums with permissions, announcements, and strategy guides. Perfect for any gaming guild.",
    type: "website",
  },
};

const benefits = [
  {
    icon: FolderTree,
    title: "Unlimited Categories & Boards",
    description:
      "Organize your guild with nested categories, boards, and subforums. Create dedicated spaces for announcements, strategy discussions, recruitment, and social chat. Structure your forums to match your guild's divisions, game modes, or raid teams - creating intuitive navigation for all members.",
  },
  {
    icon: Users,
    title: "Role-Based Access",
    description:
      "Control forum access by guild rank. Officers can discuss leadership matters privately, while public recruitment forums attract new members. Create rank-restricted areas for raiders, PvP teams, or specific game divisions. Members see only what they should see.",
  },
  {
    icon: Shield,
    title: "Granular Permissions",
    description:
      "Control who can view, post, and moderate each forum with precision. Create private areas for officer planning, member-only spaces for guild discussions, or public forums for recruitment. Permissions cascade through your rank hierarchy while allowing overrides where needed.",
  },
  {
    icon: Sparkles,
    title: "Rich Text Editor",
    description:
      "Format posts with bold, italic, headers, quotes, and more. Embed images, create strategy diagrams, and share boss guides with proper formatting. The editor supports templates for consistent formatting across your guild's documentation.",
  },
  {
    icon: Clock,
    title: "Thread Tracking & Notifications",
    description:
      "Never miss important guild discussions. See unread posts at a glance, subscribe to threads you care about, and receive notifications when someone replies. Track which topics need officer attention and maintain awareness of guild activity.",
  },
  {
    icon: Lock,
    title: "Private Officer Discussions",
    description:
      "Create officer-only threads for sensitive guild matters. Perfect for discussing promotions, addressing member issues, or planning surprise events. Private threads remain invisible to regular members while allowing leadership collaboration.",
  },
];

const howItWorks = [
  {
    step: "1",
    title: "Design Your Forum Structure",
    description:
      "Start by mapping your guild's needs to your forum layout. Create top-level categories for major topics: Announcements, Strategy & Guides, Recruitment, Social, and Officer sections. Within each category, add boards for specific topics. A raid guild might have separate forums for each raid tier or boss.",
  },
  {
    step: "2",
    title: "Configure Permissions & Access",
    description:
      "Define who can access each forum based on guild rank. Create public areas visible to guests for recruitment, member-only spaces for guild discussions, officer areas for leadership coordination, and raid-team forums for progression groups. Set posting requirements and moderation rules for each section.",
  },
  {
    step: "3",
    title: "Establish Posting Guidelines",
    description:
      "Set up post templates and formatting standards for different forum areas. Strategy forums might require specific formatting for guides. Recruitment threads can have application templates. Pin important rules, loot policies, and raid schedules where they're most relevant.",
  },
  {
    step: "4",
    title: "Launch & Populate Content",
    description:
      "Invite your officers and start creating foundational content. Post guild rules, loot distribution policies, and strategy guides. Create sticky threads with important information. As activity grows, add new forums for emerging needs, archive old content, and reorganize based on guild evolution.",
  },
  {
    step: "5",
    title: "Monitor & Moderate",
    description:
      "Use moderation tools to maintain community standards. Review new posts, manage reported content, and keep discussions productive. Activity dashboards show which forums are active and which need attention. Automated tools flag potential issues while preserving community culture.",
  },
];

const proTips = [
  {
    title: "Create Strategy Archives",
    description:
      "Keep boss guides and strategy discussions organized by raid tier or game mode. When new content releases, you'll have a natural place for new guides while preserving old strategies for reference or returning players.",
  },
  {
    title: "Use Announcement Templates",
    description:
      "Create templates for recurring announcements - raid schedules, DKP updates, recruitment status. Consistent formatting helps members quickly find the information they need without reading every post.",
  },
  {
    title: "Pin Important Resources",
    description:
      "Pin guild rules, loot policies, contact information, and essential resources at the top of relevant forums. New members should be able to find everything they need without asking in chat.",
  },
  {
    title: "Archive Completed Content",
    description:
      "Move outdated guides, completed recruitment threads, and old announcements to archive sections. This keeps active forums clean while preserving guild history for reference.",
  },
];

const useCases = [
  {
    genre: "MMO Raid Guilds",
    examples: [
      "Raid announcements and scheduling",
      "Boss strategy guides by tier",
      "Class and role discussions",
      "Loot council and DKP records",
      "Officer planning forums",
    ],
  },
  {
    genre: "Esports Teams",
    examples: [
      "Match schedules and results",
      "VOD review and analysis threads",
      "Team roster and tryout forums",
      "Strategy and meta discussions",
      "Sponsor and management sections",
    ],
  },
  {
    genre: "Gaming Clans",
    examples: [
      "Game-specific division forums",
      "Recruitment and applications",
      "Event planning and coordination",
      "General discussion and social",
      "Leadership and admin sections",
    ],
  },
  {
    genre: "Multi-Game Communities",
    examples: [
      "Separate forums per game",
      "Cross-game community events",
      "Division leader coordination",
      "New game launch discussions",
      "Community-wide announcements",
    ],
  },
];

const relatedLinks = [
  {
    title: "All Features",
    href: "/features",
    description: "Explore all GuildForger features and tools",
  },
  {
    title: "Guild Building Guide",
    href: "/guides/how-to-build-gaming-guild",
    description: "Learn how to build a successful gaming guild",
  },
  {
    title: "Use Cases",
    href: "/use-cases",
    description: "See how different guilds use GuildForger",
  },
  {
    title: "MMO Guild Platform",
    href: "/use-cases/mmo-guild",
    description: "See how MMO guilds use GuildForger",
  },
];

export default function ForumsFeaturePage() {
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Features", href: "/features" },
    { label: "Forums" },
  ];

  // WebPage schema
  const webPageJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Guild Forum Software",
    description:
      "Build organized guild forums with role-based permissions, announcement boards, strategy guides, and member discussions.",
    url: "https://guildforger.online/features/forums",
    isPartOf: {
      "@type": "WebSite",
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
        {/* Breadcrumbs */}
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} />
        </div>

        {/* Hero Section */}
        <section className="mx-auto max-w-7xl px-6 lg:px-8 mb-20">
          <div className="mx-auto max-w-3xl text-center">
            <div className="flex justify-center mb-6">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <MessageSquare className="h-8 w-8" />
              </div>
            </div>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl mb-6">
              Guild Forums{" "}
              <span className="gradient-text">Built for Gaming Communities</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed mb-6">
              Create organized, structured forums designed specifically for gaming guilds.
              Separate announcements from discussions, control access by rank, and give your
              members the perfect space to coordinate and connect.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              While Discord is great for quick chat, important information gets buried in the scroll.
              Forums preserve strategy guides, loot policies, and guild announcements where members
              can actually find them. GuildForger&apos;s guild forums combine permanent, organized
              content with the structure serious guilds need.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Whether you&apos;re running an MMO raid guild, an esports team, a competitive clan,
              or a multi-game community, our forum software provides the organizational tools you need.
              Create forums that match your guild&apos;s structure, enforce posting standards, and build
              a knowledge base that helps members succeed.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
              <NotifyCtaButton size="lg">
                Start Your Forum Free
                <ArrowRight className="ml-2 h-4 w-4" />
              </NotifyCtaButton>
              <Link
                href="/features"
                className="inline-flex items-center justify-center rounded-md border px-6 py-3 text-sm font-semibold hover:bg-muted transition-colors"
              >
                Explore All Guild Features
              </Link>
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-16 bg-muted/30">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tight">
                Everything Your Guild Forum Needs
              </h2>
              <p className="mt-4 text-muted-foreground">
                Purpose-built features that make running a guild forum easier than ever.
                No workarounds, no plugins - just tools designed for gaming communities.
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
                How to Build Your Guild Forum
              </h2>
              <p className="mt-4 text-muted-foreground">
                Get your guild forums up and running in minutes. Follow these steps to create
                an organized, effective space for your community.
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
                Pro Tips for Forum Success
              </h2>
              <p className="mt-4 text-muted-foreground">
                Best practices from experienced guild leaders and officers.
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
                Forum Structures for Every Guild Type
              </h2>
              <p className="mt-4 text-muted-foreground">
                See how different gaming communities organize their forums to match their needs.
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

        {/* Why Forums Matter Section */}
        <section className="py-16 bg-muted/30">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-3xl">
              <div className="flex justify-center mb-4">
                <BookOpen className="h-8 w-8 text-primary" />
              </div>
              <h2 className="text-3xl font-bold tracking-tight text-center mb-8">
                Why Guild Forums Still Matter
              </h2>
              <div className="prose prose-lg dark:prose-invert mx-auto">
                <p className="text-muted-foreground">
                  In an age of Discord and instant messaging, guild forums serve a purpose that
                  chat cannot: permanence and organization. Important announcements don&apos;t get
                  lost in chat scroll. Strategy guides stay organized and searchable. Loot policies
                  and guild rules live where members can actually find them.
                </p>
                <p className="text-muted-foreground">
                  Forums also provide structure that helps guilds operate efficiently. Recruitment
                  applications can follow templates. Strategy discussions stay organized by topic.
                  Officer conversations happen privately without cluttering general chat. New members
                  can browse existing content to learn guild culture before asking questions.
                </p>
                <p className="text-muted-foreground">
                  The best guilds use both chat and forums, each for their strengths. Discord for
                  real-time coordination during raids. Forums for the persistent information that
                  makes a guild run smoothly. GuildForger brings both together in one platform,
                  so you don&apos;t have to manage multiple services.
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
                Ready to Build Your Guild Forum?
              </h2>
              <p className="mt-6 text-lg text-primary-foreground/80">
                Join guilds using GuildForger for organized, effective communication.
                Start free and upgrade as your guild grows.
              </p>
              <div className="mt-10">
                <NotifyCtaButton
                  size="xl"
                  className="bg-white text-primary hover:bg-white/90"
                >
                  Create Your Forum Free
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

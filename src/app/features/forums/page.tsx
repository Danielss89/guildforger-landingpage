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
  title: "Roleplay Forum Software - Create Organized RP Communities | WorldForger",
  description:
    "Build professional roleplay forums with IC/OOC separation, granular permissions, rich text editing, and thread tracking. The best forum software for roleplay communities.",
  keywords: [
    "roleplay forum software",
    "rp forum builder",
    "roleplay community forums",
    "ic ooc forum",
    "roleplay forum hosting",
    "forum based roleplay",
    "roleplay forum platform",
  ],
  alternates: {
    canonical: "https://worldforger.online/features/forums",
  },
  openGraph: {
    title: "Roleplay Forum Software - Built for Storytellers",
    description:
      "Create organized roleplay forums with IC/OOC separation, permissions, and rich editing. Perfect for any roleplay community.",
    type: "website",
  },
};

const benefits = [
  {
    icon: FolderTree,
    title: "Unlimited Categories & Boards",
    description:
      "Organize your community with nested categories, boards, and subforums. Create dedicated spaces for different locations, storylines, or member groups. Unlike generic forum software, WorldForger lets you structure your forums to match your world's geography, factions, or timeline - creating an intuitive navigation experience that draws players deeper into your setting.",
  },
  {
    icon: Users,
    title: "IC & OOC Separation",
    description:
      "Keep in-character roleplay separate from out-of-character discussions. This fundamental separation helps members find what they need and maintain immersion during scenes. Designate forums as IC-only, OOC-only, or mixed, and let players mentally switch between storytelling mode and social mode without confusion.",
  },
  {
    icon: Shield,
    title: "Granular Permissions",
    description:
      "Control who can view, post, and moderate each forum with precision. Create private areas for staff planning, approved member sections for vetted roleplayers, or faction-restricted zones for in-world secrecy. Permissions cascade naturally through your hierarchy while allowing overrides where needed.",
  },
  {
    icon: Sparkles,
    title: "Rich Text Editor",
    description:
      "Format posts with bold, italic, headers, quotes, and more. Embed images, create character dialogue formatting with custom colors, and bring your collaborative writing to life. The editor supports templates for consistent post formatting across your community, making it easy to maintain a polished, professional look.",
  },
  {
    icon: Clock,
    title: "Thread Tracking & Notifications",
    description:
      "Never lose track of active threads across your forum. See unread posts at a glance, subscribe to threads you care about, and receive notifications when someone replies to your scenes. Track which characters are involved in which threads and maintain awareness of your community's storytelling activity.",
  },
  {
    icon: Lock,
    title: "Private Threads & Scenes",
    description:
      "Create invitation-only threads for private roleplay scenes between specific characters. Perfect for sensitive storylines, one-on-one romantic plots, or secretive in-world meetings. Private threads remain invisible to non-participants while still being moderated by staff when necessary.",
  },
];

const howItWorks = [
  {
    step: "1",
    title: "Design Your Forum Structure",
    description:
      "Start by mapping your world to your forum layout. Create top-level categories for major regions, storyline arcs, or community sections. Within each category, add boards for specific locations or topics. Nest subforums to create detailed hierarchies - a kingdom category might contain city boards, which contain district subforums. This mirror of your world's structure helps players navigate intuitively and discover new areas to explore.",
  },
  {
    step: "2",
    title: "Configure Permissions & Access",
    description:
      "Define who can access each forum based on member groups, character approvals, or special permissions. Create public areas visible to guests for recruitment, member-only spaces for active roleplay, staff areas for planning and moderation, and faction-restricted zones for in-world secrecy. Set posting requirements, approval workflows, and moderation rules for each section.",
  },
  {
    step: "3",
    title: "Establish Posting Guidelines",
    description:
      "Set up post templates, minimum word counts, and formatting standards for different forum areas. IC forums might require character headers and third-person narrative, while OOC areas allow casual discussion. Create sticky threads with rules and lore summaries. Pin important announcements and world-building resources where they are most relevant.",
  },
  {
    step: "4",
    title: "Launch & Grow Your Community",
    description:
      "Invite your founding members and start creating content. Staff can seed locations with descriptive opening posts. Launch plot hooks that draw characters to specific areas. As activity grows, add new forums for emerging storylines, archive completed arcs, and reorganize based on community needs. Your forum structure evolves with your world.",
  },
  {
    step: "5",
    title: "Monitor & Moderate",
    description:
      "Use moderation tools to maintain community standards. Review new posts, manage reported content, and keep discussions on track. Activity dashboards show which forums are thriving and which need attention. Automated tools flag potential issues while preserving the human touch that text-based roleplay communities value.",
  },
];

const proTips = [
  {
    title: "Mirror Your World's Geography",
    description:
      "Structure your forums to match your setting's layout. Players can mentally map the forum structure to the in-world geography, making navigation intuitive. A fantasy kingdom's forums might follow the structure: Capital City > Noble District > Palace Grounds, letting players explore your world through your forum hierarchy.",
  },
  {
    title: "Use Descriptive Forum Headers",
    description:
      "Each forum and subforum can have a descriptive header that appears at the top. Use these to set the scene - describe the atmosphere, typical inhabitants, and current events of each location. This passive world-building enriches every visit to that forum.",
  },
  {
    title: "Create Template Threads",
    description:
      "Pin thread templates in each forum showing expected formatting. Include placeholders for character names, locations, time of day, and open/closed status. Consistent formatting across threads makes it easier for members to find partners and join scenes.",
  },
  {
    title: "Archive Thoughtfully",
    description:
      "Completed threads contain valuable history. Archive them in organized sections where players can revisit old storylines. Some communities organize archives by timeline, others by participating characters. This preserved history becomes part of your world's shared memory.",
  },
];

const useCases = [
  {
    genre: "Fantasy Roleplay",
    examples: [
      "Kingdom forums divided by regions and territories",
      "Guild halls with member-only access",
      "Taverns and inns for casual character meetings",
      "Wilderness areas for adventure threads",
      "Palace sections restricted to noble characters",
    ],
  },
  {
    genre: "Science Fiction",
    examples: [
      "Space stations with docking bays and command centers",
      "Planetary colonies organized by settlement",
      "Starship forums for crew-based roleplay",
      "Faction headquarters for political intrigue",
      "Research facilities with restricted access",
    ],
  },
  {
    genre: "Modern & Urban",
    examples: [
      "City districts and neighborhoods",
      "Workplace forums for office or school settings",
      "Residential areas for slice-of-life threads",
      "Underground locations for criminal elements",
      "Event venues for special occasions",
    ],
  },
  {
    genre: "Fandom & Canon",
    examples: [
      "Location boards matching canon settings",
      "Era-specific forums for time-travel plots",
      "AU sections for alternate universe scenarios",
      "Character-type forums for species or factions",
      "Episode or arc-based organizational structures",
    ],
  },
];

const relatedLinks = [
  {
    title: "Real-Time Chat",
    href: "/features/chat",
    description: "Complement your forums with instant messaging",
  },
  {
    title: "Character Sheets",
    href: "/features/character-sheets",
    description: "Create detailed character profiles",
  },
  {
    title: "Quest System",
    href: "/features/quests",
    description: "Add structured adventures to your forums",
  },
  {
    title: "Fantasy Roleplay",
    href: "/use-cases/fantasy-roleplay",
    description: "Build your fantasy world",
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
    name: "Roleplay Forum Software",
    description:
      "Build professional roleplay forums with IC/OOC separation, granular permissions, rich text editing, and thread tracking.",
    url: "https://worldforger.online/features/forums",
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
              Roleplay Forum Software{" "}
              <span className="gradient-text">Built for Storytellers</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed mb-6">
              Create organized, immersive forums designed specifically for roleplay communities.
              Separate IC and OOC content, manage permissions with precision, and give your writers the
              perfect space to tell epic stories together.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              Forum-based roleplay has been the foundation of text-based collaborative storytelling for decades.
              Unlike chat-based platforms where messages scroll away, forums preserve every post as a permanent
              chapter in your community&apos;s ongoing narrative. WorldForger&apos;s roleplay forum software takes this
              proven format and enhances it with modern features purpose-built for collaborative writers.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Whether you are running a sprawling fantasy kingdom, a gritty urban setting, a far-future space opera,
              or a fandom-based community, our RP forum builder provides the organizational tools you need. Create
              forums that mirror your world&apos;s structure, enforce posting standards that maintain quality, and build
              a community archive that grows richer with every thread.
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
                Everything Your Roleplay Forum Needs
              </h2>
              <p className="mt-4 text-muted-foreground">
                Purpose-built features that make running a roleplay community easier than ever.
                No workarounds, no plugins - just tools designed for collaborative storytelling.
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
                How to Build Your Roleplay Forum
              </h2>
              <p className="mt-4 text-muted-foreground">
                Get your roleplay forums up and running in minutes. Follow these steps to create
                an organized, immersive space for your community.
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
                Best practices from experienced roleplay community administrators.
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
                Forum Structures for Every Genre
              </h2>
              <p className="mt-4 text-muted-foreground">
                See how different roleplay communities organize their forums to match their settings.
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
                Why Forum-Based Roleplay Endures
              </h2>
              <div className="prose prose-lg dark:prose-invert mx-auto">
                <p className="text-muted-foreground">
                  In an age of instant messaging and social media, forum-based roleplay continues to thrive
                  because it offers something unique: permanence and depth. Every post becomes a permanent
                  part of your world&apos;s history. Writers can take time to craft thoughtful responses without
                  the pressure of real-time chat. Threads can span weeks or months, allowing complex
                  storylines to develop organically.
                </p>
                <p className="text-muted-foreground">
                  The structured nature of forums also encourages higher-quality writing. Post length
                  requirements, formatting standards, and the visible archive of past work all motivate
                  writers to produce their best. New members can read through old threads to understand
                  the community&apos;s tone and expectations before jumping in.
                </p>
                <p className="text-muted-foreground">
                  Perhaps most importantly, forums create a sense of place. When your community&apos;s forums
                  mirror your world&apos;s geography, visiting a forum feels like visiting that location.
                  Players develop familiarity with the structure, favorite spots emerge, and the forum
                  itself becomes part of the shared imaginative space. This is something chat platforms
                  simply cannot replicate.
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
                Ready to Build Your Roleplay Forum?
              </h2>
              <p className="mt-6 text-lg text-primary-foreground/80">
                Join thousands of communities using WorldForger for their roleplay forums.
                Start free and upgrade as you grow.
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

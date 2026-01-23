import { Metadata } from "next";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { NotifyCtaButton } from "@/components/notify-cta-button";
import Link from "next/link";
import {
  Zap,
  MessageCircle,
  Users,
  Bell,
  Lock,
  History,
  ArrowRight,
  CheckCircle2,
  Lightbulb,
  Target,
  BookOpen,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Real-Time Chat for Roleplay - WebSocket Messaging | GuildForger",
  description:
    "Instant WebSocket-powered chat for roleplay communities. Multiple rooms, direct messages, real-time notifications, and seamless integration with your forums.",
  keywords: [
    "roleplay chat system",
    "real-time rp chat",
    "websocket chat roleplay",
    "instant messaging roleplay",
    "rp chat rooms",
    "roleplay messaging",
    "live chat roleplay",
  ],
  alternates: {
    canonical: "https://guildforger.online/features/chat",
  },
  openGraph: {
    title: "Real-Time Chat - Instant Connection for Your Community",
    description:
      "WebSocket-powered chat with multiple rooms, DMs, and notifications. Keep your roleplay community connected in real-time.",
    type: "website",
  },
};

const benefits = [
  {
    icon: Zap,
    title: "Instant Message Delivery",
    description:
      "WebSocket-powered messaging means zero delay between sending and receiving. Messages appear instantly for all participants without page refreshes. The technology that powers modern chat apps brings your community real-time connection that feels natural and responsive.",
  },
  {
    icon: MessageCircle,
    title: "Unlimited Chat Rooms",
    description:
      "Create as many chat rooms as your community needs - general discussion, out-of-character hangouts, faction-specific channels, event coordination spaces, or location-based roleplay rooms. Organize conversations by topic, access level, or any structure that serves your members.",
  },
  {
    icon: Users,
    title: "Direct Messages & Groups",
    description:
      "Private one-on-one conversations for personal matters, or create group DMs for coordinating scenes, planning plots, or chatting with friends. Direct messages integrate with the same interface as public rooms, making it easy to switch between community and private conversations.",
  },
  {
    icon: Bell,
    title: "Smart Notification System",
    description:
      "Get notified of mentions, DMs, and important messages without drowning in alerts. Customizable notification settings let each member control what triggers alerts, from desktop notifications to email digests. Mute rooms during busy periods or set do-not-disturb hours.",
  },
  {
    icon: Lock,
    title: "Permission-Based Access",
    description:
      "Control who can access each chat room with the same granular permissions as your forums. Create staff-only channels, faction-restricted rooms, member-exclusive spaces, or VIP areas. Permissions cascade naturally while allowing overrides for special cases.",
  },
  {
    icon: History,
    title: "Searchable Message History",
    description:
      "Nothing is ever truly lost. Full message history lets members scroll back to catch up on conversations they missed, search for specific topics or mentions, and reference important discussions from weeks or months ago. Configurable retention policies let you balance storage with history depth.",
  },
];

const howItWorks = [
  {
    step: "1",
    title: "Create Your Chat Rooms",
    description:
      "Design the chat room structure your community needs. Start with essentials like general chat and OOC discussion, then add specialized rooms as your community defines its social spaces. Consider location-based rooms that mirror your forum structure, faction channels for in-group coordination, and event spaces for temporary gatherings.",
  },
  {
    step: "2",
    title: "Configure Permissions & Access",
    description:
      "Set who can see and participate in each room. Public rooms visible to everyone, member-only spaces requiring account creation, role-restricted channels for staff or factions, and private rooms accessible only by invitation. Define moderator permissions, message deletion rights, and administrative controls for each space.",
  },
  {
    step: "3",
    title: "Customize the Experience",
    description:
      "Set up notification defaults, message formatting options, and display preferences. Enable features like typing indicators, read receipts, emoji reactions, or file sharing based on your community preferences. Configure rate limits and spam protection to maintain chat quality.",
  },
  {
    step: "4",
    title: "Integrate with Other Features",
    description:
      "Connect chat to your broader community ecosystem. Enable dice rolling directly in chat for quick checks. Link character profiles so members know who they are talking to. Cross-post important announcements from forums. Use chat for real-time quest coordination while forums handle the narrative.",
  },
  {
    step: "5",
    title: "Moderate & Maintain",
    description:
      "Use moderation tools to keep conversations positive. Review flagged messages, issue warnings, timeout disruptive users, or ban when necessary. Activity logs help track moderation actions for consistency. Set up automated filters for prohibited content while preserving the human judgment that community management requires.",
  },
];

const proTips = [
  {
    title: "Separate IC and OOC Spaces",
    description:
      "Create clear divisions between in-character and out-of-character chat rooms. This helps members mentally shift between roleplay and social modes, prevents confusion about whether messages are spoken by characters or players, and keeps the social community healthy alongside the creative one.",
  },
  {
    title: "Use Chat for Quick Scenes",
    description:
      "Not every roleplay moment needs a forum post. Quick interactions, casual conversations, or time-sensitive scenes work great in chat. Establish guidelines for when chat-based RP is appropriate versus when scenes should move to forums for preservation and visibility.",
  },
  {
    title: "Create Event-Specific Rooms",
    description:
      "When running community events, create dedicated chat rooms for coordination. A room for the Halloween event, the tournament, or the site-wide plot keeps related discussion organized and gives participants a space to connect without cluttering general channels.",
  },
  {
    title: "Establish Chat Etiquette",
    description:
      "Document expectations for chat behavior - how to handle disagreements, when to take conversations private, appropriate content limits, and how to report issues. Clear guidelines prevent most problems and give moderators consistent standards to enforce.",
  },
];

const useCases = [
  {
    genre: "Community Building",
    examples: [
      "General hangout spaces for member socialization",
      "New member welcome channels with introductions",
      "Help desks for questions and support",
      "Announcement channels for important updates",
      "Feedback channels for community suggestions",
    ],
  },
  {
    genre: "Roleplay Coordination",
    examples: [
      "Scene planning and partner finding",
      "Real-time combat and action sequences",
      "Quick in-character interactions",
      "Event coordination during live plots",
      "Quest party communication channels",
    ],
  },
  {
    genre: "Staff Operations",
    examples: [
      "Private staff discussion channels",
      "Moderation coordination and alerts",
      "Application review discussions",
      "Plot planning and world-building",
      "Emergency response coordination",
    ],
  },
  {
    genre: "Interest Groups",
    examples: [
      "Faction and guild private channels",
      "Ship and relationship discussion",
      "Art and creativity sharing spaces",
      "Game and media discussion lounges",
      "Regional or timezone-based hangouts",
    ],
  },
];

const relatedLinks = [
  {
    title: "Forums",
    href: "/features/forums",
    description: "Long-form discussion alongside chat",
  },
  {
    title: "Character Sheets",
    href: "/features/character-sheets",
    description: "Know who you are chatting with",
  },
  {
    title: "Dice Rolling",
    href: "/features/dice",
    description: "Roll dice directly in chat",
  },
  {
    title: "Discord Alternative",
    href: "/alternatives/discord-alternative",
    description: "Why forums + chat beats Discord",
  },
];

export default function ChatFeaturePage() {
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Features", href: "/features" },
    { label: "Chat" },
  ];

  const webPageJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Real-Time Chat for Roleplay",
    description:
      "Instant WebSocket-powered chat for roleplay communities with multiple rooms, DMs, and notifications.",
    url: "https://guildforger.online/features/chat",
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
      <main className="py-20 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} />
        </div>

        {/* Hero Section */}
        <section className="mx-auto max-w-7xl px-6 lg:px-8 mb-20">
          <div className="mx-auto max-w-3xl text-center">
            <div className="flex justify-center mb-6">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <Zap className="h-8 w-8" />
              </div>
            </div>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl mb-6">
              Real-Time Chat{" "}
              <span className="gradient-text">for Roleplay Communities</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed mb-6">
              WebSocket-powered instant messaging that keeps your community connected.
              Multiple chat rooms, direct messages, and smart notifications - all integrated
              seamlessly with your forums. The best roleplay chat system for communities
              that want real-time connection without sacrificing forum functionality.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              Forums are perfect for long-form collaborative writing, but sometimes your
              community needs to talk right now. Coordinating a scene, planning a plot,
              asking a quick question, or just hanging out with friends - these moments
              need real-time chat. GuildForger combines both, giving you the permanence
              of forums with the immediacy of instant messaging.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Unlike standalone chat apps that fragment your community, our integrated
              chat lives alongside your forums. Members stay on one platform with unified
              accounts, permissions, and notifications. Character profiles are visible,
              dice can be rolled, and the social side of your community strengthens the
              creative side naturally.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
              <NotifyCtaButton size="lg">
                Get Real-Time Chat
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
                Chat Features That Keep You Connected
              </h2>
              <p className="mt-4 text-muted-foreground">
                Everything you need for real-time roleplay community communication,
                from instant messaging to organized channels.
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
                How to Set Up Real-Time Chat
              </h2>
              <p className="mt-4 text-muted-foreground">
                Configure your chat system and start connecting in five steps.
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
                Best Practices for RP Chat
              </h2>
              <p className="mt-4 text-muted-foreground">
                Tips for running effective real-time communication in roleplay communities.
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
                Chat Room Ideas for Every Need
              </h2>
              <p className="mt-4 text-muted-foreground">
                Common chat room configurations for different community purposes.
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

        {/* Why Chat Matters Section */}
        <section className="py-16 bg-muted/30">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-3xl">
              <div className="flex justify-center mb-4">
                <BookOpen className="h-8 w-8 text-primary" />
              </div>
              <h2 className="text-3xl font-bold tracking-tight text-center mb-8">
                Why Integrated Chat Strengthens Communities
              </h2>
              <div className="prose prose-lg dark:prose-invert mx-auto">
                <p className="text-muted-foreground">
                  The social bonds formed through casual conversation are what transform a
                  roleplay site from a writing exercise into a community. Members who chat
                  together, joke together, and share their lives develop friendships that
                  make them want to return. These relationships sustain communities through
                  slow periods, staff transitions, and the natural ebb and flow of creative
                  energy.
                </p>
                <p className="text-muted-foreground">
                  Chat also serves practical purposes that forums cannot. Real-time
                  coordination for group scenes, quick clarifications about plot details,
                  immediate answers to newbie questions - these interactions need to happen
                  now, not whenever someone checks their forum notifications. Integrated
                  chat handles these needs without forcing members onto external platforms.
                </p>
                <p className="text-muted-foreground">
                  Perhaps most importantly, having chat and forums on the same platform keeps
                  your community unified. External chat apps fragment attention, create
                  parallel permission systems, and often exclude members who prefer one
                  platform over another. When everything lives together, everyone stays
                  connected and no one falls through the cracks.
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
                Ready for Real-Time Connection?
              </h2>
              <p className="mt-6 text-lg text-primary-foreground/80">
                Give your community the instant communication they deserve.
                Forums and chat, together at last.
              </p>
              <div className="mt-10">
                <NotifyCtaButton
                  size="xl"
                  className="bg-white text-primary hover:bg-white/90"
                >
                  Start Chatting Free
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

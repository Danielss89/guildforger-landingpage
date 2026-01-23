import { Metadata } from "next";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { NotifyCtaButton } from "@/components/notify-cta-button";
import {
  MessageSquare,
  Users,
  Swords,
  Trophy,
  ShoppingBag,
  Palette,
  Shield,
  Zap,
  Globe,
  ScrollText,
  Gamepad2,
  Bell,
  Heart,
  BookOpen,
  Newspaper,
  GraduationCap,
  ArrowRight,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Features - Everything You Need for Your Roleplay Community",
  description:
    "Explore all WorldForger features: forums, real-time chat, character sheets, quests, achievements, virtual economies, custom themes, and more. Build the perfect roleplay community.",
  alternates: {
    canonical: "https://worldforger.online/features",
  },
  openGraph: {
    title: "WorldForger Features - Complete Roleplay Community Platform",
    description:
      "Discover all the tools you need to create and manage immersive roleplay communities. Forums, chat, quests, shops, and more.",
  },
};

const featureCategories = [
  {
    name: "Communication",
    description: "Keep your community connected and engaged",
    features: [
      {
        name: "Rich Forums",
        description:
          "Create discussion boards with custom fields, categories, and moderation tools. Support for both in-character and out-of-character discussions with flexible permissions.",
        icon: MessageSquare,
      },
      {
        name: "Real-Time Chat",
        description:
          "WebSocket-powered instant messaging with multiple chat rooms, direct messages, and real-time notifications. Never miss a moment of the action.",
        icon: Zap,
      },
      {
        name: "Private Messaging",
        description:
          "Full-featured private messaging system with conversations, folders, and the ability to add multiple participants. Perfect for private roleplay threads.",
        icon: Heart,
      },
      {
        name: "Notifications",
        description:
          "Smart notification system that groups similar events and keeps players informed about mentions, replies, and important updates.",
        icon: Bell,
      },
    ],
  },
  {
    name: "Characters & Profiles",
    description: "Bring characters to life with detailed profiles",
    features: [
      {
        name: "Custom Character Fields",
        description:
          "Create unlimited custom fields for character sheets. Text, numbers, dropdowns, checkboxes, and more. Perfect for any genre or system.",
        icon: Users,
      },
      {
        name: "Profile Customization",
        description:
          "Let players personalize their profiles with avatars, backgrounds, and custom styling. Display achievements and stats prominently.",
        icon: Palette,
      },
      {
        name: "Friend & Relation Systems",
        description:
          "Players can connect with friends and create custom relationships. Build family trees, alliances, or any type of connection your world needs.",
        icon: Heart,
      },
    ],
  },
  {
    name: "Game Systems",
    description: "Engage players with interactive game mechanics",
    features: [
      {
        name: "Quest System",
        description:
          "Create engaging quests with objectives, branching paths, and rewards. Track player progress and celebrate completions.",
        icon: Swords,
      },
      {
        name: "Achievements",
        description:
          "Design achievements and badges that players earn for milestones. Categories, images, and automatic awarding based on activity.",
        icon: Trophy,
      },
      {
        name: "Experience & Levels",
        description:
          "Built-in XP system with customizable level progression. Reward activity and engagement automatically.",
        icon: GraduationCap,
      },
      {
        name: "Mini-Games",
        description:
          "Riddles, anagrams, quizzes, and more. Create custom games with configurable rewards and difficulty levels.",
        icon: Gamepad2,
      },
    ],
  },
  {
    name: "Economy",
    description: "Build a thriving virtual economy",
    features: [
      {
        name: "Custom Currencies",
        description:
          "Create currencies with your own names, symbols, and denominations. Gold, silver, copper, or whatever fits your world.",
        icon: ShoppingBag,
      },
      {
        name: "Shops & Items",
        description:
          "Set up shops with inventory management, stock limits, and scheduled availability. Items go into player inventories.",
        icon: ShoppingBag,
      },
      {
        name: "Reward System",
        description:
          "Configure rewards that combine currency, items, and XP. Use them for quests, achievements, or any other purpose.",
        icon: Trophy,
      },
    ],
  },
  {
    name: "Content Management",
    description: "Create and organize your world's content",
    features: [
      {
        name: "Pages & Wiki",
        description:
          "Create lore pages, rules, guides, and documentation. Rich text editor with formatting and media support.",
        icon: BookOpen,
      },
      {
        name: "News System",
        description:
          "Keep your community updated with news articles and announcements. Schedule posts and target specific groups.",
        icon: Newspaper,
      },
      {
        name: "Lexicon",
        description:
          "Build a dictionary of terms, locations, and concepts for your world. Organized by categories with search functionality.",
        icon: ScrollText,
      },
    ],
  },
  {
    name: "Administration",
    description: "Powerful tools for community management",
    features: [
      {
        name: "Role-Based Permissions",
        description:
          "Granular permission system with custom roles. Control access to every feature at the user, role, or resource level.",
        icon: Shield,
      },
      {
        name: "Multi-Tenant Isolation",
        description:
          "Each community is completely separate with its own data, users, and settings. Enterprise-grade security.",
        icon: Globe,
      },
      {
        name: "Custom Domains",
        description:
          "Use your own domain name for your community. We handle SSL and all the technical setup.",
        icon: Globe,
      },
      {
        name: "Restriction System",
        description:
          "Create complex access rules based on user attributes, levels, achievements, or custom criteria. Flexible logic with AND/OR groups.",
        icon: Shield,
      },
    ],
  },
];

export default function FeaturesPage() {
  return (
    <>
      <Header />
      <main className="pt-32 pb-20">
        {/* Hero */}
        <section className="mx-auto max-w-7xl px-6 lg:px-8 mb-20">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
              Everything You Need to Build{" "}
              <span className="gradient-text">Amazing Roleplay Communities</span>
            </h1>
            <p className="mt-6 text-lg text-muted-foreground">
              WorldForger combines all the tools you need in one powerful platform.
              No coding required, no plugins to manage, just focus on creating
              amazing experiences for your players.
            </p>
            <div className="mt-10 flex justify-center gap-4">
              <NotifyCtaButton size="lg">
                Start Building Today
                <ArrowRight className="ml-2 h-5 w-5" />
              </NotifyCtaButton>
              <Button size="lg" variant="outline" asChild>
                <a href="/#pricing">View Pricing</a>
              </Button>
            </div>
          </div>
        </section>

        {/* Feature Categories */}
        {featureCategories.map((category, categoryIndex) => (
          <section
            key={category.name}
            className={`py-16 ${categoryIndex % 2 === 1 ? "bg-muted/30" : ""}`}
          >
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
              <div className="mx-auto max-w-2xl text-center mb-12">
                <h2 className="text-3xl font-bold tracking-tight">{category.name}</h2>
                <p className="mt-4 text-muted-foreground">{category.description}</p>
              </div>

              <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
                {category.features.map((feature) => (
                  <div
                    key={feature.name}
                    className="bg-card rounded-2xl border p-8 card-hover"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary mb-4">
                      <feature.icon className="h-6 w-6" />
                    </div>
                    <h3 className="text-lg font-semibold mb-2">{feature.name}</h3>
                    <p className="text-muted-foreground text-sm">
                      {feature.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        ))}

        {/* CTA */}
        <section className="py-20 bg-primary mt-16">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-bold tracking-tight text-primary-foreground">
                Ready to Build Your World?
              </h2>
              <p className="mt-6 text-lg text-primary-foreground/80">
                Start with our free tier and upgrade as your community grows.
              </p>
              <div className="mt-10">
                <NotifyCtaButton
                  size="xl"
                  className="bg-white text-primary hover:bg-white/90"
                >
                  Launch Your World Free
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

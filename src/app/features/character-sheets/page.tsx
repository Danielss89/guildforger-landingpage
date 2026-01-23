import { Metadata } from "next";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { NotifyCtaButton } from "@/components/notify-cta-button";
import Link from "next/link";
import {
  Users,
  Palette,
  FileText,
  Heart,
  Search,
  Settings,
  ArrowRight,
  CheckCircle2,
  Lightbulb,
  Target,
  BookOpen,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Character Sheet Builder - Create Custom RP Profiles | WorldForger",
  description:
    "Build custom character sheets with unlimited fields for any roleplay system. Track stats, abilities, relationships, and more. The best character profile builder for RP communities.",
  keywords: [
    "character sheet builder",
    "roleplay character profiles",
    "custom character fields",
    "rp character template",
    "character profile maker",
    "character sheet creator",
    "roleplay character sheet",
  ],
  alternates: {
    canonical: "https://worldforger.online/features/character-sheets",
  },
  openGraph: {
    title: "Character Sheet Builder - Custom Profiles for Any RP",
    description:
      "Create detailed character profiles with unlimited custom fields. Perfect for fantasy, sci-fi, fandom, and any roleplay community.",
    type: "website",
  },
};

const benefits = [
  {
    icon: Settings,
    title: "Unlimited Custom Fields",
    description:
      "Create any field type you need - text, numbers, dropdowns, checkboxes, rich text, and more. Build character sheets perfect for your world's unique requirements. From simple name-and-appearance profiles to complex stat blocks with calculated values, you control exactly what information your character sheet template captures.",
  },
  {
    icon: Palette,
    title: "Visual Customization",
    description:
      "Let players personalize their profiles with avatars, cover images, and custom styling. Make every character page unique and memorable. Profile themes can match character personality or faction affiliation, helping profiles stand out while maintaining a cohesive community aesthetic.",
  },
  {
    icon: FileText,
    title: "Multiple Templates",
    description:
      "Create different sheet templates for different character types - one template for humans with standard fields, another for elves with magical attributes, another for NPCs with simplified information. Each template can have unique sections, validation rules, and required fields tailored to that character category.",
  },
  {
    icon: Heart,
    title: "Relationship Tracking",
    description:
      "Track connections between characters - family trees, friendships, rivalries, romantic interests, professional hierarchies. Build visual relationship webs that bring your world's social dynamics to life. See how characters connect across your community and discover potential plot hooks through relationship mapping.",
  },
  {
    icon: Search,
    title: "Searchable Character Directory",
    description:
      "Browse all characters with powerful filtering and search capabilities. Search by name, faction, species, occupation, or any custom field you have defined. Find the perfect roleplay partner, discover characters who share your interests, or explore the full cast of your community's ongoing story.",
  },
  {
    icon: Users,
    title: "Multiple Characters Per Player",
    description:
      "Players can create and manage multiple characters easily from a single account. Switch between them with one click, track activity separately for each character, and keep everything organized. Character limits can be set per membership tier to encourage community investment.",
  },
];

const howItWorks = [
  {
    step: "1",
    title: "Design Your Character Template",
    description:
      "Create the perfect character sheet template for your world using our visual builder. Add sections for different types of information - basic details, physical appearance, personality, abilities, history. Within each section, define fields with labels, types, validation rules, and help text. Preview your template to see exactly what players will experience when creating their characters.",
  },
  {
    step: "2",
    title: "Configure Template Options",
    description:
      "Set which fields are required versus optional, establish character limits per player, configure approval workflows for new characters, and define who can view different profile sections. Some communities make all profiles public; others restrict certain fields to friends or staff. You decide what level of privacy your members need.",
  },
  {
    step: "3",
    title: "Players Create Characters",
    description:
      "Members fill out their character profiles using your template. Rich text editors let them write detailed backstories with formatting. Image uploads bring characters to visual life. Field validation ensures consistent, complete profiles. Draft mode lets players work on characters over multiple sessions before submitting for approval.",
  },
  {
    step: "4",
    title: "Review & Approve",
    description:
      "Staff review submitted characters against your community guidelines. Leave feedback, request changes, or approve characters for play. Approved characters appear in the directory and can begin participating in roleplay. Rejected characters can be revised and resubmitted with staff guidance.",
  },
  {
    step: "5",
    title: "Characters Come Alive",
    description:
      "Approved characters appear in the directory, ready to be discovered by other players. Characters link to forum posts they participate in, building a history over time. Relationship connections map the social web of your community. Profile activity feeds show recent threads and character development moments.",
  },
];

const proTips = [
  {
    title: "Start Simple, Expand Later",
    description:
      "Begin with essential fields only - name, appearance, personality, background. Add complexity as your community matures. Too many required fields can overwhelm new members. You can always add optional fields for dedicated players who want more detail, while keeping the barrier to entry low.",
  },
  {
    title: "Use Conditional Fields",
    description:
      "Make certain fields appear only when relevant. If a character is a magic user, show spell slots and magical abilities. If they're a soldier, show military rank and unit. This keeps profiles clean and relevant while supporting diverse character types within the same template.",
  },
  {
    title: "Create Field Groups for Organization",
    description:
      "Group related fields into collapsible sections. Physical appearance in one section, personality traits in another, abilities in a third. This organization helps both players filling out profiles and visitors reading them navigate complex character information easily.",
  },
  {
    title: "Include Sample Characters",
    description:
      "Create staff NPC profiles as examples of well-made character sheets. These demonstrate your community's standards for profile quality, show what level of detail is expected, and give new members a template to reference when creating their own characters.",
  },
];

const useCases = [
  {
    genre: "Fantasy Roleplay",
    examples: [
      "Stats and abilities for combat systems",
      "Magic schools and spell inventories",
      "Race and class combinations with traits",
      "Equipment and inventory management",
      "Faction affiliations and reputation tracking",
    ],
  },
  {
    genre: "Science Fiction",
    examples: [
      "Cybernetic augmentation catalogs",
      "Ship ownership and crew positions",
      "Alien species with unique physiology fields",
      "Technology proficiency and certifications",
      "Corporate or military rank structures",
    ],
  },
  {
    genre: "Modern & Realistic",
    examples: [
      "Occupation and skill sets",
      "Education and professional history",
      "Social media profiles and online presence",
      "Vehicle and property ownership",
      "Criminal records or secret identities",
    ],
  },
  {
    genre: "School & Academy",
    examples: [
      "Class schedules and academic records",
      "Club memberships and extracurriculars",
      "Dormitory assignments and roommates",
      "Grade tracking and academic standing",
      "Special abilities or supernatural powers",
    ],
  },
];

const relatedLinks = [
  {
    title: "Forums",
    href: "/features/forums",
    description: "Where your characters come to life",
  },
  {
    title: "Quest System",
    href: "/features/quests",
    description: "Send characters on adventures",
  },
  {
    title: "Virtual Economy",
    href: "/features/economy",
    description: "Track character wealth and items",
  },
  {
    title: "Fantasy Roleplay",
    href: "/use-cases/fantasy-roleplay",
    description: "Build your fantasy world",
  },
];

export default function CharacterSheetsFeaturePage() {
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Features", href: "/features" },
    { label: "Character Sheets" },
  ];

  const webPageJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Character Sheet Builder",
    description:
      "Build custom character sheets with unlimited fields for any roleplay system. Track stats, abilities, relationships, and more.",
    url: "https://worldforger.online/features/character-sheets",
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
                <Users className="h-8 w-8" />
              </div>
            </div>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl mb-6">
              Character Sheet Builder{" "}
              <span className="gradient-text">for Any Roleplay System</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed mb-6">
              Create custom character profiles with unlimited fields tailored to your world.
              Track stats, abilities, relationships, and backstories. Give your players
              the character sheet creator they deserve for bringing their characters to life.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              Characters are the heart of every roleplay community. They drive the stories, create
              the conflicts, and form the relationships that make your world feel alive. Yet most
              roleplay platforms force you to work around generic profile systems never designed
              for storytelling. WorldForger&apos;s character sheet builder changes that by putting
              you in complete control of how characters are defined and displayed.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Whether your world needs simple profiles with just name and appearance, or complex
              character sheets with stats, skills, inventories, and calculated attributes, our
              character profile maker adapts to your vision. Build templates that capture exactly
              what makes characters unique in your setting, from magical abilities to cybernetic
              augmentations to supernatural powers.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
              <NotifyCtaButton size="lg">
                Build Your Sheets Free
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
                Character Profiles That Work for Your World
              </h2>
              <p className="mt-4 text-muted-foreground">
                No more spreadsheets, workarounds, or compromises. Create the perfect character
                system for your unique setting with a dedicated RP character template builder.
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
                How the Character Sheet Builder Works
              </h2>
              <p className="mt-4 text-muted-foreground">
                From template design to active roleplay in five straightforward steps.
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
                Best Practices for Character Templates
              </h2>
              <p className="mt-4 text-muted-foreground">
                Tips from experienced community builders for creating effective roleplay character profiles.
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
                Character Sheets for Every Genre
              </h2>
              <p className="mt-4 text-muted-foreground">
                See how different roleplay communities customize their character profile templates.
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

        {/* Why Character Sheets Matter Section */}
        <section className="py-16 bg-muted/30">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-3xl">
              <div className="flex justify-center mb-4">
                <BookOpen className="h-8 w-8 text-primary" />
              </div>
              <h2 className="text-3xl font-bold tracking-tight text-center mb-8">
                Why Good Character Profiles Matter
              </h2>
              <div className="prose prose-lg dark:prose-invert mx-auto">
                <p className="text-muted-foreground">
                  A well-designed character sheet does more than store information - it shapes how
                  players think about and develop their characters. The fields you include signal
                  what matters in your world. A character sheet with detailed combat stats tells
                  players that battles will be important. One focused on relationships and personal
                  history signals that interpersonal drama takes center stage.
                </p>
                <p className="text-muted-foreground">
                  Character profiles also serve as a communication tool between players. Before
                  starting a scene, players can review each other&apos;s profiles to understand who
                  they&apos;ll be writing with. They discover common interests, potential conflicts,
                  and shared history. This pre-scene research leads to richer, more meaningful
                  interactions from the very first post.
                </p>
                <p className="text-muted-foreground">
                  Finally, character profiles create accountability. When a character&apos;s abilities
                  are documented, players can reference them during scenes. This prevents conflicts
                  about what characters can and cannot do, keeps power levels consistent, and ensures
                  fair play. The profile becomes the official record of who a character is and what
                  they are capable of, approved by staff and trusted by the community.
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
                Ready to Create Your Character System?
              </h2>
              <p className="mt-6 text-lg text-primary-foreground/80">
                Build custom character sheets that match your world perfectly.
                Start free and customize everything about how characters are created and displayed.
              </p>
              <div className="mt-10">
                <NotifyCtaButton
                  size="xl"
                  className="bg-white text-primary hover:bg-white/90"
                >
                  Start Building Free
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

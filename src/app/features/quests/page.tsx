import { Metadata } from "next";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { NotifyCtaButton } from "@/components/notify-cta-button";
import Link from "next/link";
import {
  Swords,
  Trophy,
  GitBranch,
  Clock,
  Users,
  Target,
  ArrowRight,
  CheckCircle2,
  Lightbulb,
  BookOpen,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Quest System for Roleplay - Create Missions & Adventures | WorldForger",
  description:
    "Build engaging quests with objectives, branching paths, and rewards. Track player progress and create epic adventures for your roleplay community.",
  keywords: [
    "roleplay quest system",
    "rp missions",
    "quest builder",
    "roleplay adventure system",
    "quest tracking",
    "mission system roleplay",
    "rpg quest software",
  ],
  alternates: {
    canonical: "https://worldforger.online/features/quests",
  },
  openGraph: {
    title: "Quest System - Epic Adventures for Your RP Community",
    description:
      "Create quests with objectives, branching paths, and rewards. The perfect mission system for any roleplay community.",
    type: "website",
  },
};

const benefits = [
  {
    icon: Target,
    title: "Multi-Step Objectives",
    description:
      "Create quests with multiple objectives that must be completed in sequence or parallel. Track progress automatically as players advance through each stage. Design complex mission chains where completing one quest unlocks the next, building epic storylines that unfold over weeks or months of gameplay.",
  },
  {
    icon: GitBranch,
    title: "Branching Storylines",
    description:
      "Design quests with choices that matter. Different decisions lead to different outcomes, rewards, and story paths. Create moral dilemmas where players must choose between conflicting goods, or mysteries where different investigation paths reveal different truths. Your quest system becomes a choose-your-own-adventure engine.",
  },
  {
    icon: Trophy,
    title: "Customizable Rewards",
    description:
      "Reward completion with currency, items, XP, achievements, titles, or any combination your world uses. Set different rewards for different completion paths. Bonus rewards for exceptional roleplay or creative problem-solving. Make every quest worth the effort with meaningful progression tied to your community's systems.",
  },
  {
    icon: Users,
    title: "Solo & Group Quests",
    description:
      "Create quests for individual characters tackling personal challenges or require coordinated teams for raid-style encounters. Party systems let groups form, track shared progress, and divide rewards fairly. Mix solo prerequisites with group finales for epic community events.",
  },
  {
    icon: Clock,
    title: "Timed Events & Seasons",
    description:
      "Run limited-time quests that create urgency and excitement. Seasonal events tied to holidays, story-driven deadlines that advance your world's plot, or competitive events where players race to complete objectives first. Time-limited content drives engagement and creates memorable shared experiences.",
  },
  {
    icon: Swords,
    title: "Difficulty & Level Systems",
    description:
      "Categorize quests by difficulty so players can find appropriate challenges. From simple errands that new characters can complete in a single post to epic campaigns requiring experienced players and multiple sessions. Level requirements ensure characters tackle content they are prepared for.",
  },
];

const howItWorks = [
  {
    step: "1",
    title: "Design Your Quest",
    description:
      "Create your quest using the visual quest builder. Define the narrative setup, objectives players must complete, any branching paths based on choices, and rewards for successful completion. Write the story hooks that will draw characters in, the challenges they will face, and the resolution that awaits. Set requirements for who can accept the quest - level minimums, faction membership, prerequisite quest completion, or character type restrictions.",
  },
  {
    step: "2",
    title: "Configure Quest Mechanics",
    description:
      "Set how progress is tracked - does staff manually verify completion, or do automated triggers update status based on forum posts and dice rolls? Configure party requirements, time limits, and failure conditions. Define whether quests can be repeated, abandoned, or shared between characters. Establish the quest's visibility - is it posted publicly in a quest board, or secretly offered to specific characters?",
  },
  {
    step: "3",
    title: "Launch the Quest",
    description:
      "Publish your quest to make it available. Characters can discover it through in-world quest givers, bulletin boards, or direct invitations. Players accept quests through their character dashboard, see objectives, and track their progress. Staff receive notifications when quests are accepted so they can prepare any GM-controlled elements.",
  },
  {
    step: "4",
    title: "Players Progress & Complete",
    description:
      "Characters work toward objectives through forum roleplay, chat interactions, or dice-based challenges. Progress updates automatically or through staff verification. Branching paths activate based on player choices. When all objectives are met, the quest completes and rewards distribute automatically to participating characters.",
  },
  {
    step: "5",
    title: "Track & Iterate",
    description:
      "Review quest analytics to see completion rates, popular choices at branch points, and average completion times. Use this data to tune difficulty, improve engagement, and plan sequel quests. Build quest chains that tell ongoing stories. Archive completed quests as part of your world's history.",
  },
];

const proTips = [
  {
    title: "Hook Characters Personally",
    description:
      "The best quests connect to character motivations. Instead of generic 'defeat the monster' objectives, create quests where the monster threatens something a specific character cares about. Personal stakes drive engagement and memorable roleplay moments.",
  },
  {
    title: "Include Multiple Solution Paths",
    description:
      "Not every character is a fighter. Design quests that can be completed through combat, diplomacy, stealth, magic, or clever thinking. This accommodates different character builds and rewards creative problem-solving. The fighter smashes through, the rogue sneaks past, and the diplomat talks their way in.",
  },
  {
    title: "Make Failure Interesting",
    description:
      "Quest failure should not end the story - it should change it. When characters fail an objective, trigger alternate story paths rather than simple dead ends. The captured spy quest becomes a prison break quest. The failed negotiation leads to open conflict. Failure creates drama, not frustration.",
  },
  {
    title: "Build Quest Chains",
    description:
      "Connect quests into larger narratives. Completing the investigation quest unlocks the infiltration quest, which leads to the confrontation quest. Players who follow the full chain experience an epic storyline while drop-in players can still enjoy individual quests.",
  },
];

const useCases = [
  {
    genre: "Fantasy Adventure",
    examples: [
      "Dungeon delves with room-by-room progression",
      "Monster hunting contracts from guild boards",
      "Artifact retrieval through ancient ruins",
      "Political intrigue requiring investigation",
      "War campaigns with strategic objectives",
    ],
  },
  {
    genre: "Science Fiction",
    examples: [
      "Space exploration and first contact scenarios",
      "Heist missions on orbital stations",
      "Corporate espionage with rival factions",
      "Ship salvage and derelict investigation",
      "Planetary colonization challenges",
    ],
  },
  {
    genre: "Modern & Mystery",
    examples: [
      "Criminal investigations with evidence gathering",
      "Undercover operations maintaining cover",
      "Missing person cases with multiple suspects",
      "Supernatural threats in mundane settings",
      "Competitive events with rankings and prizes",
    ],
  },
  {
    genre: "School & Academy",
    examples: [
      "Academic competitions and tournaments",
      "Club activities and performance goals",
      "Inter-school rivalries and challenges",
      "Mystery events on campus",
      "Seasonal festivals with mini-games",
    ],
  },
];

const relatedLinks = [
  {
    title: "Virtual Economy",
    href: "/features/economy",
    description: "Reward quests with currency and items",
  },
  {
    title: "Forums",
    href: "/features/forums",
    description: "Where quest adventures unfold",
  },
  {
    title: "Character Sheets",
    href: "/features/character-sheets",
    description: "Track quest progress on profiles",
  },
  {
    title: "Dice Rolling",
    href: "/features/dice",
    description: "Add randomness to quest outcomes",
  },
];

export default function QuestsFeaturePage() {
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Features", href: "/features" },
    { label: "Quests" },
  ];

  const webPageJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Quest System for Roleplay",
    description:
      "Build engaging quests with objectives, branching paths, and rewards. Track player progress and create epic adventures.",
    url: "https://worldforger.online/features/quests",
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
                <Swords className="h-8 w-8" />
              </div>
            </div>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl mb-6">
              Quest System{" "}
              <span className="gradient-text">for Epic Adventures</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed mb-6">
              Create engaging quests with objectives, branching storylines, and meaningful rewards.
              Give your players structured adventures that complement freeform roleplay and keep
              them coming back for more. The ultimate roleplay quest system for communities that
              want to tell bigger stories.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              Freeform roleplay is wonderful, but sometimes your community needs direction. Quests
              provide goals to work toward, stories to participate in, and rewards that make effort
              feel worthwhile. WorldForger&apos;s quest builder lets you create adventures ranging from
              simple fetch quests to complex narrative campaigns with multiple endings.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Unlike static plot posts that players read and react to, quests are interactive
              story frameworks. Characters accept challenges, make choices that branch the narrative,
              complete objectives through roleplay, and receive rewards that affect their ongoing
              stories. Your quest system becomes the engine driving your world&apos;s evolving narrative.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
              <NotifyCtaButton size="lg">
                Start Creating Quests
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
                Quest Features That Drive Engagement
              </h2>
              <p className="mt-4 text-muted-foreground">
                Give players goals to work toward and stories to participate in. A complete
                roleplay adventure system designed for collaborative storytelling.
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
                How the Quest System Works
              </h2>
              <p className="mt-4 text-muted-foreground">
                From quest design to completion rewards in five straightforward steps.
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
                Pro Tips for Quest Design
              </h2>
              <p className="mt-4 text-muted-foreground">
                Best practices for creating memorable roleplay missions and adventures.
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
                Quest Ideas for Every Setting
              </h2>
              <p className="mt-4 text-muted-foreground">
                Inspiration for quests across different roleplay genres and world types.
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

        {/* Why Quests Matter Section */}
        <section className="py-16 bg-muted/30">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-3xl">
              <div className="flex justify-center mb-4">
                <BookOpen className="h-8 w-8 text-primary" />
              </div>
              <h2 className="text-3xl font-bold tracking-tight text-center mb-8">
                Why Quest Systems Transform Roleplay Communities
              </h2>
              <div className="prose prose-lg dark:prose-invert mx-auto">
                <p className="text-muted-foreground">
                  The most engaged roleplay communities share a common trait: they give players
                  reasons to log in. Open-ended sandbox roleplay is creatively liberating, but it
                  can also feel aimless. Some players thrive with total freedom while others feel
                  lost without direction. A quest system serves both by providing optional structure
                  within a freeform world.
                </p>
                <p className="text-muted-foreground">
                  Quests also solve the problem of uneven engagement. In pure freeform roleplay,
                  active players find each other while quieter members get left behind. Quests
                  create natural gathering points where characters with different play schedules
                  can contribute toward shared goals. The fighter posts combat actions, the healer
                  writes support scenes, and the rogue infiltrates on their own time - all advancing
                  the same quest.
                </p>
                <p className="text-muted-foreground">
                  Finally, quests create stories worth telling. When a group of characters
                  completes an epic campaign together, they share memories that bind them as players.
                  Years later, members will reminisce about the time they barely survived the siege,
                  or the shocking betrayal in the finale. These shared adventures become the legends
                  of your community - the stories new members hear about and want to be part of.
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
                Ready to Create Epic Quests?
              </h2>
              <p className="mt-6 text-lg text-primary-foreground/80">
                Give your players adventures to remember. Build your quest system
                today and watch engagement soar.
              </p>
              <div className="mt-10">
                <NotifyCtaButton
                  size="xl"
                  className="bg-white text-primary hover:bg-white/90"
                >
                  Start Building Quests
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

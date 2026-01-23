import { Metadata } from "next";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { NotifyCtaButton } from "@/components/notify-cta-button";
import Link from "next/link";
import {
  Dices,
  History,
  Settings,
  Shield,
  Sparkles,
  Calculator,
  ArrowRight,
  CheckCircle2,
  Lightbulb,
  Target,
  BookOpen,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Dice Rolling System - Fair RNG for Roleplay | WorldForger",
  description:
    "Built-in dice rolling with proper randomization, roll history, and custom formulas. Perfect for combat, skill checks, and any RP that needs fair randomness.",
  keywords: [
    "dice rolling roleplay",
    "rp dice system",
    "online dice roller",
    "roleplay dice",
    "dnd dice roller",
    "tabletop dice online",
    "rng roleplay",
  ],
  alternates: {
    canonical: "https://worldforger.online/features/dice",
  },
  openGraph: {
    title: "Dice Rolling System - Fair Randomness for Every Roll",
    description:
      "Integrated dice rolling with history, custom formulas, and proper RNG. Perfect for any roleplay system.",
    type: "website",
  },
};

const benefits = [
  {
    icon: Dices,
    title: "Any Dice Combination",
    description:
      "Roll any combination of dice - d4, d6, d8, d10, d12, d20, d100, or custom-sided dice for unique systems. Add modifiers, roll multiple dice, keep highest or lowest, reroll specific values. Support standard notation like 2d6+3 that any tabletop player will recognize immediately.",
  },
  {
    icon: Shield,
    title: "Verifiable Fairness",
    description:
      "Cryptographically secure randomization that players can trust completely. No fudged rolls, no accusations of cheating, no arguments about fairness - just mathematically sound random outcomes. The same randomization technology used by online casinos ensures every roll is truly random.",
  },
  {
    icon: History,
    title: "Complete Roll History",
    description:
      "Every roll is permanently logged with timestamp, roller identity, formula used, individual die results, and final total. Review past rolls to settle disputes, verify important outcomes, or relive dramatic moments. Search history by character, date range, or roll type.",
  },
  {
    icon: Calculator,
    title: "Advanced Dice Formulas",
    description:
      "Support for complex dice notation beyond basic rolls. Roll 4d6 and drop the lowest for ability scores. Use exploding dice that reroll on maximum values. Count successes above a threshold for dice pool systems. Build formulas for any tabletop or homebrew system.",
  },
  {
    icon: Settings,
    title: "Saved Roll Presets",
    description:
      "Create and save common rolls for instant access. Store your character's attack rolls, skill checks, damage formulas, and special abilities as one-click presets. Share presets with other players using similar characters or import community-created collections.",
  },
  {
    icon: Sparkles,
    title: "Integrated Everywhere",
    description:
      "Roll dice seamlessly in forum posts, chat messages, quest objectives, or character sheets. Results embed beautifully with full details visible - individual dice, modifiers applied, and final totals. No external dice bots or third-party tools needed.",
  },
];

const howItWorks = [
  {
    step: "1",
    title: "Enter Your Dice Formula",
    description:
      "Type standard dice notation like 2d6+3 in any text field, or use the visual dice selector for a more intuitive experience. The system recognizes common formats - d20, 3d8+5, 4d6kh3 (keep highest 3), 2d10! (exploding) - and provides real-time preview of what you are about to roll.",
  },
  {
    step: "2",
    title: "Configure Roll Context",
    description:
      "Add optional context to your roll - a label describing what it is for, the character making the roll, or tags for categorization. This context appears in the roll history and helps everyone understand what the roll means in the story. Set visibility to public or private depending on the situation.",
  },
  {
    step: "3",
    title: "Execute the Roll",
    description:
      "Click to roll or use keyboard shortcuts for speed. Secure random number generation happens server-side to prevent any possibility of manipulation. Results appear instantly showing individual die values, any modifiers applied, and the final calculated total.",
  },
  {
    step: "4",
    title: "Results Are Logged Forever",
    description:
      "Every roll is saved permanently in searchable history. Who rolled, when they rolled, what formula they used, each individual die result, and the final total - all preserved and accessible. Critical moments in your story can be referenced, verified, or celebrated years later.",
  },
  {
    step: "5",
    title: "Build Your Roll Library",
    description:
      "Save frequently used rolls as personal presets. Create a library of your character's common actions - attack rolls with the right modifiers, skill checks with bonuses applied, damage formulas for your weapons. One click replaces tedious formula entry for rolls you make repeatedly.",
  },
];

const proTips = [
  {
    title: "Create Character-Specific Presets",
    description:
      "Build a preset library for each character you play. Attack rolls, saving throws, skill checks, and damage dice all pre-configured with the correct modifiers. When combat happens, you roll with confidence instead of scrambling to remember bonuses.",
  },
  {
    title: "Use Labels Consistently",
    description:
      "Establish labeling conventions for your community. When everyone labels rolls the same way - 'Attack vs AC', 'Perception Check', 'Fire Damage' - the roll history becomes a useful reference rather than a confusing log of unlabeled numbers.",
  },
  {
    title: "Leverage Private Rolls",
    description:
      "Some rolls should be hidden - GM perception checks, secret opposed rolls, or checks where knowing the result would spoil the scene. Private rolls log results for later verification while keeping drama intact during the moment.",
  },
  {
    title: "Document Custom Systems",
    description:
      "If your community uses homebrew dice mechanics, create documentation showing the correct notation. A quick reference for 'how to roll initiative' or 'crafting check formula' helps new members participate without confusion.",
  },
];

const useCases = [
  {
    genre: "D&D-Style Systems",
    examples: [
      "d20 + modifier for attack and skill checks",
      "Damage rolls with multiple dice types",
      "Advantage/disadvantage with 2d20kh1 or 2d20kl1",
      "4d6kh3 for ability score generation",
      "Percentile rolls with d100",
    ],
  },
  {
    genre: "Dice Pool Systems",
    examples: [
      "World of Darkness success counting",
      "Shadowrun with exploding 6s",
      "FATE dice with plus/minus results",
      "Storyteller systems with target numbers",
      "Dice pool building from attributes + skills",
    ],
  },
  {
    genre: "Narrative Systems",
    examples: [
      "Simple pass/fail determination",
      "Degrees of success based on margin",
      "Complication triggers on specific values",
      "Opposed rolls for contested actions",
      "Drama dice for bonus attempts",
    ],
  },
  {
    genre: "Custom & Homebrew",
    examples: [
      "Unique dice for setting-specific mechanics",
      "Crafting systems with material quality",
      "Travel and exploration random encounters",
      "Social influence mechanics",
      "Magic systems with wild surge tables",
    ],
  },
];

const relatedLinks = [
  {
    title: "Quest System",
    href: "/features/quests",
    description: "Add dice to quest outcomes",
  },
  {
    title: "Real-Time Chat",
    href: "/features/chat",
    description: "Roll dice in chat",
  },
  {
    title: "Forums",
    href: "/features/forums",
    description: "Embed rolls in posts",
  },
  {
    title: "Character Sheets",
    href: "/features/character-sheets",
    description: "Track stats that affect rolls",
  },
];

export default function DiceFeaturePage() {
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Features", href: "/features" },
    { label: "Dice Rolling" },
  ];

  const webPageJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Dice Rolling System",
    description:
      "Built-in dice rolling with proper randomization, roll history, and custom formulas for roleplay.",
    url: "https://worldforger.online/features/dice",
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
                <Dices className="h-8 w-8" />
              </div>
            </div>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl mb-6">
              Dice Rolling System{" "}
              <span className="gradient-text">for Fair Play</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed mb-6">
              Integrated dice rolling with cryptographically secure randomization,
              complete roll history, and support for any dice formula. Perfect for combat,
              skill checks, and any roleplay that needs trustworthy randomness. The
              definitive online dice roller for RP communities.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              Randomness adds tension, drama, and fairness to roleplay. When a sword
              swing might hit or miss based on a die roll, every combat feels dangerous.
              When a persuasion attempt depends on chance modified by skill, characters
              with different builds get different outcomes. Dice transform collaborative
              writing into a game with stakes.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              WorldForger&apos;s dice system brings the reliability of tabletop gaming to
              text-based roleplay. Every roll is verifiably random, permanently logged,
              and visible to relevant parties. No more honor-system dice where players
              suspiciously never fail. No more external dice bots that fragment your
              community across platforms. Just fair, integrated, trustworthy dice.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
              <NotifyCtaButton size="lg">
                Start Rolling Dice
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
                Dice Rolling Done Right
              </h2>
              <p className="mt-4 text-muted-foreground">
                Every feature a tabletop or roleplay community needs for fair,
                verifiable dice mechanics integrated into your platform.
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
                How Dice Rolling Works
              </h2>
              <p className="mt-4 text-muted-foreground">
                Simple to use, impossible to cheat, endlessly configurable.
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
                Pro Tips for Dice Systems
              </h2>
              <p className="mt-4 text-muted-foreground">
                Best practices for implementing dice mechanics in your roleplay community.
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
                Dice Formulas for Any System
              </h2>
              <p className="mt-4 text-muted-foreground">
                Support for popular tabletop systems and custom homebrew mechanics.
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

        {/* Why Dice Matter Section */}
        <section className="py-16 bg-muted/30">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-3xl">
              <div className="flex justify-center mb-4">
                <BookOpen className="h-8 w-8 text-primary" />
              </div>
              <h2 className="text-3xl font-bold tracking-tight text-center mb-8">
                Why Dice Enhance Roleplay
              </h2>
              <div className="prose prose-lg dark:prose-invert mx-auto">
                <p className="text-muted-foreground">
                  Dice introduce an element of genuine uncertainty that pure collaborative
                  writing cannot achieve. When outcomes are predetermined by author consensus,
                  stories can feel safe - the hero always wins, the plan always works, the
                  villain always escapes when convenient. Dice break this predictability.
                  Sometimes the hero fails. Sometimes the desperate gamble succeeds against
                  all odds. These unexpected turns create memorable moments.
                </p>
                <p className="text-muted-foreground">
                  Dice also provide fairness in competitive or confrontational scenes.
                  When two characters fight, both players naturally want their character to
                  win. Without a neutral arbiter, these scenes can become frustrating
                  negotiations or one-sided power fantasies. Dice remove the argument - the
                  numbers decide, modified by the abilities each character has earned through
                  proper development.
                </p>
                <p className="text-muted-foreground">
                  Finally, dice validate character builds. When your carefully crafted
                  warrior with high combat stats consistently outperforms others in battle,
                  the investment feels worthwhile. When your social character talks their
                  way past guards thanks to charisma bonuses, the specialization pays off.
                  Dice make character statistics meaningful rather than decorative, turning
                  character sheets into meaningful gameplay documents.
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
                Ready to Roll?
              </h2>
              <p className="mt-6 text-lg text-primary-foreground/80">
                Add fair, verifiable dice rolling to your roleplay community.
                No more honor system - just trustworthy randomness.
              </p>
              <div className="mt-10">
                <NotifyCtaButton
                  size="xl"
                  className="bg-white text-primary hover:bg-white/90"
                >
                  Get Dice Rolling Free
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

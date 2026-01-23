"use client";

import * as React from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { cn } from "@/lib/utils";
import { NotifyCtaLink } from "@/components/notify-cta-button";

interface FAQItem {
  question: string;
  answer: string;
  relatedLink?: {
    text: string;
    href: string;
  };
}

const faqCategories: { category: string; items: FAQItem[] }[] = [
  {
    category: "About GuildForger",
    items: [
      {
        question: "What is GuildForger?",
        answer:
          "GuildForger is an all-in-one platform for creating and managing gaming guilds and communities. It provides forums, real-time chat, roster management, event scheduling, DKP systems, member progression, and more - everything you need to run a guild without cobbling together multiple tools or bots.",
        relatedLink: {
          text: "Read about the GuildForger team",
          href: "/about",
        },
      },
      {
        question: "Who is GuildForger for?",
        answer:
          "GuildForger is designed for anyone running a gaming community. This includes MMO raid guilds, esports teams, competitive gaming clans, multi-game organizations, tabletop RPG groups, and LARP organizations. Whether you're running a small friend group or a large public guild, GuildForger scales to your needs.",
      },
      {
        question: "Is GuildForger free?",
        answer:
          "Yes! GuildForger offers a free Starter tier that includes all essential features for running a guild. This includes forums, chat, basic event scheduling, and member management. Premium tiers (Pro and Enterprise) unlock advanced features like custom domains, priority support, larger storage, and additional customization options.",
        relatedLink: {
          text: "See GuildForger pricing plans",
          href: "/#pricing",
        },
      },
      {
        question: "How is GuildForger different from Discord?",
        answer:
          "Discord is great for real-time chat and voice, but important information gets buried in the scroll. GuildForger is purpose-built for guilds with native support for persistent forums, DKP tracking, roster management, event scheduling, and member progression. No bots to configure, no workarounds needed - everything works together seamlessly.",
        relatedLink: {
          text: "Read the GuildForger vs Discord comparison",
          href: "/alternatives/discord-alternative",
        },
      },
    ],
  },
  {
    category: "Getting Started",
    items: [
      {
        question: "How do I create a guild?",
        answer:
          "Creating a guild takes just a few minutes. Sign up for a free account, click 'Create Guild', choose your guild name and theme, and you're ready to start building. You can customize your forums, set up ranks, configure event scheduling, and invite members right away.",
        relatedLink: {
          text: "Start your free guild",
          href: "/register",
        },
      },
      {
        question: "Do I need coding skills to use GuildForger?",
        answer:
          "Not at all! GuildForger is designed for everyone, regardless of technical background. Everything is configured through an intuitive visual interface - create forums, set up DKP systems, design member profiles, and customize your guild's appearance without writing a single line of code.",
      },
      {
        question: "Can I migrate from another platform?",
        answer:
          "Yes, we offer migration assistance for guilds moving from other platforms like Discord, Guilded, Enjin, or spreadsheets. Contact our support team and we'll help you transfer your content, member accounts, and data to make the transition as smooth as possible.",
        relatedLink: {
          text: "Compare guild platforms",
          href: "/alternatives",
        },
      },
      {
        question: "How do I invite members to my guild?",
        answer:
          "You can share your guild's unique link directly, or use the built-in invitation system to send email invites. You control whether your guild is open (anyone can join), requires approval, or is invite-only. Member management tools let you set ranks, permissions, and access levels.",
      },
    ],
  },
  {
    category: "Features & Functionality",
    items: [
      {
        question: "How does the DKP system work?",
        answer:
          "GuildForger supports multiple loot distribution systems including DKP, EPGP, and loot council. Members earn points through raid attendance and guild activities. Officers can configure point values, decay rates, and spending rules. Full history and reports help maintain transparency.",
        relatedLink: {
          text: "View DKP features",
          href: "/features",
        },
      },
      {
        question: "How does event scheduling work?",
        answer:
          "Create events with date, time, description, and role requirements (tanks, healers, DPS, etc.). Members sign up with their attendance status and preferred roles. Officers see at a glance who's coming and can manage the roster. Automatic reminders help ensure good turnout.",
      },
      {
        question: "What is member progression?",
        answer:
          "Members earn points through guild activities - attending events, posting in forums, helping other members. These points drive automatic rank-ups, unlock achievements, and determine member tiers. You can customize ranks, badges, and what each level unlocks.",
      },
      {
        question: "Can I create custom currencies?",
        answer:
          "Yes! Create currencies with your own names - DKP, guild coins, points, or whatever fits your guild. Members earn currency through attendance and activities. Use it for loot bidding, shop rewards, or any other purpose you design.",
      },
      {
        question: "Is there real-time chat?",
        answer:
          "Yes, GuildForger includes real-time chat channels alongside persistent forums. Use chat for raid coordination, voice alternative, or general socializing. Chat and forums are integrated, so you can easily reference or link between them.",
      },
    ],
  },
  {
    category: "Customization & Settings",
    items: [
      {
        question: "Can I use my own domain name?",
        answer:
          "Yes! Pro and Enterprise plans include custom domain support. You can use your own domain (e.g., myguild.com) or a free subdomain of ours (e.g., myguild.guildforger.online). We handle all the technical DNS setup and SSL certificates for you.",
      },
      {
        question: "How much can I customize the appearance?",
        answer:
          "Extensively. Choose from pre-built themes or customize colors, fonts, layouts, and branding to match your guild. Upload custom banners, logos, and background images. Pro users get additional customization options including CSS access for pixel-perfect control.",
      },
      {
        question: "Can I control who sees what content?",
        answer:
          "Absolutely. GuildForger has granular permission controls. Set forums, chat channels, and features to be visible to everyone, logged-in members, specific ranks, or individual users. Perfect for separating officer discussions, raid team sections, or gating content by rank.",
      },
    ],
  },
  {
    category: "Security & Privacy",
    items: [
      {
        question: "Is my guild data safe?",
        answer:
          "Yes. Each guild is completely isolated using enterprise-grade security (PostgreSQL Row-Level Security). Your data is encrypted at rest and in transit. We perform daily automated backups and maintain high availability. We never sell or share your data with third parties.",
      },
      {
        question: "Who owns the content in my guild?",
        answer:
          "You and your members retain ownership of all content created in your guild. GuildForger provides the platform, but your guides, strategies, and creative works remain yours. You can export your data at any time.",
      },
      {
        question: "What moderation tools are available?",
        answer:
          "Guild admins have full moderation capabilities: warning systems, temporary/permanent bans, content removal, IP tracking, post approval queues, and audit logs. You can also appoint officers with customizable permission levels.",
      },
    ],
  },
  {
    category: "Support & Community",
    items: [
      {
        question: "What support is available?",
        answer:
          "Free tier users get community support through our Discord server and knowledge base. Pro users get priority email support with 24-hour response times. Enterprise users get dedicated support with a named account manager and faster response times.",
      },
      {
        question: "Is there a trial period for premium features?",
        answer:
          "Yes! We offer a 14-day free trial of Pro features. No credit card required to start. Experience the full feature set before deciding. If Pro isn't for you, simply continue using the free Starter plan with no pressure or payment.",
      },
      {
        question: "Can I request new features?",
        answer:
          "Absolutely! We actively develop GuildForger based on guild leader feedback. Submit feature requests through our feedback portal and vote on suggestions from other users. The most requested features get prioritized in our development roadmap.",
        relatedLink: {
          text: "Contact us with feedback",
          href: "/contact",
        },
      },
    ],
  },
];

function FAQAccordionItem({
  question,
  answer,
  relatedLink,
  isOpen,
  onClick,
}: FAQItem & { isOpen: boolean; onClick: () => void }) {
  return (
    <div className="border-b last:border-b-0">
      <button
        className="flex w-full items-center justify-between py-5 text-left"
        onClick={onClick}
        aria-expanded={isOpen}
      >
        <span className="text-base font-medium pr-4">{question}</span>
        <ChevronDown
          className={cn(
            "h-5 w-5 flex-shrink-0 text-muted-foreground transition-transform duration-200",
            isOpen && "rotate-180"
          )}
        />
      </button>
      <div
        className={cn(
          "overflow-hidden transition-all duration-300",
          isOpen ? "max-h-[500px] pb-5" : "max-h-0"
        )}
      >
        <p className="text-muted-foreground leading-relaxed">{answer}</p>
        {relatedLink && (
          <Link
            href={relatedLink.href}
            className="inline-block mt-3 text-sm font-medium text-primary hover:underline"
          >
            {relatedLink.text} &rarr;
          </Link>
        )}
      </div>
    </div>
  );
}

export default function FAQPage() {
  const [openItems, setOpenItems] = React.useState<Record<string, number | null>>(() => {
    const initial: Record<string, number | null> = {};
    faqCategories.forEach((cat) => {
      initial[cat.category] = 0;
    });
    return initial;
  });

  const toggleItem = (category: string, index: number) => {
    setOpenItems((prev) => ({
      ...prev,
      [category]: prev[category] === index ? null : index,
    }));
  };

  const faqPageSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqCategories.flatMap((cat) =>
      cat.items.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      }))
    ),
  };

  const breadcrumbSchema = {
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
        name: "FAQ",
        item: "https://guildforger.online/faq",
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <Header />
      <main className="pt-32 pb-20">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav className="mb-8 text-sm text-muted-foreground" aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-1">
              <li className="flex items-center">
                <Link href="/" className="hover:text-foreground transition-colors">
                  Home
                </Link>
              </li>
              <li className="flex items-center">
                <span className="mx-2 text-muted-foreground/50">/</span>
                <span className="text-foreground">FAQ</span>
              </li>
            </ol>
          </nav>

          <div className="mb-12 text-center">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
              Frequently Asked <span className="gradient-text">Questions</span>
            </h1>
            <p className="mt-6 text-xl text-muted-foreground max-w-2xl mx-auto">
              Everything you need to know about GuildForger and guild management.
              Can&apos;t find what you&apos;re looking for?{" "}
              <Link href="/contact" className="text-primary hover:underline">
                Contact us
              </Link>
              .
            </p>
          </div>

          {/* Category navigation */}
          <nav className="mb-12 p-6 bg-muted/30 rounded-2xl">
            <h2 className="text-lg font-semibold mb-4">Jump to Section</h2>
            <div className="flex flex-wrap gap-2">
              {faqCategories.map((cat) => (
                <a
                  key={cat.category}
                  href={`#${cat.category.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
                  className="text-sm px-3 py-1.5 rounded-full bg-background border hover:border-primary hover:text-primary transition-colors"
                >
                  {cat.category}
                </a>
              ))}
            </div>
          </nav>

          {/* FAQ sections */}
          <div className="space-y-12">
            {faqCategories.map((cat) => (
              <section
                key={cat.category}
                id={cat.category.toLowerCase().replace(/[^a-z0-9]+/g, "-")}
                className="scroll-mt-24"
              >
                <h2 className="text-2xl font-bold mb-6 text-primary">
                  {cat.category}
                </h2>
                <div className="bg-card rounded-2xl border p-6">
                  {cat.items.map((item, index) => (
                    <FAQAccordionItem
                      key={index}
                      question={item.question}
                      answer={item.answer}
                      relatedLink={item.relatedLink}
                      isOpen={openItems[cat.category] === index}
                      onClick={() => toggleItem(cat.category, index)}
                    />
                  ))}
                </div>
              </section>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-16 text-center p-8 bg-primary rounded-2xl">
            <h2 className="text-2xl font-bold mb-4 text-primary-foreground">
              Ready to Get Started?
            </h2>
            <p className="text-primary-foreground/80 mb-6 max-w-xl mx-auto">
              Create your guild today. Free to start, no credit card required.
            </p>
            <NotifyCtaLink
              className="inline-flex items-center justify-center rounded-md bg-white px-8 py-4 text-base font-semibold text-primary shadow-sm hover:bg-white/90 transition-colors"
            >
              Create Your Guild Free
            </NotifyCtaLink>
          </div>

          {/* Related pages */}
          <div className="mt-12 pt-8 border-t">
            <h2 className="text-lg font-semibold mb-4">Related Resources</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <Link
                href="/guides"
                className="block p-4 rounded-xl border hover:border-primary transition-colors"
              >
                <h3 className="font-medium mb-1">Guild Management Guides</h3>
                <p className="text-sm text-muted-foreground">
                  Step-by-step tutorials for building and managing guilds
                </p>
              </Link>
              <Link
                href="/alternatives"
                className="block p-4 rounded-xl border hover:border-primary transition-colors"
              >
                <h3 className="font-medium mb-1">Platform Comparisons</h3>
                <p className="text-sm text-muted-foreground">
                  See how GuildForger compares to Discord, Guilded, and more
                </p>
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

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
    category: "About WorldForger",
    items: [
      {
        question: "What is WorldForger?",
        answer:
          "WorldForger is an all-in-one platform for creating and managing online roleplay communities. It provides forums, real-time chat, character sheets, quests, virtual economies, inventory systems, and more - everything you need to run text-based roleplay games without cobbling together multiple tools or writing code.",
        relatedLink: {
          text: "Read about the WorldForger team",
          href: "/about",
        },
      },
      {
        question: "Who is WorldForger for?",
        answer:
          "WorldForger is designed for anyone who wants to create or join online roleplay communities. This includes GM/DMs running games, community administrators, writers who enjoy collaborative fiction, tabletop enthusiasts moving online, and players looking for organized roleplay experiences. Whether you're running a small friend group or a large public community, WorldForger scales to your needs.",
      },
      {
        question: "Is WorldForger free?",
        answer:
          "Yes! WorldForger offers a free Starter tier that includes all essential features for running a roleplay community. This includes forums, chat, character sheets, and basic game systems. Premium tiers (Pro and Enterprise) unlock advanced features like custom domains, priority support, larger storage, and additional customization options.",
        relatedLink: {
          text: "See WorldForger pricing plans",
          href: "/#pricing",
        },
      },
      {
        question: "How is WorldForger different from Discord?",
        answer:
          "Discord is a general chat platform that roleplayers have adapted for their needs, but it wasn't designed for RP. WorldForger is purpose-built for roleplay communities with native support for character sheets, persistent forums, IC/OOC separation, virtual economies, quest systems, and organized storytelling tools. No bots to configure, no workarounds needed.",
        relatedLink: {
          text: "Read the WorldForger vs Discord comparison",
          href: "/alternatives/discord-alternative",
        },
      },
    ],
  },
  {
    category: "Getting Started",
    items: [
      {
        question: "How do I create a community?",
        answer:
          "Creating a community takes just a few minutes. Sign up for a free account, click 'Create Community', choose your community name and theme, and you're ready to start building. You can customize your forums, set up character templates, configure game systems, and invite members right away.",
        relatedLink: {
          text: "Start your free roleplay community",
          href: "/register",
        },
      },
      {
        question: "Do I need coding skills to use WorldForger?",
        answer:
          "Not at all! WorldForger is designed for everyone, regardless of technical background. Everything is configured through an intuitive visual interface - create forums, set up economies, design character sheets, and customize your community's appearance without writing a single line of code.",
      },
      {
        question: "Can I migrate from another platform?",
        answer:
          "Yes, we offer migration assistance for communities moving from other platforms like Jcink, ProBoards, or custom forums. Contact our support team and we'll help you transfer your content, user accounts, and data to make the transition as smooth as possible.",
        relatedLink: {
          text: "Compare roleplay platforms",
          href: "/alternatives",
        },
      },
      {
        question: "How do I invite members to my community?",
        answer:
          "You can share your community's unique link directly, or use the built-in invitation system to send email invites. You control whether your community is open (anyone can join), requires approval, or is invite-only. Member management tools let you set roles, permissions, and access levels.",
      },
    ],
  },
  {
    category: "Features & Functionality",
    items: [
      {
        question: "What are character sheets?",
        answer:
          "Character sheets are customizable profiles where players store information about their roleplay characters - name, appearance, personality, backstory, abilities, stats, and more. Community admins create templates that define what fields are available. Sheets can include text, images, stats, and custom fields tailored to your setting.",
        relatedLink: {
          text: "View character sheet features",
          href: "/features",
        },
      },
      {
        question: "How does the virtual economy work?",
        answer:
          "You can create custom currencies with your own names (gold, credits, gems, etc.). Players earn currency through activities, quest completion, or purchases. They spend it in your shops on items that go into their inventory. You control pricing, stock, item effects, and how currency flows through your community.",
      },
      {
        question: "What are quests?",
        answer:
          "Quests are structured activities or story arcs that players can participate in. They can have objectives, time limits, difficulty levels, and rewards. GMs use quests to organize storylines, while players track their progress and earn rewards upon completion. Perfect for both casual activities and epic campaigns.",
      },
      {
        question: "Can I use dice or game mechanics?",
        answer:
          "Yes! WorldForger supports integrated dice rolling for systems that use random chance. You can set up custom dice formulas, skill checks, and combat systems. Whether you prefer freeform storytelling or structured mechanics like D&D-style rolls, you can configure your community's approach.",
      },
      {
        question: "Is there real-time chat?",
        answer:
          "Yes, WorldForger includes real-time chat channels alongside persistent forums. Use chat for quick IC interactions, OOC planning, or community socializing. Chat and forums are integrated, so you can easily reference or link between them.",
      },
    ],
  },
  {
    category: "Customization & Settings",
    items: [
      {
        question: "Can I use my own domain name?",
        answer:
          "Yes! Pro and Enterprise plans include custom domain support. You can use your own domain (e.g., myworld.com) or a free subdomain of ours (e.g., myworld.worldforger.online). We handle all the technical DNS setup and SSL certificates for you.",
      },
      {
        question: "How much can I customize the appearance?",
        answer:
          "Extensively. Choose from pre-built themes or customize colors, fonts, layouts, and branding to match your world. Upload custom banners, logos, and background images. Pro users get additional customization options including CSS access for pixel-perfect control.",
      },
      {
        question: "Can I control who sees what content?",
        answer:
          "Absolutely. WorldForger has granular permission controls. Set forums, chat channels, and features to be visible to everyone, logged-in members, specific roles, or individual users. Perfect for separating IC and OOC areas, creating private staff sections, or gating content for different member levels.",
      },
    ],
  },
  {
    category: "Security & Privacy",
    items: [
      {
        question: "Is my community data safe?",
        answer:
          "Yes. Each community is completely isolated using enterprise-grade security (PostgreSQL Row-Level Security). Your data is encrypted at rest and in transit. We perform daily automated backups and maintain high availability. We never sell or share your data with third parties.",
      },
      {
        question: "Who owns the content in my community?",
        answer:
          "You and your members retain ownership of all content created in your community. WorldForger provides the platform, but your stories, characters, and creative works remain yours. You can export your data at any time.",
      },
      {
        question: "What moderation tools are available?",
        answer:
          "Community admins have full moderation capabilities: warning systems, temporary/permanent bans, content removal, IP tracking, post approval queues, and audit logs. You can also appoint moderators with customizable permission levels.",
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
        question: "Where can I learn more about roleplay terminology?",
        answer:
          "Check out our Roleplay Glossary for definitions of common terms like IC, OOC, literate RP, godmodding, metagaming, and more. It's a great resource for newcomers to online roleplay.",
        relatedLink: {
          text: "Read the roleplay terminology glossary",
          href: "/glossary",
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
        item: "https://worldforger.online",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "FAQ",
        item: "https://worldforger.online/faq",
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
      <main className="py-16 lg:py-24">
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
              Everything you need to know about WorldForger and online roleplay
              communities. Can&apos;t find what you&apos;re looking for?{" "}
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
              Create your roleplay community today. Free to start, no credit card
              required.
            </p>
            <NotifyCtaLink
              className="inline-flex items-center justify-center rounded-md bg-white px-8 py-4 text-base font-semibold text-primary shadow-sm hover:bg-white/90 transition-colors"
            >
              Create Your Community Free
            </NotifyCtaLink>
          </div>

          {/* Related pages */}
          <div className="mt-12 pt-8 border-t">
            <h2 className="text-lg font-semibold mb-4">Related Resources</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <Link
                href="/glossary"
                className="block p-4 rounded-xl border hover:border-primary transition-colors"
              >
                <h3 className="font-medium mb-1">Roleplay Terminology Glossary</h3>
                <p className="text-sm text-muted-foreground">
                  Learn common RP terms like IC, OOC, literate RP, and more
                </p>
              </Link>
              <Link
                href="/guides"
                className="block p-4 rounded-xl border hover:border-primary transition-colors"
              >
                <h3 className="font-medium mb-1">Community Building Guides</h3>
                <p className="text-sm text-muted-foreground">
                  Step-by-step tutorials for creating and managing communities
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

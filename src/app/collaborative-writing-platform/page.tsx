import { Metadata } from "next";
import { KeywordLanding } from "@/components/keyword-landing";

export const metadata: Metadata = {
  title: "Collaborative Writing Platform - Create Stories Together",
  description:
    "The premier collaborative writing platform for creative writers. Build communities where authors craft stories together with organized tools and engaging features.",
  keywords: [
    "collaborative writing platform",
    "collaborative writing",
    "collaborative storytelling",
    "co-writing platform",
    "shared writing",
    "creative writing community",
    "story collaboration",
    "writing partners",
  ],
  openGraph: {
    title: "Collaborative Writing Platform - Create Stories Together",
    description:
      "The premier collaborative writing platform for creative writers. Build communities where authors craft stories together with organized tools and engaging features.",
  },
  alternates: {
    canonical: "https://worldforger.online/collaborative-writing-platform",
  },
};

const softwareJsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "WorldForger Collaborative Writing Platform",
  applicationCategory: "WebApplication",
  operatingSystem: "Web",
  description:
    "Collaborative writing platform for creating communities where writers craft stories together through roleplay and shared narrative.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function CollaborativeWritingPlatformPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareJsonLd) }}
      />
      <KeywordLanding
        headline="Where Writers Create Stories Together"
        subheadline="Build vibrant communities for collaborative fiction. WorldForger gives creative writers the tools to craft shared narratives, develop characters together, and bring fictional worlds to life."
        features={[
          {
            title: "Structured Storytelling",
            description:
              "Organized spaces for different storylines, locations, and character groups. Keep narratives clear.",
            icon: "📖",
          },
          {
            title: "Character Development",
            description:
              "Rich profiles where characters grow over time. Track relationships, history, and development arcs.",
            icon: "✨",
          },
          {
            title: "World-Building Tools",
            description:
              "Wiki pages, location guides, and lore documentation. Build immersive worlds together.",
            icon: "🗺️",
          },
          {
            title: "Writing Community",
            description:
              "Connect with fellow writers who share your creative passions and storytelling style.",
            icon: "👥",
          },
          {
            title: "Feedback & Growth",
            description:
              "Improve your craft through collaboration. Learn from other writers and develop your voice.",
            icon: "📝",
          },
          {
            title: "Permanent Library",
            description:
              "Your collaborative stories are preserved forever. Build a portfolio of shared creative work.",
            icon: "📚",
          },
        ]}
        benefits={[
          "Find writing partners who match your style and interests",
          "Flexible pacing - write when inspiration strikes",
          "Develop characters through authentic interaction",
          "Practice dialogue, description, and narrative craft",
          "Build lasting friendships with fellow creatives",
          "Create something meaningful together",
        ]}
        testimonial={{
          quote:
            "I've improved more as a writer in six months of collaborative fiction than in years of writing alone. The community pushes you to be better.",
          author: "Elena K.",
          role: "Writer, Midnight Consortium",
        }}
        relatedLinks={[
          {
            title: "How to Start a Roleplay Community",
            href: "/guides/how-to-start-roleplay-community",
            description: "Step-by-step guide to launching a writing community.",
          },
          {
            title: "How to Find Writing Partners",
            href: "/blog/how-to-find-roleplay-partners",
            description: "Connect with compatible collaborative writers.",
          },
          {
            title: "Human vs AI Roleplay",
            href: "/blog/why-human-roleplay-beats-ai",
            description: "Why real human partners create better stories.",
          },
          {
            title: "Fandom Roleplay Communities",
            href: "/use-cases/fandom-roleplay",
            description: "Build communities around your favorite fictional worlds.",
          },
          {
            title: "Community Management Tips",
            href: "/guides/roleplay-community-management",
            description: "Run a successful collaborative writing group.",
          },
          {
            title: "Modern Roleplay Settings",
            href: "/use-cases/modern-roleplay",
            description: "Create contemporary slice-of-life stories together.",
          },
        ]}
        faqItems={[
          {
            question: "How is collaborative writing different from solo writing?",
            answer:
              "In collaborative writing, multiple authors contribute to the same story, typically each writing for their own characters. This creates surprising plot developments, authentic dialogue through genuine interaction, and stories that no single author could create alone.",
          },
          {
            question: "Do I need to be an experienced writer?",
            answer:
              "Writers of all levels are welcome. Many communities have different tiers for different skill levels. Collaborative writing is actually one of the best ways to improve - you learn from partners and get natural feedback through the writing process.",
          },
          {
            question: "What genres can I write?",
            answer:
              "Any genre you can imagine. Fantasy, sci-fi, romance, horror, mystery, slice-of-life, historical fiction - there are collaborative writing communities for every interest. You can also create original worlds or write in existing fictional universes.",
          },
          {
            question: "How do I find compatible writing partners?",
            answer:
              "WorldForger communities typically have partner search features where you can post your interests, writing style, and availability. Many communities also facilitate introductions and have systems for matching writers with similar preferences.",
          },
        ]}
      />
    </>
  );
}

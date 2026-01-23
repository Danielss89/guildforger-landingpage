import { Metadata } from "next";
import { KeywordLanding } from "@/components/keyword-landing";

export const metadata: Metadata = {
  title: "Literate Roleplay Community Platform - Advanced RP",
  description:
    "Build literate and advanced literate roleplay communities. Tools for serious writers who value detailed posts, rich character development, and quality collaborative fiction.",
  keywords: [
    "literate roleplay",
    "advanced literate roleplay",
    "literate rp",
    "detailed roleplay",
    "paragraph roleplay",
    "serious roleplay community",
    "quality roleplay",
    "advanced roleplay platform",
  ],
  openGraph: {
    title: "Literate Roleplay Community Platform - Advanced RP",
    description:
      "Build literate and advanced literate roleplay communities. Tools for serious writers who value detailed posts, rich character development, and quality collaborative fiction.",
  },
  alternates: {
    canonical: "https://worldforger.online/literate-roleplay-community",
  },
};

const softwareJsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "WorldForger Literate Roleplay Platform",
  applicationCategory: "WebApplication",
  operatingSystem: "Web",
  description:
    "Platform for building literate and advanced literate roleplay communities focused on quality writing and detailed character development.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function LiterateRoleplayCommunityPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareJsonLd) }}
      />
      <KeywordLanding
        headline="For Writers Who Take Roleplay Seriously"
        subheadline="Build communities for literate and advanced literate roleplay. Rich formatting, detailed character profiles, and features designed for writers who value quality over quantity."
        features={[
          {
            title: "Rich Text Formatting",
            description:
              "Full formatting support for detailed posts. Headers, italics, quotes - write beautifully.",
            icon: "✍️",
          },
          {
            title: "Detailed Profiles",
            description:
              "Character sheets with unlimited custom fields for the depth literate writers demand.",
            icon: "📋",
          },
          {
            title: "Writing Samples",
            description:
              "Showcase writing quality during applications. Find partners who match your level.",
            icon: "📝",
          },
          {
            title: "No Character Limits",
            description:
              "Write as much as the scene needs. No arbitrary limits on post length or detail.",
            icon: "📖",
          },
          {
            title: "Application Systems",
            description:
              "Control who joins with customizable application processes and quality standards.",
            icon: "✅",
          },
          {
            title: "Organized Archives",
            description:
              "Your detailed writing deserves to be preserved and easily revisited.",
            icon: "🗄️",
          },
        ]}
        benefits={[
          "Attract writers who value quality and effort",
          "Tools that support rather than limit detailed writing",
          "Application systems to maintain community standards",
          "No pressure for rushed, low-quality responses",
          "Build a portfolio of your best collaborative work",
          "Find long-term writing partners who match your dedication",
        ]}
        testimonial={{
          quote:
            "After years of Discord where my posts got lost and partners expected instant replies, WorldForger feels like coming home. Finally, a platform that respects the craft.",
          author: "Alexandra D.",
          role: "Writer, Whispers of Aethermoor",
        }}
        relatedLinks={[
          {
            title: "Literate Roleplay Guide",
            href: "/blog/literate-roleplay-guide",
            description: "Understand literacy levels and improve your writing.",
          },
          {
            title: "Character Sheet Templates",
            href: "/blog/character-sheet-templates-roleplay",
            description: "Create detailed character profiles that impress.",
          },
          {
            title: "How to Find RP Partners",
            href: "/blog/how-to-find-roleplay-partners",
            description: "Connect with serious writers who match your level.",
          },
          {
            title: "Play-by-Post Platform",
            href: "/play-by-post-roleplay",
            description: "The perfect format for detailed, thoughtful writing.",
          },
          {
            title: "Fantasy Roleplay",
            href: "/use-cases/fantasy-roleplay",
            description: "Build rich fantasy worlds for advanced writers.",
          },
          {
            title: "Discord Alternative",
            href: "/alternatives/discord-alternative",
            description: "Why literate writers prefer organized forums.",
          },
        ]}
        faqItems={[
          {
            question: "What does 'literate' roleplay mean?",
            answer:
              "Literate roleplay typically refers to communities with higher writing standards - multiple paragraphs per post, proper grammar, detailed descriptions, and character depth. 'Advanced literate' often means 5+ paragraphs with novel-quality prose. Exact definitions vary by community.",
          },
          {
            question: "How do I maintain quality standards in my community?",
            answer:
              "WorldForger supports customizable application processes where you can require writing samples, set minimum post length expectations, and review applicants before approval. You can also set community guidelines that are displayed prominently to all members.",
          },
          {
            question: "Will my detailed posts be preserved properly?",
            answer:
              "Yes. Unlike chat platforms where content scrolls away, WorldForger keeps your posts exactly where you put them, with full formatting intact. You can browse years of detailed writing without it getting buried or lost.",
          },
          {
            question: "Can I set different standards for different areas?",
            answer:
              "Absolutely. Many communities have 'main' roleplay areas with strict standards and casual spaces with relaxed requirements. You have full control over expectations for different forums and thread types.",
          },
        ]}
      />
    </>
  );
}

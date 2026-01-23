import { Metadata } from "next";
import { KeywordLanding } from "@/components/keyword-landing";

export const metadata: Metadata = {
  title: "Online Roleplay Platform - Where Stories Come to Life",
  description:
    "The premier online roleplay platform for text-based storytelling. Forums, real-time chat, character management, and game systems. Join or create a community.",
  keywords: [
    "online roleplay platform",
    "roleplay platform",
    "text roleplay platform",
    "rp platform",
    "online rpg platform",
    "collaborative storytelling platform",
  ],
  openGraph: {
    title: "Online Roleplay Platform - Where Stories Come to Life",
    description:
      "The premier online roleplay platform for text-based storytelling. Forums, real-time chat, character management, and game systems.",
  },
  alternates: {
    canonical: "https://worldforger.online/online-roleplay-platform",
  },
};

const webPageJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Online Roleplay Platform",
  description:
    "WorldForger is the premier online roleplay platform for text-based storytelling communities.",
  url: "https://worldforger.online/online-roleplay-platform",
};

export default function OnlineRoleplayPlatformPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageJsonLd) }}
      />
      <KeywordLanding
        headline="The Online Roleplay Platform for Serious Writers"
        subheadline="More than a forum. More than a chat app. WorldForger is a complete platform designed for immersive, long-form collaborative storytelling."
        features={[
          {
            title: "Forum + Chat Combined",
            description:
              "Long-form posts for storylines, real-time chat for quick interactions. Best of both worlds.",
            icon: "🔗",
          },
          {
            title: "Character Management",
            description:
              "Track multiple characters with detailed profiles, relationships, and development arcs.",
            icon: "📋",
          },
          {
            title: "Story Organization",
            description:
              "Keep plotlines organized with tags, archives, and timeline tracking.",
            icon: "📚",
          },
          {
            title: "Game Mechanics",
            description:
              "Add structure with quests, dice rolls, stats, and progression systems.",
            icon: "🎲",
          },
          {
            title: "Community Features",
            description:
              "News, announcements, events, and social features to build community bonds.",
            icon: "🏠",
          },
          {
            title: "Privacy Controls",
            description:
              "Control who sees what with granular permissions and private areas.",
            icon: "🔒",
          },
        ]}
        benefits={[
          "Designed specifically for roleplay, not adapted from generic forums",
          "All your community tools in one place",
          "Works beautifully on desktop, tablet, and mobile",
          "Reliable hosting with 99.9% uptime",
          "Regular updates with new features",
          "Active community of roleplay enthusiasts",
        ]}
        testimonial={{
          quote:
            "After years of juggling Discord, Google Docs, and forum sites, having everything in one platform is incredible. Our stories have never flowed better.",
          author: "Elena K.",
          role: "GM, Starfall Station",
        }}
        relatedLinks={[
          {
            title: "What is Play-by-Post?",
            href: "/blog/what-is-play-by-post-roleplay",
            description: "Complete guide to asynchronous collaborative writing.",
          },
          {
            title: "Forum vs Discord",
            href: "/blog/roleplay-forum-vs-discord",
            description: "Why organized platforms beat chat apps for serious RP.",
          },
          {
            title: "Human vs AI Roleplay",
            href: "/blog/why-human-roleplay-beats-ai",
            description: "Why real collaborative writing matters.",
          },
          {
            title: "Supernatural Roleplay",
            href: "/use-cases/supernatural-roleplay",
            description: "Build vampire and werewolf communities.",
          },
          {
            title: "Anime Roleplay",
            href: "/use-cases/anime-roleplay",
            description: "Create anime-inspired roleplay worlds.",
          },
          {
            title: "Horror Roleplay",
            href: "/use-cases/horror-roleplay",
            description: "Build spine-chilling survival horror communities.",
          },
        ]}
        faqItems={[
          {
            question: "How is this different from Discord or other chat platforms?",
            answer:
              "Discord is great for quick chat but terrible for long-form writing and organization. WorldForger gives you proper forums for stories, persistent character sheets, and tools built specifically for roleplay - while still offering real-time chat when you need it.",
          },
          {
            question: "Can I use WorldForger for play-by-post games?",
            answer:
              "Absolutely! WorldForger is perfect for play-by-post (PBP) roleplay. The forum system is designed for long-form posts, and features like dice rolling and character stats support traditional TTRPG-style games.",
          },
          {
            question: "Is my writing and content safe?",
            answer:
              "Yes. Your data is encrypted and backed up daily. Each community is isolated for security. We never sell or share your content, and you can export your data anytime.",
          },
          {
            question: "Can I run multiple storylines at once?",
            answer:
              "Yes! Create separate forums for different plotlines, locations, or time periods. Use tags and categories to keep everything organized no matter how complex your world becomes.",
          },
        ]}
      />
    </>
  );
}

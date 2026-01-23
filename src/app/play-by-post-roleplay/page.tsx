import { Metadata } from "next";
import { KeywordLanding } from "@/components/keyword-landing";

export const metadata: Metadata = {
  title: "Play-by-Post Roleplay Platform - PBP Community Builder",
  description:
    "The ultimate play-by-post roleplay platform. Build organized PBP communities with forums, character sheets, and tools designed for asynchronous collaborative writing.",
  keywords: [
    "play-by-post roleplay",
    "pbp roleplay",
    "play by post",
    "pbp forum",
    "asynchronous roleplay",
    "pbp community",
    "play-by-post platform",
    "pbp rpg",
  ],
  openGraph: {
    title: "Play-by-Post Roleplay Platform - PBP Community Builder",
    description:
      "The ultimate play-by-post roleplay platform. Build organized PBP communities with forums, character sheets, and tools designed for asynchronous collaborative writing.",
  },
  alternates: {
    canonical: "https://worldforger.online/play-by-post-roleplay",
  },
};

const softwareJsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "WorldForger Play-by-Post Platform",
  applicationCategory: "WebApplication",
  operatingSystem: "Web",
  description:
    "Play-by-post roleplay platform for creating asynchronous collaborative writing communities with organized forums and character management.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function PlayByPostRoleplayPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareJsonLd) }}
      />
      <KeywordLanding
        headline="Play-by-Post Roleplay, Perfected"
        subheadline="Build thriving PBP communities where writers craft detailed stories at their own pace. Organized forums, persistent archives, and tools designed for asynchronous collaborative writing."
        features={[
          {
            title: "Organized Thread System",
            description:
              "Keep scenes organized with categories, tags, and archives. Find any thread instantly, even years later.",
            icon: "📚",
          },
          {
            title: "Detailed Character Sheets",
            description:
              "Rich profiles with custom fields for the detailed character information PBP writers love.",
            icon: "👤",
          },
          {
            title: "Activity Tracking",
            description:
              "See who's posted, who owes replies, and keep your community active without pressure.",
            icon: "📊",
          },
          {
            title: "Permanent Archives",
            description:
              "Your stories are preserved forever. Re-read favorite scenes or continue old threads anytime.",
            icon: "🗄️",
          },
          {
            title: "Flexible Pacing",
            description:
              "No pressure for immediate responses. Post when you're ready to write your best.",
            icon: "⏰",
          },
          {
            title: "Global Community",
            description:
              "Timezone doesn't matter in PBP. Connect with writers worldwide without scheduling conflicts.",
            icon: "🌍",
          },
        ]}
        benefits={[
          "Built for asynchronous writing - no real-time pressure",
          "Searchable, organized content that never gets buried",
          "Support for long-form, detailed posts",
          "Character relationship tracking across threads",
          "Timeline and continuity tools for complex narratives",
          "Mobile-friendly for writing on the go",
        ]}
        testimonial={{
          quote:
            "Finally, a platform that understands how PBP actually works. The organization and archives are exactly what our community needed.",
          author: "Marcus T.",
          role: "Admin, Eternal Kingdoms RP",
        }}
        relatedLinks={[
          {
            title: "What is Play-by-Post Roleplay?",
            href: "/blog/what-is-play-by-post-roleplay",
            description: "Complete beginner's guide to PBP collaborative writing.",
          },
          {
            title: "PBP vs Live Roleplay",
            href: "/blog/play-by-post-vs-live-roleplay",
            description: "Compare pacing styles to find your perfect fit.",
          },
          {
            title: "How to Find Roleplay Partners",
            href: "/blog/how-to-find-roleplay-partners",
            description: "Proven strategies for finding compatible writing partners.",
          },
          {
            title: "Discord Alternative for RP",
            href: "/alternatives/discord-alternative",
            description: "Why forums beat chat apps for serious collaborative writing.",
          },
          {
            title: "Literate Roleplay Guide",
            href: "/blog/literate-roleplay-guide",
            description: "Level up your writing for advanced RP communities.",
          },
          {
            title: "Character Sheet Templates",
            href: "/blog/character-sheet-templates-roleplay",
            description: "Create effective character profiles for your community.",
          },
        ]}
        faqItems={[
          {
            question: "What is play-by-post roleplay?",
            answer:
              "Play-by-post (PBP) is collaborative storytelling where writers take turns posting as their characters. Unlike real-time roleplay, PBP is asynchronous - you post when you have time, and your partners respond when they can. This allows for more detailed writing and works around busy schedules.",
          },
          {
            question: "How is WorldForger better than Discord for PBP?",
            answer:
              "Discord is built for real-time chat, so content scrolls away and gets buried. WorldForger keeps threads organized permanently, supports long-form posts with rich formatting, and lets new members easily browse your community's history. You get the best of forums with modern features.",
          },
          {
            question: "Can I track multiple ongoing threads per character?",
            answer:
              "Yes! Characters can participate in multiple threads simultaneously. You can view all active threads for any character, track posting order, and manage complex storylines with timeline tools.",
          },
          {
            question: "Is there a way to notify partners when I post?",
            answer:
              "Yes. Members can subscribe to threads and receive notifications when new posts are added. You can also tag specific users in posts to ensure they see your response.",
          },
        ]}
      />
    </>
  );
}

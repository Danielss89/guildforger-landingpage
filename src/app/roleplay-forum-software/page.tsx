import { Metadata } from "next";
import { KeywordLanding } from "@/components/keyword-landing";

export const metadata: Metadata = {
  title: "Roleplay Forum Software - Build Your Community",
  description:
    "The best roleplay forum software for creating immersive online communities. Character sheets, quests, virtual economy, real-time chat, and more. Start free.",
  keywords: [
    "roleplay forum software",
    "roleplay forum",
    "forum roleplay",
    "rpg forum software",
    "roleplay community software",
    "pbp forum",
  ],
  openGraph: {
    title: "Roleplay Forum Software - Build Your Community",
    description:
      "The best roleplay forum software for creating immersive online communities. Character sheets, quests, virtual economy, real-time chat, and more.",
  },
  alternates: {
    canonical: "https://worldforger.online/roleplay-forum-software",
  },
};

const softwareJsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "WorldForger Roleplay Forum Software",
  applicationCategory: "WebApplication",
  operatingSystem: "Web",
  description:
    "Roleplay forum software for creating and managing online roleplay communities with character sheets, quests, and virtual economies.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function RoleplayForumSoftwarePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareJsonLd) }}
      />
      <KeywordLanding
        headline="Roleplay Forum Software Built for Storytellers"
        subheadline="Create immersive roleplay communities with purpose-built forums, character profiles, quests, and everything your writers need to bring their worlds to life."
        features={[
          {
            title: "Rich Forum System",
            description:
              "Organized forums for IC and OOC content with custom fields, permissions, and thread management.",
            icon: "💬",
          },
          {
            title: "Character Profiles",
            description:
              "Beautiful character sheets with unlimited custom fields for stats, abilities, history, and more.",
            icon: "👤",
          },
          {
            title: "Quest System",
            description:
              "Create adventures with objectives, rewards, and tracking. Keep your community engaged.",
            icon: "⚔️",
          },
          {
            title: "Virtual Economy",
            description:
              "Custom currencies, shops, and inventories. Let players earn and spend in your world.",
            icon: "💰",
          },
          {
            title: "Real-Time Chat",
            description:
              "Integrated chat for quick OOC conversations without leaving your community.",
            icon: "💭",
          },
          {
            title: "Custom Themes",
            description:
              "Make your community unique with customizable colors, layouts, and branding.",
            icon: "🎨",
          },
        ]}
        benefits={[
          "No coding required - visual admin panel for everything",
          "Mobile-responsive design works on any device",
          "All features included - no hunting for plugins",
          "Free tier for communities up to 50 members",
          "Enterprise-grade security with data isolation",
          "Active development with regular new features",
        ]}
        testimonial={{
          quote:
            "We switched from a traditional forum and the difference is night and day. The character sheets alone saved us hours of manual tracking.",
          author: "Sarah M.",
          role: "Admin, Stormhaven Chronicles",
        }}
        relatedLinks={[
          {
            title: "How to Start a Roleplay Community",
            href: "/guides/how-to-start-roleplay-community",
            description: "Step-by-step guide to launching your own RP community.",
          },
          {
            title: "What is Play-by-Post Roleplay?",
            href: "/blog/what-is-play-by-post-roleplay",
            description: "Complete beginner's guide to PBP collaborative writing.",
          },
          {
            title: "Forum vs Discord for Roleplay",
            href: "/blog/roleplay-forum-vs-discord",
            description: "Compare platforms to find what works best for your community.",
          },
          {
            title: "ProBoards Alternative",
            href: "/alternatives/proboards-alternative",
            description: "See how WorldForger compares to traditional forum software.",
          },
          {
            title: "Fantasy Roleplay Communities",
            href: "/use-cases/fantasy-roleplay",
            description: "Build epic fantasy worlds with the right tools.",
          },
          {
            title: "Essential Forum Features",
            href: "/guides/best-roleplay-forum-features",
            description: "What every serious roleplay platform needs.",
          },
        ]}
        faqItems={[
          {
            question: "What makes WorldForger different from regular forum software?",
            answer:
              "WorldForger is built specifically for roleplay communities. Where traditional forums require plugins, custom code, and workarounds for roleplay features, WorldForger includes character sheets, quests, virtual economies, and game systems out of the box.",
          },
          {
            question: "Do I need technical skills to set up a community?",
            answer:
              "Not at all. Everything is configured through a visual admin panel. You can create forums, set up character sheet fields, configure your economy, and customize the theme without writing any code.",
          },
          {
            question: "Can I migrate my existing community?",
            answer:
              "Yes! We offer migration assistance for communities moving from other platforms. Our team will help you transfer content, member accounts, and data.",
          },
          {
            question: "Is there a free option?",
            answer:
              "Yes. Our Starter plan is free forever for communities up to 50 members. It includes all core features with no ads. Upgrade to Pro or Enterprise when you need more capacity.",
          },
        ]}
      />
    </>
  );
}

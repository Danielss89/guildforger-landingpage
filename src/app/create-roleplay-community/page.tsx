import { Metadata } from "next";
import { KeywordLanding } from "@/components/keyword-landing";

export const metadata: Metadata = {
  title: "Create a Roleplay Community - Start Your World Today",
  description:
    "Create your own roleplay community in minutes. No coding needed. Forums, character sheets, quests, virtual economy - everything you need. Start free.",
  keywords: [
    "create roleplay community",
    "start roleplay community",
    "make roleplay forum",
    "roleplay community builder",
    "create rp server",
    "build roleplay website",
  ],
  openGraph: {
    title: "Create a Roleplay Community - Start Your World Today",
    description:
      "Create your own roleplay community in minutes. No coding needed. Forums, character sheets, quests, virtual economy - everything you need.",
  },
  alternates: {
    canonical: "https://worldforger.online/create-roleplay-community",
  },
};

const webPageJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Create a Roleplay Community",
  description:
    "Create your own roleplay community with WorldForger. No coding required.",
  url: "https://worldforger.online/create-roleplay-community",
};

export default function CreateRoleplayCommunityPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageJsonLd) }}
      />
      <KeywordLanding
        headline="Create Your Roleplay Community Today"
        subheadline="Launch your own roleplay world in minutes. No coding, no complicated setup - just your imagination and our powerful tools."
        features={[
          {
            title: "5-Minute Setup",
            description:
              "Pick a name, choose a theme, and you're live. Add forums and features as you grow.",
            icon: "⚡",
          },
          {
            title: "Character Creation",
            description:
              "Give members beautiful character profiles with the fields your world needs.",
            icon: "✨",
          },
          {
            title: "World Building Tools",
            description:
              "Create locations, factions, and lore pages. Build your universe piece by piece.",
            icon: "🌍",
          },
          {
            title: "Member Management",
            description:
              "Approve applications, assign roles, track activity. Run your community with ease.",
            icon: "👥",
          },
          {
            title: "Engagement Features",
            description:
              "Quests, achievements, and rewards keep members coming back for more.",
            icon: "🎯",
          },
          {
            title: "Growth Ready",
            description:
              "Start free, scale up. Our infrastructure grows with your community.",
            icon: "📈",
          },
        ]}
        benefits={[
          "Launch your community in under 5 minutes",
          "Everything included - no plugins or add-ons needed",
          "Your own subdomain or custom domain",
          "Built-in tools for managing members and content",
          "Free tier with no time limit",
          "Dedicated support to help you succeed",
        ]}
        testimonial={{
          quote:
            "I had my Harry Potter RP up and running in an afternoon. The house system, galleons, even Quidditch tracking - it just works.",
          author: "Marcus L.",
          role: "Founder, Hogwarts Reborn",
        }}
        relatedLinks={[
          {
            title: "How to Start a Roleplay Community",
            href: "/guides/how-to-start-roleplay-community",
            description: "Complete step-by-step guide for new community founders.",
          },
          {
            title: "Community Management Tips",
            href: "/guides/roleplay-community-management",
            description: "Run a successful, active community long-term.",
          },
          {
            title: "Harry Potter Roleplay",
            href: "/use-cases/harry-potter-roleplay",
            description: "See how to build the perfect wizarding world community.",
          },
          {
            title: "Fantasy Roleplay Setup",
            href: "/use-cases/fantasy-roleplay",
            description: "Create epic fantasy worlds with the right features.",
          },
          {
            title: "Essential Forum Features",
            href: "/guides/best-roleplay-forum-features",
            description: "What every successful RP community needs.",
          },
          {
            title: "Sci-Fi Roleplay",
            href: "/use-cases/sci-fi-roleplay",
            description: "Build space opera and cyberpunk communities.",
          },
        ]}
        faqItems={[
          {
            question: "How quickly can I get started?",
            answer:
              "You can have a basic community running in about 5 minutes. Sign up, name your community, and start inviting members. You can customize and add features as you go.",
          },
          {
            question: "What kind of roleplay communities can I create?",
            answer:
              "Any kind! Fantasy worlds, sci-fi universes, fandom communities (Harry Potter, Star Wars, etc.), modern settings, historical periods - WorldForger works for all genres.",
          },
          {
            question: "Can I invite members from my existing group?",
            answer:
              "Yes. Share your community link anywhere - Discord, social media, existing forums. Members can sign up and join immediately.",
          },
          {
            question: "What if I need help setting things up?",
            answer:
              "Our documentation covers everything, and our support team is here to help. Pro and Enterprise users get priority support for faster assistance.",
          },
        ]}
      />
    </>
  );
}

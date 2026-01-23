import { Metadata } from "next";
import { KeywordLanding } from "@/components/keyword-landing";

export const metadata: Metadata = {
  title: "Text Roleplay Website Builder - Create Your RP Site",
  description:
    "Build your own text roleplay website without coding. Professional forums, character sheets, game systems, and more. Perfect for play-by-post communities.",
  keywords: [
    "text roleplay website",
    "roleplay website builder",
    "rp website",
    "text based roleplay",
    "play by post website",
    "roleplay site builder",
  ],
  openGraph: {
    title: "Text Roleplay Website Builder - Create Your RP Site",
    description:
      "Build your own text roleplay website without coding. Professional forums, character sheets, game systems, and more.",
  },
  alternates: {
    canonical: "https://worldforger.online/text-roleplay-website",
  },
};

const webPageJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Text Roleplay Website Builder",
  description:
    "Build your own text roleplay website with WorldForger. No coding required.",
  url: "https://worldforger.online/text-roleplay-website",
};

export default function TextRoleplayWebsitePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageJsonLd) }}
      />
      <KeywordLanding
        headline="Build Your Text Roleplay Website"
        subheadline="Create a professional roleplay website for your community. No coding, no hosting hassles - just powerful tools for collaborative storytelling."
        features={[
          {
            title: "Your Own Website",
            description:
              "Get yourname.worldforger.online free, or use your own custom domain on Pro plans.",
            icon: "🌐",
          },
          {
            title: "Professional Design",
            description:
              "Modern, mobile-responsive themes that make your community look polished and inviting.",
            icon: "💎",
          },
          {
            title: "Writing-First Forums",
            description:
              "Rich text editor, formatting tools, and organization designed for long-form storytelling.",
            icon: "✍️",
          },
          {
            title: "Character Databases",
            description:
              "Searchable character directories with custom fields, relationships, and galleries.",
            icon: "📖",
          },
          {
            title: "Lore Wiki",
            description:
              "Build your world encyclopedia with interconnected pages for locations, history, and more.",
            icon: "🗺️",
          },
          {
            title: "Zero Maintenance",
            description:
              "We handle hosting, updates, and security. You focus on storytelling.",
            icon: "🛡️",
          },
        ]}
        benefits={[
          "Launch a professional website in minutes, not weeks",
          "No web development skills required",
          "All hosting and technical maintenance included",
          "Custom domain support on Pro and Enterprise",
          "SEO-friendly for discoverability",
          "Regular backups and enterprise-grade security",
        ]}
        testimonial={{
          quote:
            "We went from a scattered mess of Google Docs and Discord channels to a beautiful, organized website. Recruitment has never been easier.",
          author: "Jordan T.",
          role: "Founder, Crimson Nexus",
        }}
        relatedLinks={[
          {
            title: "Create Your Community",
            href: "/create-roleplay-community",
            description: "Step-by-step guide to launching your RP site.",
          },
          {
            title: "Jcink Alternative",
            href: "/alternatives/jcink-alternative",
            description: "Modern alternative to traditional forum software.",
          },
          {
            title: "ProBoards Alternative",
            href: "/alternatives/proboards-alternative",
            description: "Why WorldForger beats legacy forum platforms.",
          },
          {
            title: "Play-by-Post Platform",
            href: "/play-by-post-roleplay",
            description: "Perfect tools for asynchronous roleplay.",
          },
          {
            title: "Character Sheet Templates",
            href: "/blog/character-sheet-templates-roleplay",
            description: "Create effective character profiles.",
          },
          {
            title: "Literate Roleplay Community",
            href: "/literate-roleplay-community",
            description: "Build communities for serious writers.",
          },
        ]}
        faqItems={[
          {
            question: "Do I need to know how to code?",
            answer:
              "No coding required at all. Everything from setup to customization is done through our visual admin panel. Click, type, done.",
          },
          {
            question: "Can I use my own domain name?",
            answer:
              "Yes! Free tier users get a subdomain (yourname.worldforger.online). Pro and Enterprise plans include custom domain support - just point your domain to us and we handle the rest.",
          },
          {
            question: "What about hosting and maintenance?",
            answer:
              "Everything is included. We handle hosting, SSL certificates, backups, updates, and security. You never have to worry about the technical side.",
          },
          {
            question: "Can I customize the look of my site?",
            answer:
              "Yes! Choose from themes and customize colors, fonts, and branding to match your world. Pro users get even more customization options.",
          },
        ]}
      />
    </>
  );
}

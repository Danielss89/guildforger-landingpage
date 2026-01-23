import { Metadata } from "next";

export const metadata: Metadata = {
  title: "FAQ - GuildForger Frequently Asked Questions",
  description:
    "Find answers to common questions about GuildForger, roleplay communities, features, pricing, and getting started. Everything you need to know about our platform.",
  keywords: [
    "guildforger faq",
    "roleplay platform questions",
    "roleplay community help",
    "guildforger features",
    "guildforger pricing",
    "roleplay platform support",
    "how to create roleplay community",
    "online rp questions",
  ],
  openGraph: {
    title: "FAQ - GuildForger Frequently Asked Questions",
    description:
      "Find answers to common questions about GuildForger and roleplay communities.",
  },
  alternates: {
    canonical: "https://guildforger.online/faq",
  },
};

export default function FAQLayout({ children }: { children: React.ReactNode }) {
  return children;
}

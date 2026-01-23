import { Metadata } from "next";

export const metadata: Metadata = {
  title: "FAQ - GuildForger Frequently Asked Questions",
  description:
    "Find answers to common questions about GuildForger, gaming guilds, features, pricing, and getting started. Everything you need to know about our platform.",
  keywords: [
    "guildforger faq",
    "guild platform questions",
    "guild management help",
    "guildforger features",
    "guildforger pricing",
    "guild platform support",
    "how to create gaming guild",
    "guild management questions",
  ],
  openGraph: {
    title: "FAQ - GuildForger Frequently Asked Questions",
    description:
      "Find answers to common questions about GuildForger and gaming guilds.",
  },
  alternates: {
    canonical: "https://guildforger.online/faq",
  },
};

export default function FAQLayout({ children }: { children: React.ReactNode }) {
  return children;
}

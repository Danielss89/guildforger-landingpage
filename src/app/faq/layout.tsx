import { Metadata } from "next";

export const metadata: Metadata = {
  title: "FAQ - WorldForger Frequently Asked Questions",
  description:
    "Find answers to common questions about WorldForger, roleplay communities, features, pricing, and getting started. Everything you need to know about our platform.",
  keywords: [
    "worldforger faq",
    "roleplay platform questions",
    "roleplay community help",
    "worldforger features",
    "worldforger pricing",
    "roleplay platform support",
    "how to create roleplay community",
    "online rp questions",
  ],
  openGraph: {
    title: "FAQ - WorldForger Frequently Asked Questions",
    description:
      "Find answers to common questions about WorldForger and roleplay communities.",
  },
  alternates: {
    canonical: "https://worldforger.online/faq",
  },
};

export default function FAQLayout({ children }: { children: React.ReactNode }) {
  return children;
}

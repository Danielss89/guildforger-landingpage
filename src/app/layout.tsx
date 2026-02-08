import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { NotifyPopupProvider } from "@/components/notify-popup";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#7c3aed" },
    { media: "(prefers-color-scheme: dark)", color: "#a78bfa" },
  ],
};

// Organization schema for SEO
const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "GuildForger",
  url: "https://guildforger.online",
  logo: "https://guildforger.online/logo.png",
  description:
    "GuildForger is the all-in-one platform for gaming guilds. Recruitment, DKP systems, event scheduling, attendance tracking, and member progression for MMO guilds, esports teams, and gaming clans.",
  foundingDate: "2024",
  sameAs: [],
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer support",
    url: "https://guildforger.online/contact",
  },
};

// SoftwareApplication schema for SEO
const softwareApplicationJsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "GuildForger",
  applicationCategory: "SocialNetworkingApplication",
  operatingSystem: "Web",
  description:
    "Build legendary gaming guilds with GuildForger. Recruitment systems, DKP tracking, event scheduling, attendance management, forums, and member progression for MMO guilds, esports teams, and gaming clans.",
  url: "https://guildforger.online",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5",
    ratingCount: "1",
  },
};

export const metadata: Metadata = {
  metadataBase: new URL("https://guildforger.online"),
  title: {
    default: "GuildForger - All-in-One Guild Management Platform",
    template: "%s | GuildForger",
  },
  description:
    "Build legendary gaming guilds with GuildForger. Recruitment, DKP systems, event scheduling, attendance tracking, and member progression for MMO guilds, esports teams, and gaming clans. Start free today.",
  keywords: [
    "guild management",
    "gaming guild platform",
    "mmo guild",
    "wow guild management",
    "ffxiv free company",
    "esports team management",
    "gaming clan",
    "dkp system",
    "raid scheduling",
    "guild recruitment",
    "attendance tracking",
    "loot council",
    "guild forums",
    "member progression",
    "discord alternative for guilds",
    "enjin alternative",
    "guilded alternative",
  ],
  authors: [{ name: "GuildForger" }],
  creator: "GuildForger",
  publisher: "GuildForger",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://guildforger.online",
    siteName: "GuildForger",
    title: "GuildForger - All-in-One Guild Management Platform",
    description:
      "Build legendary gaming guilds with recruitment, DKP systems, event scheduling, and member progression. Everything you need to run a guild in one platform.",
    images: [
      {
        url: "/og?title=Build%20Legendary%20Gaming%20Guilds",
        width: 1200,
        height: 630,
        alt: "GuildForger - Build Legendary Gaming Guilds",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "GuildForger - All-in-One Guild Management Platform",
    description:
      "Build legendary gaming guilds with recruitment, DKP systems, event scheduling, and member progression. Everything you need to run a guild in one platform.",
    images: ["/og?title=Build%20Legendary%20Gaming%20Guilds"],
    creator: "GuildForger",
  },
  alternates: {
    canonical: "https://guildforger.online",
  },
  category: "Technology",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareApplicationJsonLd) }}
        />
      </head>
      <body
        className="antialiased min-h-screen"
      >
        <NotifyPopupProvider>
          {children}
        </NotifyPopupProvider>

        {/* Privacy-friendly analytics by Plausible */}
        <Script
          src="https://analytics.eye4web.dk/js/pa-_41FKQ07EB_l0vEqiyAcl.js"
          strategy="afterInteractive"
          async
        />
        <Script id="plausible-init" strategy="afterInteractive">
          {`
            window.plausible=window.plausible||function(){(plausible.q=plausible.q||[]).push(arguments)},plausible.init=plausible.init||function(i){plausible.o=i||{}};
            plausible.init();
          `}
        </Script>
      </body>
    </html>
  );
}

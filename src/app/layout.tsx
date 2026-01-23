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
    "GuildForger is the ultimate platform for creators, artists, and teams to build engaged fan communities with gamification, events, and monetization tools.",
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
    "Build thriving fan communities with GuildForger. Progression systems, events, virtual economy, forums, real-time chat, and powerful engagement tools for creators, artists, and teams.",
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
    default: "GuildForger - Build Engaged Fan Communities with Gamification",
    template: "%s | GuildForger",
  },
  description:
    "Create thriving fan communities for creators, artists, esports teams, and more. Progression systems, events, virtual economy, and powerful engagement tools. Start free today.",
  keywords: [
    "fan community platform",
    "fan club software",
    "creator community",
    "fan engagement platform",
    "k-pop fan club",
    "esports fan community",
    "artist fan platform",
    "sports fan community",
    "fan club management",
    "community gamification",
    "fan loyalty program",
    "creator economy",
    "twitch community",
    "youtube community",
    "discord alternative",
    "patreon alternative",
    "fan community builder",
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
    title: "GuildForger - Build Engaged Fan Communities with Gamification",
    description:
      "Create thriving fan communities for creators, artists, esports teams, and more. Progression systems, events, virtual economy, and powerful engagement tools.",
    images: [
      {
        url: "/og?title=Build%20Engaged%20Fan%20Communities",
        width: 1200,
        height: 630,
        alt: "GuildForger - Build Engaged Fan Communities",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "GuildForger - Build Engaged Fan Communities with Gamification",
    description:
      "Create thriving fan communities for creators, artists, esports teams, and more. Progression systems, events, virtual economy, and powerful engagement tools.",
    images: ["/og?title=Build%20Engaged%20Fan%20Communities"],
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

        {/* Google Analytics - loaded after page interactive to avoid render blocking */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-X36FL5226Z"
          strategy="lazyOnload"
        />
        <Script id="google-analytics" strategy="lazyOnload">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-X36FL5226Z');
          `}
        </Script>
      </body>
    </html>
  );
}

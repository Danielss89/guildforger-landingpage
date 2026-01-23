import { notFound } from "next/navigation";
import { Metadata } from "next";
import { ContentPageLayout } from "@/components/content-page";
import { alternatives } from "@/data/content-pages";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return Object.keys(alternatives).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = alternatives[slug];

  if (!page) {
    return { title: "Not Found" };
  }

  return {
    title: page.title,
    description: page.description,
    keywords: page.keywords,
    openGraph: {
      title: page.title,
      description: page.description,
      type: "website",
    },
    alternates: {
      canonical: `https://guildforger.online/alternatives/${slug}`,
    },
  };
}

export default async function AlternativePage({ params }: PageProps) {
  const { slug } = await params;
  const page = alternatives[slug];

  if (!page) {
    notFound();
  }

  // WebPage schema with comparison indication
  const webPageJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: page.title,
    description: page.description,
    url: `https://guildforger.online/alternatives/${slug}`,
    isPartOf: {
      "@type": "WebSite",
      name: "GuildForger",
      url: "https://guildforger.online",
    },
    about: {
      "@type": "SoftwareApplication",
      name: "GuildForger",
      applicationCategory: "WebApplication",
    },
  };

  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Alternatives", href: "/alternatives" },
    { label: page.title.split(" - ")[0] },
  ];

  const relatedLinks = [
    { title: "Compare All Platforms", href: "/alternatives", description: "See how GuildForger compares to other guild management platforms" },
    { title: "Build Your Guild", href: "/guides/how-to-build-gaming-guild", description: "Step-by-step guide to building a successful gaming guild" },
    { title: "Explore Features", href: "/features", description: "View DKP systems, recruitment tools, event scheduling and more" },
    { title: "Guild Use Cases", href: "/use-cases", description: "See how different types of guilds use GuildForger" },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageJsonLd) }}
      />
      <ContentPageLayout page={page} breadcrumbs={breadcrumbs} relatedLinks={relatedLinks} />
    </>
  );
}

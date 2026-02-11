import { notFound } from "next/navigation";
import { Metadata } from "next";
import { ContentPageLayout } from "@/components/content-page";
import { useCases } from "@/data/content-pages";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return Object.keys(useCases).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = useCases[slug];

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
      canonical: `https://guildforger.online/use-cases/${slug}`,
    },
  };
}

export default async function UseCasePage({ params }: PageProps) {
  const { slug } = await params;
  const page = useCases[slug];

  if (!page) {
    notFound();
  }

  // WebPage schema for use cases
  const webPageJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: page.title,
    description: page.description,
    url: `https://guildforger.online/use-cases/${slug}`,
    isPartOf: {
      "@type": "WebSite",
      name: "GuildForger",
      url: "https://guildforger.online",
    },
  };

  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Use Cases", href: "/use-cases" },
    { label: page.title.split(" - ")[0] },
  ];

  const relatedLinks = [
    { title: "Start Your Guild", href: "/register", description: "Start building your guild today" },
    { title: "Guild Building Guide", href: "/guides/how-to-build-gaming-guild", description: "Step-by-step guide for guild leaders" },
    { title: "Recruitment Strategies", href: "/guides/guild-recruitment-strategies", description: "Proven tactics to recruit members" },
    { title: "Explore GuildForger Features", href: "/features", description: "View forums, events, progression and more" },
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

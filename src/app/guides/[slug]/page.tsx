import { notFound } from "next/navigation";
import { Metadata } from "next";
import { ContentPageLayout } from "@/components/content-page";
import { guides, ContentSection } from "@/data/content-pages";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return Object.keys(guides).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = guides[slug];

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
      type: "article",
    },
    alternates: {
      canonical: `https://guildforger.online/guides/${slug}`,
    },
  };
}

// Extract steps from guide content for HowTo schema
function extractStepsFromContent(content: ContentSection[]): { name: string; text: string }[] {
  const steps: { name: string; text: string }[] = [];
  let currentHeading = "";
  let currentText = "";

  for (const section of content) {
    if (section.type === "heading" && section.title) {
      // Save previous step if we have accumulated content
      if (currentHeading && currentText) {
        steps.push({ name: currentHeading, text: currentText.trim() });
      }
      currentHeading = section.title;
      currentText = "";
    } else if (currentHeading) {
      // Accumulate text for the current step
      if (section.type === "paragraph" && section.content) {
        currentText += section.content + " ";
      } else if (section.type === "list" && section.items) {
        currentText += section.items.join(". ") + " ";
      }
    }
  }

  // Don't forget the last step
  if (currentHeading && currentText) {
    steps.push({ name: currentHeading, text: currentText.trim() });
  }

  return steps;
}

export default async function GuidePage({ params }: PageProps) {
  const { slug } = await params;
  const page = guides[slug];

  if (!page) {
    notFound();
  }

  // Extract steps for HowTo schema
  const steps = extractStepsFromContent(page.content);

  // HowTo schema for guides (better for step-by-step content)
  const howToJsonLd = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: page.title,
    description: page.description,
    image: "https://guildforger.online/og-image.png",
    step: steps.map((step, index) => ({
      "@type": "HowToStep",
      position: index + 1,
      name: step.name,
      text: step.text,
    })),
  };

  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Guides", href: "/guides" },
    { label: page.title.split(" - ")[0].substring(0, 40) + (page.title.length > 40 ? "..." : "") },
  ];

  const relatedLinks = [
    { title: "Build Your Guild", href: "/use-cases/mmo-guild", description: "Put this guide into action" },
    { title: "Read Our Blog", href: "/blog", description: "More tips and insights" },
    { title: "Platform Comparisons", href: "/alternatives", description: "See how GuildForger compares" },
    { title: "All Features", href: "/features", description: "Explore what's possible" },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToJsonLd) }}
      />
      <ContentPageLayout page={page} breadcrumbs={breadcrumbs} relatedLinks={relatedLinks} />
    </>
  );
}

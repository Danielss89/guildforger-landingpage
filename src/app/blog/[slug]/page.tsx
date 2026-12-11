import { notFound } from "next/navigation";
import { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { NotifyCtaButton } from "@/components/notify-cta-button";
import { blogPosts, getAllBlogSlugs, getAllBlogPosts } from "@/data/blog-posts";
import type { ContentSection } from "@/data/content-pages";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllBlogSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts[slug];

  if (!post) {
    return { title: "Not Found" };
  }

  return {
    // The root layout's template appends " | GuildForger"; a title that would end up
    // longer than ~70 characters is used on its own instead of being cut off.
    title:
      post.title.length + " | GuildForger".length <= 70 ? post.title : { absolute: post.title },
    description: post.description,
    keywords: post.keywords,
    authors: [{ name: post.author }],
    openGraph: {
      title: post.title,
      description: post.description,
      type: "article",
      publishedTime: post.date,
      authors: [post.author],
    },
    alternates: {
      canonical: `https://guildforger.online/blog/${slug}`,
    },
  };
}

function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function renderSection(section: ContentSection, index: number) {
  switch (section.type) {
    case "intro":
      return (
        <p key={index} className="text-xl text-muted-foreground leading-relaxed">
          {section.content}
        </p>
      );

    case "heading":
      return (
        <h2 key={index} className="text-2xl font-bold mt-12 mb-4">
          {section.title}
        </h2>
      );

    case "paragraph":
      return (
        <p key={index} className="text-muted-foreground leading-relaxed mb-4">
          {section.content}
        </p>
      );

    case "list":
      return (
        <div key={index} className="mb-6">
          {section.title && (
            <h3 className="font-semibold mb-3">{section.title}</h3>
          )}
          <ul className="space-y-2">
            {section.items?.map((item, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="text-primary mt-1.5">•</span>
                <span className="text-muted-foreground">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      );

    case "feature-grid":
      return (
        <div key={index} className="mb-8">
          {section.title && (
            <h3 className="font-semibold mb-4">{section.title}</h3>
          )}
          <div className="grid gap-4 sm:grid-cols-2">
            {section.features?.map((feature, i) => (
              <div
                key={i}
                className="rounded-lg border bg-card p-4"
              >
                <h4 className="font-semibold mb-1">{feature.title}</h4>
                <p className="text-sm text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      );

    case "comparison":
      return (
        <div key={index} className="mb-8">
          {section.title && (
            <h3 className="font-semibold mb-4">{section.title}</h3>
          )}
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr>
                  <th className="text-left p-3 bg-primary/10 font-semibold rounded-tl-lg">
                    GuildForger
                  </th>
                  <th className="text-left p-3 bg-muted font-semibold rounded-tr-lg">
                    Competitor
                  </th>
                </tr>
              </thead>
              <tbody>
                {section.comparison?.map((row, i) => (
                  <tr key={i} className="border-b">
                    <td className="p-3 bg-primary/5">
                      <span className="text-primary mr-2">✓</span>
                      {row.us}
                    </td>
                    <td className="p-3 bg-muted/50 text-muted-foreground">
                      {row.them}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      );

    case "link": {
      if (!section.href || !section.content) return null;
      const className = "font-medium text-primary hover:underline";
      return (
        <p key={index} className="mb-4">
          {section.href.startsWith("/") ? (
            <Link href={section.href} className={className}>
              {section.content}
            </Link>
          ) : (
            <a href={section.href} className={className}>
              {section.content}
            </a>
          )}
        </p>
      );
    }

    default:
      return null;
  }
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = blogPosts[slug];

  if (!post) {
    notFound();
  }

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.dateModified ?? post.date,
    author: {
      "@type": "Person",
      name: post.author,
    },
    publisher: {
      "@type": "Organization",
      name: "GuildForger",
      url: "https://guildforger.online",
      logo: {
        "@type": "ImageObject",
        url: "https://guildforger.online/logo.png",
      },
    },
    image: "https://guildforger.online/og-image.png",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `https://guildforger.online/blog/${slug}`,
    },
  };

  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Blog", href: "/blog" },
    { label: post.title.substring(0, 50) + (post.title.length > 50 ? "..." : "") },
  ];

  // Get related posts (exclude current, take 3)
  const allPosts = getAllBlogPosts();
  const relatedPosts = allPosts
    .filter((p) => p.slug !== slug)
    .slice(0, 3);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <Header />
      <main className="py-20 lg:py-32">
        <article className="mx-auto max-w-3xl px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} />
          <header className="mb-12">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl mb-4">
              {post.title}
            </h1>
            <div className="flex items-center gap-4 text-muted-foreground">
              <time dateTime={post.date}>{formatDate(post.date)}</time>
              <span>•</span>
              <span>{post.author}</span>
            </div>
          </header>

          <div className="prose prose-lg max-w-none">
            {post.content.map((section, index) => renderSection(section, index))}
          </div>

          {/* Related Posts */}
          {relatedPosts.length > 0 && (
            <div className="mt-16 border-t pt-12">
              <h2 className="text-xl font-bold mb-6">More from the Blog</h2>
              <div className="grid gap-6 sm:grid-cols-3">
                {relatedPosts.map((relatedPost) => (
                  <Link
                    key={relatedPost.slug}
                    href={`/blog/${relatedPost.slug}`}
                    className="block group"
                  >
                    <h3 className="font-medium text-primary group-hover:underline line-clamp-2">
                      {relatedPost.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                      {relatedPost.description}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          )}

          <div className="mt-16 rounded-2xl bg-gradient-to-r from-primary/10 to-primary/5 p-8 text-center">
            <p className="text-muted-foreground mb-4 max-w-xl mx-auto">
              GuildForger is a home for gaming guilds, clans and esports teams.
            </p>
            <Link href="/" className="font-semibold text-primary hover:underline">
              See how GuildForger works
            </Link>
            <div className="mt-6">
              <NotifyCtaButton source="post">Tell me when it opens</NotifyCtaButton>
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}

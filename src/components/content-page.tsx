"use client";

import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { useNotifyPopup } from "@/components/notify-popup";
import { Breadcrumbs } from "@/components/breadcrumbs";
import type { ContentPage, ContentSection } from "@/data/content-pages";
import Link from "next/link";

interface RelatedLink {
  title: string;
  href: string;
  description?: string;
}

interface BreadcrumbItem {
  label: string;
  href?: string;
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
                    WorldForger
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

    default:
      return null;
  }
}

interface ContentPageLayoutProps {
  page: ContentPage;
  breadcrumbs?: BreadcrumbItem[];
  relatedLinks?: RelatedLink[];
}

export function ContentPageLayout({ page, breadcrumbs, relatedLinks }: ContentPageLayoutProps) {
  const { openPopup } = useNotifyPopup();

  return (
    <>
      <Header />
      <main className="py-20 lg:py-32">
        <article className="mx-auto max-w-3xl px-6 lg:px-8">
          {breadcrumbs && <Breadcrumbs items={breadcrumbs} />}
          <header className="mb-12">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl mb-6">
              {page.title}
            </h1>
            <p className="text-xl text-muted-foreground">
              {page.description}
            </p>
          </header>

          <div className="prose prose-lg max-w-none">
            {page.content.map((section, index) => renderSection(section, index))}
          </div>

          {/* Related Links */}
          {relatedLinks && relatedLinks.length > 0 && (
            <div className="mt-16 border-t pt-12">
              <h2 className="text-xl font-bold mb-6">Related Resources</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {relatedLinks.map((link, index) => (
                  <Link
                    key={index}
                    href={link.href}
                    className="block rounded-lg border p-4 hover:border-primary/50 hover:shadow-sm transition-all"
                  >
                    <span className="font-medium text-primary hover:underline">
                      {link.title}
                    </span>
                    {link.description && (
                      <p className="text-sm text-muted-foreground mt-1">
                        {link.description}
                      </p>
                    )}
                  </Link>
                ))}
              </div>
            </div>
          )}

          {page.cta && (
            <div className="mt-16 rounded-2xl bg-gradient-to-r from-primary/10 to-primary/5 p-8 text-center">
              <h2 className="text-2xl font-bold mb-4">{page.cta.title}</h2>
              <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
                {page.cta.description}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={openPopup}
                  className="inline-flex items-center justify-center rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-sm hover:bg-primary/90 transition-colors"
                >
                  Start Your Community Free
                </button>
                <Link
                  href="/features"
                  className="inline-flex items-center justify-center rounded-md border px-6 py-3 text-sm font-semibold hover:bg-muted transition-colors"
                >
                  Explore Roleplay Features
                </Link>
              </div>
            </div>
          )}
        </article>
      </main>
      <Footer />
    </>
  );
}

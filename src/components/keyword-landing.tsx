"use client";

import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { useNotifyPopup } from "@/components/notify-popup";
import Link from "next/link";

interface Feature {
  title: string;
  description: string;
  icon: string;
}

interface RelatedLink {
  title: string;
  href: string;
  description: string;
}

interface KeywordLandingProps {
  headline: string;
  subheadline: string;
  features: Feature[];
  benefits: string[];
  testimonial?: {
    quote: string;
    author: string;
    role: string;
  };
  faqItems: { question: string; answer: string }[];
  relatedLinks?: RelatedLink[];
}

export function KeywordLanding({
  headline,
  subheadline,
  features,
  benefits,
  testimonial,
  faqItems,
  relatedLinks,
}: KeywordLandingProps) {
  const { openPopup } = useNotifyPopup();

  // Generate FAQ Schema for rich snippets
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Header />
      <main>
        {/* Hero Section */}
        <section className="relative py-20 lg:py-32 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent" />
          <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
                {headline}
              </h1>
              <p className="mt-6 text-xl text-muted-foreground">
                {subheadline}
              </p>
              <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={openPopup}
                  className="inline-flex items-center justify-center rounded-md bg-primary px-8 py-4 text-base font-semibold text-primary-foreground shadow-sm hover:bg-primary/90 transition-colors"
                >
                  Start Free Today
                </button>
                <Link
                  href="/features"
                  className="inline-flex items-center justify-center rounded-md border px-8 py-4 text-base font-semibold hover:bg-muted transition-colors"
                >
                  View Community Features
                </Link>
              </div>
              <p className="mt-4 text-sm text-muted-foreground">
                Free forever for small communities. No credit card required.
              </p>
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section className="py-20 lg:py-32 bg-muted/30">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Everything You Need
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Purpose-built tools for roleplay communities
              </p>
            </div>
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="rounded-2xl border bg-card p-8 shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="text-4xl mb-4">{feature.icon}</div>
                  <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-20 lg:py-32">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-8">
                  Why Choose WorldForger?
                </h2>
                <ul className="space-y-4">
                  {benefits.map((benefit, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <span className="text-primary text-xl">✓</span>
                      <span className="text-lg">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl bg-gradient-to-br from-primary/10 to-primary/5 p-8 lg:p-12">
                <div className="text-center">
                  <div className="text-6xl font-bold text-primary mb-2">50+</div>
                  <div className="text-muted-foreground mb-6">Members free forever</div>
                  <div className="text-6xl font-bold text-primary mb-2">99.9%</div>
                  <div className="text-muted-foreground mb-6">Uptime guarantee</div>
                  <div className="text-6xl font-bold text-primary mb-2">0</div>
                  <div className="text-muted-foreground">Coding required</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonial */}
        {testimonial && (
          <section className="py-20 lg:py-32 bg-muted/30">
            <div className="mx-auto max-w-4xl px-6 lg:px-8 text-center">
              <blockquote className="text-2xl font-medium italic">
                &ldquo;{testimonial.quote}&rdquo;
              </blockquote>
              <div className="mt-6">
                <div className="font-semibold">{testimonial.author}</div>
                <div className="text-muted-foreground">{testimonial.role}</div>
              </div>
            </div>
          </section>
        )}

        {/* FAQ Section */}
        <section className="py-20 lg:py-32">
          <div className="mx-auto max-w-3xl px-6 lg:px-8">
            <h2 className="text-3xl font-bold tracking-tight text-center mb-12">
              Frequently Asked Questions
            </h2>
            <div className="space-y-6">
              {faqItems.map((item, index) => (
                <div key={index} className="border-b pb-6">
                  <h3 className="text-lg font-semibold mb-2">{item.question}</h3>
                  <p className="text-muted-foreground">{item.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Related Content Section - Internal Linking */}
        {relatedLinks && relatedLinks.length > 0 && (
          <section className="py-16 lg:py-24 bg-muted/30">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
              <h2 className="text-2xl font-bold tracking-tight text-center mb-10">
                Learn More About Roleplay Communities
              </h2>
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {relatedLinks.map((link, index) => (
                  <Link
                    key={index}
                    href={link.href}
                    className="block rounded-xl border bg-card p-6 hover:shadow-md transition-shadow"
                  >
                    <h3 className="font-semibold text-lg mb-2 text-primary hover:underline">
                      {link.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {link.description}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* CTA Section */}
        <section className="py-20 lg:py-32 bg-primary text-primary-foreground">
          <div className="mx-auto max-w-4xl px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-6">
              Ready to Build Your Community?
            </h2>
            <p className="text-xl opacity-90 mb-10">
              Join hundreds of roleplay communities already using WorldForger.
              Start free and upgrade when you&apos;re ready.
            </p>
            <button
              onClick={openPopup}
              className="inline-flex items-center justify-center rounded-md bg-white text-primary px-8 py-4 text-base font-semibold shadow-sm hover:bg-white/90 transition-colors"
            >
              Create Your Community Now
            </button>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

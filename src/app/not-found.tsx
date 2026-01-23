import { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { NotifyCtaButton } from "@/components/notify-cta-button";
import { Home, ArrowRight, Sparkles, BookOpen, HelpCircle, Map } from "lucide-react";

export const metadata: Metadata = {
  title: "Page Not Found - GuildForger",
  description:
    "The page you're looking for doesn't exist. Return to GuildForger and continue building your online roleplay community.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="min-h-screen flex flex-col items-center justify-center px-6 py-32">
        <div className="text-center max-w-2xl mx-auto">
          {/* 404 Icon - Map theme for "lost adventurer" */}
          <div className="mb-8 inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/10">
            <Map className="h-10 w-10 text-primary" />
          </div>

          {/* Error Code */}
          <h1 className="text-8xl font-bold gradient-text mb-4">404</h1>

          {/* RPG-themed Message */}
          <h2 className="text-2xl font-semibold text-foreground mb-4">
            Quest Failed: Page Not Found
          </h2>
          <p className="text-muted-foreground mb-8 max-w-md mx-auto">
            Your journey has led you to uncharted territory. The page you seek
            has vanished into the mists, but fear not &mdash; new adventures await
            back at the tavern.
          </p>

          {/* Primary CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <Button size="lg" asChild>
              <Link href="/">
                <Home className="mr-2 h-5 w-5" />
                Return to Base Camp
              </Link>
            </Button>
            <NotifyCtaButton size="lg" variant="outline">
              Start Your Adventure
              <ArrowRight className="ml-2 h-5 w-5" />
            </NotifyCtaButton>
          </div>

          {/* Helpful Links */}
          <div className="border-t pt-8">
            <p className="text-sm text-muted-foreground mb-6">
              Or explore these paths:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-lg mx-auto">
              <Link
                href="/features"
                className="flex items-center justify-center gap-2 p-4 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
              >
                <Sparkles className="h-5 w-5 text-primary" />
                <span className="font-medium">Features</span>
              </Link>
              <Link
                href="/blog"
                className="flex items-center justify-center gap-2 p-4 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
              >
                <BookOpen className="h-5 w-5 text-primary" />
                <span className="font-medium">Blog</span>
              </Link>
              <Link
                href="/faq"
                className="flex items-center justify-center gap-2 p-4 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
              >
                <HelpCircle className="h-5 w-5 text-primary" />
                <span className="font-medium">FAQ</span>
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

"use client";

import { Button } from "@/components/ui/button";
import { useNotifyPopup } from "@/components/notify-popup";
import { ArrowRight, Heart } from "lucide-react";

export function CTA() {
  const { openPopup } = useNotifyPopup();

  return (
    <section className="py-20 lg:py-32 bg-primary">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <Heart className="h-12 w-12 text-primary-foreground/80 mx-auto mb-6" />
          <h2 className="text-3xl font-bold tracking-tight text-primary-foreground sm:text-4xl">
            Ready to Build Your Fan Community?
          </h2>
          <p className="mt-6 text-lg text-primary-foreground/80">
            Join creators, artists, and teams who have built thriving fan communities
            with GuildForger. Start free today and see what&apos;s possible.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              size="xl"
              className="bg-white text-primary hover:bg-white/90"
              onClick={openPopup}
            >
              Start Building Free
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button
              size="xl"
              variant="outline"
              className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10"
              asChild
            >
              <a href="/contact">Talk to Sales</a>
            </Button>
          </div>
          <p className="mt-6 text-sm text-primary-foreground/90">
            No credit card required. Free plan available forever.
          </p>
        </div>
      </div>
    </section>
  );
}

"use client";

import { Button } from "@/components/ui/button";
import { useNotifyPopup } from "@/components/notify-popup";
import { ArrowRight, Shield, Sword } from "lucide-react";

export function CTA() {
  const { openPopup } = useNotifyPopup();

  return (
    <section className="py-20 lg:py-32 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-background to-secondary/10" />

      {/* Decorative elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/4 w-[400px] h-[400px] bg-primary/10 rounded-full blur-[150px]" />
        <div className="absolute bottom-0 right-1/4 w-[300px] h-[300px] bg-secondary/10 rounded-full blur-[100px]" />
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-8 relative">
        {/* Main CTA card */}
        <div className="mx-auto max-w-3xl text-center bg-card/80 backdrop-blur-sm border border-border rounded-2xl p-8 lg:p-12">
          {/* Icon group */}
          <div className="flex items-center justify-center gap-2 mb-6">
            <Sword className="h-8 w-8 text-primary" />
            <Shield className="h-10 w-10 text-secondary" />
            <Sword className="h-8 w-8 text-primary" style={{ transform: 'scaleX(-1)' }} />
          </div>

          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Ready to <span className="gradient-text">Forge Your Guild?</span>
          </h2>

          <p className="mt-6 text-lg text-muted-foreground">
            Join guild leaders who have built legendary communities with GuildForger.
            No more spreadsheets, no more bot chaos. Just powerful tools that work.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              size="xl"
              className="btn-glow"
              onClick={openPopup}
            >
              Start Your Guild Free
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button
              size="xl"
              variant="outline"
              className="border-border hover:border-primary/50 hover:bg-primary/5"
              asChild
            >
              <a href="/contact">Talk to Sales</a>
            </Button>
          </div>

          <p className="mt-6 text-sm text-muted-foreground">
            No credit card required &bull; Free plan available forever &bull; Setup in minutes
          </p>

          {/* Decorative divider */}
          <div className="epic-divider mt-8 mx-auto max-w-xs" />
        </div>
      </div>
    </section>
  );
}

"use client";

import { Button } from "@/components/ui/button";
import { useNotifyPopup } from "@/components/notify-popup";
import { ArrowRight, Play, Shield, Users, Calendar, Trophy, Sword } from "lucide-react";

export function Hero() {
  const { openPopup } = useNotifyPopup();

  return (
    <section className="relative overflow-hidden hero-gradient pt-32 pb-20 lg:pt-40 lg:pb-32">
      {/* Animated background elements */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        {/* Primary glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/20 rounded-full blur-[120px]" />
        {/* Secondary accents */}
        <div className="absolute bottom-0 left-1/4 w-[400px] h-[300px] bg-secondary/10 rounded-full blur-[100px]" />
        <div className="absolute top-1/2 right-0 w-[300px] h-[300px] bg-accent/10 rounded-full blur-[80px]" />
        {/* Grid overlay for gaming feel */}
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `linear-gradient(rgb(var(--primary)) 1px, transparent 1px),
                             linear-gradient(90deg, rgb(var(--primary)) 1px, transparent 1px)`,
            backgroundSize: '50px 50px'
          }}
        />
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          {/* Badge */}
          <div className="mb-8 inline-flex items-center gap-2 rounded-full bg-primary/10 border border-primary/30 px-4 py-2 text-sm font-medium text-primary badge-glow">
            <Shield className="h-4 w-4" />
            <span>The Command Center for Gaming Guilds</span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
            Forge Your{" "}
            <span className="gradient-text">Legendary Guild</span>
          </h1>

          {/* Subheadline */}
          <p className="mt-6 text-lg text-muted-foreground sm:text-xl max-w-2xl mx-auto">
            GuildForger is the ultimate platform for guild leaders who demand more than Discord.
            Raid scheduling, member progression, virtual economy, and powerful management tools
            &mdash; built for serious gaming communities.
          </p>

          {/* CTA Buttons */}
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="xl" onClick={openPopup} className="btn-glow">
              Start Your Guild Free
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button size="xl" variant="outline" asChild className="border-muted-foreground/30 hover:border-primary/50 hover:bg-primary/5">
              <a href="#how-it-works">
                <Play className="mr-2 h-5 w-5" />
                See How It Works
              </a>
            </Button>
          </div>

          {/* Social proof */}
          <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-8 text-sm text-muted-foreground">
            <div className="flex items-center gap-2 stats-card px-4 py-2 rounded-lg">
              <Users className="h-5 w-5 text-primary" />
              <span><strong className="text-foreground">50,000+</strong> active members</span>
            </div>
            <div className="flex items-center gap-2 stats-card px-4 py-2 rounded-lg">
              <Trophy className="h-5 w-5 text-secondary" />
              <span><strong className="text-foreground">500+</strong> guilds</span>
            </div>
            <div className="flex items-center gap-2 stats-card px-4 py-2 rounded-lg">
              <Calendar className="h-5 w-5 text-accent" />
              <span><strong className="text-foreground">10,000+</strong> events hosted</span>
            </div>
          </div>
        </div>

        {/* Hero Image/Preview */}
        <div className="mt-16 sm:mt-20">
          <div className="relative mx-auto max-w-5xl">
            {/* Glow effect behind card */}
            <div className="absolute -inset-4 bg-gradient-to-r from-primary/30 via-secondary/20 to-accent/30 rounded-2xl blur-2xl opacity-40 animate-pulse-glow" />

            {/* Main preview card */}
            <div className="relative rounded-xl bg-card border border-border/50 shadow-2xl overflow-hidden">
              {/* Browser chrome */}
              <div className="bg-muted/30 px-4 py-3 border-b border-border/50 flex items-center gap-3">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" />
                </div>
                <div className="flex-1 flex justify-center">
                  <div className="bg-background/50 border border-border/50 rounded-md px-4 py-1 text-xs text-muted-foreground">
                    yourguild.guildforger.online
                  </div>
                </div>
              </div>

              {/* Preview content */}
              <div className="aspect-[16/9] bg-gradient-to-br from-background via-card to-muted/30 flex items-center justify-center relative overflow-hidden">
                {/* Decorative grid */}
                <div
                  className="absolute inset-0 opacity-[0.03]"
                  style={{
                    backgroundImage: `radial-gradient(rgb(var(--primary)) 1px, transparent 1px)`,
                    backgroundSize: '20px 20px'
                  }}
                />

                {/* Content preview mockup */}
                <div className="text-center p-8 relative z-10">
                  <div className="flex items-center justify-center gap-4 mb-6">
                    <Sword className="h-12 w-12 text-primary animate-float" style={{ animationDelay: '0s' }} />
                    <Shield className="h-16 w-16 text-secondary animate-float" style={{ animationDelay: '0.5s' }} />
                    <Sword className="h-12 w-12 text-primary animate-float" style={{ animationDelay: '1s', transform: 'scaleX(-1)' }} />
                  </div>
                  <p className="text-xl font-semibold text-foreground">
                    Your Guild Command Center
                  </p>
                  <p className="text-sm text-muted-foreground mt-2 max-w-md mx-auto">
                    Manage raids, track progression, coordinate events, and build your legendary community
                  </p>

                  {/* Feature pills */}
                  <div className="flex flex-wrap justify-center gap-2 mt-6">
                    {['Raid Scheduler', 'Member Ranks', 'DKP System', 'Event Calendar'].map((feature) => (
                      <span
                        key={feature}
                        className="px-3 py-1 text-xs font-medium bg-primary/10 border border-primary/30 rounded-full text-primary"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

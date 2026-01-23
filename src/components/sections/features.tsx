import {
  MessageSquare,
  Users,
  Trophy,
  Coins,
  Palette,
  Shield,
  Zap,
  Globe,
  Calendar,
  TrendingUp,
  Swords,
  Bell,
} from "lucide-react";

const features = [
  {
    name: "Member Progression",
    description:
      "Reward your most dedicated members with levels, badges, and ranks. Track raid attendance, event participation, and contribution to identify your core players.",
    icon: TrendingUp,
    color: "primary",
  },
  {
    name: "Raid Scheduler",
    description:
      "Coordinate raids, practices, and events with powerful scheduling tools. Sign-up tracking, role requirements, timezone support, and automatic reminders.",
    icon: Calendar,
    color: "secondary",
  },
  {
    name: "Guild Bank",
    description:
      "Create custom currencies like DKP or guild coins. Members earn through participation and spend in your shop on roles, priority spots, or special perks.",
    icon: Coins,
    color: "accent",
  },
  {
    name: "Real-Time Comms",
    description:
      "Connect your guild with instant messaging through multiple channels, direct messages, and smart notifications to keep everyone coordinated.",
    icon: Zap,
    color: "primary",
  },
  {
    name: "Strategy Forums",
    description:
      "Organized spaces for guides, theorycrafting, recruitment, and guild projects. Unlike Discord, content stays organized and searchable forever.",
    icon: MessageSquare,
    color: "secondary",
  },
  {
    name: "Team Divisions",
    description:
      "Organize members by game, role, or region with sub-groups. Perfect for multi-game guilds, raid teams, or regional chapters.",
    icon: Globe,
    color: "accent",
  },
  {
    name: "Achievement System",
    description:
      "Celebrate milestones with custom achievements. Server first, founding member, raid leader - recognize what matters to your guild.",
    icon: Trophy,
    color: "secondary",
  },
  {
    name: "Roster Management",
    description:
      "Rich member profiles with custom fields for characters, raid history, roles, and availability. Track your full roster at a glance.",
    icon: Users,
    color: "primary",
  },
  {
    name: "Custom Branding",
    description:
      "Make your guild visually unique with customizable themes, colors, and your own domain. Your brand, your space, your rules.",
    icon: Palette,
    color: "accent",
  },
  {
    name: "Permission Tiers",
    description:
      "Control access with granular permissions. Create officer tiers, trial roles, and exclusive areas for your leadership team.",
    icon: Shield,
    color: "primary",
  },
  {
    name: "Guild Projects",
    description:
      "Coordinate collaborative objectives with progress tracking and task assignment. Perfect for server races, charity drives, and group goals.",
    icon: Swords,
    color: "secondary",
  },
  {
    name: "Alert System",
    description:
      "Keep members engaged with intelligent notifications for events, achievements, and guild activity. Never miss an important raid.",
    icon: Bell,
    color: "accent",
  },
];

const colorClasses = {
  primary: {
    bg: "bg-primary/10",
    border: "border-primary/30",
    text: "text-primary",
    glow: "group-hover:shadow-[0_0_30px_rgb(var(--primary)/0.2)]",
  },
  secondary: {
    bg: "bg-secondary/10",
    border: "border-secondary/30",
    text: "text-secondary",
    glow: "group-hover:shadow-[0_0_30px_rgb(var(--secondary)/0.2)]",
  },
  accent: {
    bg: "bg-accent/10",
    border: "border-accent/30",
    text: "text-accent",
    glow: "group-hover:shadow-[0_0_30px_rgb(var(--accent)/0.2)]",
  },
};

export function Features() {
  return (
    <section id="features" className="py-20 lg:py-32 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[150px]" />
        <div className="absolute bottom-1/4 left-0 w-[400px] h-[400px] bg-secondary/5 rounded-full blur-[120px]" />
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section header */}
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 border border-primary/30 px-3 py-1 text-sm font-medium text-primary mb-4">
            <Shield className="h-3.5 w-3.5" />
            Guild Arsenal
          </div>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Everything Your Guild <span className="gradient-text">Needs to Dominate</span>
          </h2>
          <p className="mt-6 text-lg text-muted-foreground">
            GuildForger combines all the tools serious guilds need. Stop juggling
            Discord bots and spreadsheets &mdash; manage everything in one powerful platform.
          </p>
        </div>

        {/* Divider */}
        <div className="epic-divider my-16 mx-auto max-w-md" />

        {/* Features grid */}
        <div className="mx-auto max-w-6xl">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => {
              const colors = colorClasses[feature.color as keyof typeof colorClasses];
              return (
                <div
                  key={feature.name}
                  className={`group relative bg-card/50 backdrop-blur-sm rounded-lg border border-border/50 p-6 transition-all duration-300 hover:border-${feature.color}/50 hover:bg-card ${colors.glow}`}
                >
                  {/* Icon */}
                  <div className={`inline-flex h-12 w-12 items-center justify-center rounded-lg ${colors.bg} ${colors.border} border mb-4`}>
                    <feature.icon className={`h-6 w-6 ${colors.text}`} />
                  </div>

                  {/* Content */}
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    {feature.name}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {feature.description}
                  </p>

                  {/* Hover indicator */}
                  <div className={`absolute bottom-0 left-0 right-0 h-0.5 ${colors.bg} opacity-0 group-hover:opacity-100 transition-opacity rounded-b-lg`} />
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <p className="text-muted-foreground mb-4">
            And much more: API integrations, mobile app, analytics dashboard, export tools...
          </p>
          <a
            href="/features"
            className="inline-flex items-center gap-2 text-primary hover:text-primary/80 font-medium transition-colors"
          >
            Explore All Features
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}

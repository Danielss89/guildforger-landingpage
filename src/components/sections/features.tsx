import {
  MessageSquare,
  Users,
  Trophy,
  ShoppingBag,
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
      "Reward your most dedicated members with levels, badges, and ranks. Track raid attendance, event participation, and contribution to identify and celebrate your core players automatically.",
    icon: TrendingUp,
  },
  {
    name: "Event Management",
    description:
      "Coordinate raids, practices, tournaments, and meetups with built-in event tools. Sign-up tracking, countdowns, timezone support, and automatic reminders keep members engaged.",
    icon: Calendar,
  },
  {
    name: "Virtual Economy",
    description:
      "Create custom currencies for your guild. Members earn through participation and spend in your shop on exclusive roles, early raid spots, or special perks.",
    icon: ShoppingBag,
  },
  {
    name: "Real-Time Chat",
    description:
      "Connect your guild with instant messaging through multiple chat rooms, direct messages, and smart notifications that keep everyone engaged and coordinated.",
    icon: Zap,
  },
  {
    name: "Discussion Forums",
    description:
      "Organized spaces for strategy guides, theorycrafting, recruitment, and guild projects. Unlike Discord, content stays organized and searchable forever.",
    icon: MessageSquare,
  },
  {
    name: "Team Divisions",
    description:
      "Organize members by game, role, or region with sub-groups. Perfect for multi-game guilds, different raid teams, or regional chapters.",
    icon: Globe,
  },
  {
    name: "Achievements & Badges",
    description:
      "Celebrate milestones with custom achievements. Server first, founding member, raid leader - recognize what matters to your guild.",
    icon: Trophy,
  },
  {
    name: "Member Profiles",
    description:
      "Rich member profiles with custom fields for characters, raid history, roles, and availability. Let members showcase their dedication and skills.",
    icon: Users,
  },
  {
    name: "Custom Branding",
    description:
      "Make your guild visually unique with fully customizable themes, colors, and your own domain. Your brand, your space, your rules.",
    icon: Palette,
  },
  {
    name: "Advanced Permissions",
    description:
      "Control access with granular permissions. Create officer tiers, trial roles, and exclusive areas for your leadership team.",
    icon: Shield,
  },
  {
    name: "Guild Projects",
    description:
      "Coordinate collaborative guild projects with progress tracking, goal setting, and task assignment. Perfect for server races, charity drives, and group objectives.",
    icon: Swords,
  },
  {
    name: "Smart Notifications",
    description:
      "Keep members engaged with intelligent notifications for new content, events, achievements, and guild activity. Never miss an important raid or event.",
    icon: Bell,
  },
];

export function Features() {
  return (
    <section id="features" className="py-20 lg:py-32 bg-muted/30">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section header */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-base font-semibold text-primary">Everything You Need</h2>
          <p className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            Powerful Features for Thriving Gaming Guilds
          </p>
          <p className="mt-6 text-lg text-muted-foreground">
            GuildForger combines all the tools you need to build and grow thriving
            gaming communities. No coding required.
          </p>
        </div>

        {/* Features grid */}
        <div className="mx-auto mt-16 max-w-6xl">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <div
                key={feature.name}
                className="relative bg-card rounded-2xl border p-8 card-hover"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <feature.icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-semibold">{feature.name}</h3>
                </div>
                <p className="mt-4 text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

import { Metadata } from "next";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { NotifyCtaButton } from "@/components/notify-cta-button";
import { ArrowRight, Shield, Zap, Users, Swords } from "lucide-react";

export const metadata: Metadata = {
  title: "About GuildForger - Our Mission and Story",
  description:
    "Learn about GuildForger's mission to empower gaming guild leaders. Discover our story, values, and commitment to building the best guild management platform.",
  alternates: {
    canonical: "https://guildforger.online/about",
  },
  openGraph: {
    title: "About GuildForger - Empowering Gaming Guilds",
    description:
      "Learn about our mission to build the best platform for gaming guild communities.",
  },
};

const values = [
  {
    name: "Guild Leaders First",
    description:
      "Everything we build starts with the needs of guild leaders and officers. We listen, learn, and iterate based on real feedback from real users.",
    icon: Users,
  },
  {
    name: "Security & Privacy",
    description:
      "Your guild data is precious. We use enterprise-grade security, complete tenant isolation, and never sell your data. Your guild is yours.",
    icon: Shield,
  },
  {
    name: "Continuous Innovation",
    description:
      "The gaming community space is always evolving. We're committed to staying ahead with new features, game integrations, and improvements.",
    icon: Zap,
  },
  {
    name: "Built by Gamers",
    description:
      "We're guild leaders ourselves. We understand the challenges of running a guild and build GuildForger with the same dedication we bring to our own communities.",
    icon: Swords,
  },
];

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="pt-32 pb-20">
        {/* Hero */}
        <section className="mx-auto max-w-7xl px-6 lg:px-8 mb-20">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
              About <span className="gradient-text">GuildForger</span>
            </h1>
            <p className="mt-6 text-lg text-muted-foreground">
              We&apos;re on a mission to make it easy for anyone to create and run
              thriving gaming guilds.
            </p>
          </div>
        </section>

        {/* Our Story */}
        <section className="mx-auto max-w-7xl px-6 lg:px-8 mb-20">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-3xl font-bold tracking-tight mb-6">Our Story</h2>
            <div className="prose text-muted-foreground space-y-4">
              <p>
                GuildForger was born from frustration. As longtime guild leaders and
                officers, we spent years cobbling together Discord servers, Google
                Sheets, third-party bots, and various plugins to manage our guilds.
                It was messy, time-consuming, and often broke at the worst moments.
              </p>
              <p>
                We knew there had to be a better way. So we started building it.
              </p>
              <p>
                GuildForger is the platform we wished existed when we started leading
                guilds. It combines everything you need in one place: event scheduling,
                member progression, roster management, forums that stay organized,
                real-time chat, and a virtual economy for DKP or custom currencies.
              </p>
              <p>
                But we&apos;re not just building software. We&apos;re building a home for
                gaming communities. Every feature we create is designed to help guilds
                thrive, members stay engaged, and leaders focus on what matters most
                &mdash; building legendary communities.
              </p>
            </div>
          </div>
        </section>

        {/* Our Values */}
        <section className="py-16 bg-muted/30">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tight">Our Values</h2>
              <p className="mt-4 text-muted-foreground">
                These principles guide everything we do at GuildForger.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {values.map((value) => (
                <div
                  key={value.name}
                  className="bg-card rounded-2xl border p-6 text-center"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary mx-auto mb-4">
                    <value.icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{value.name}</h3>
                  <p className="text-muted-foreground text-sm">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* What We're Building */}
        <section className="mx-auto max-w-7xl px-6 lg:px-8 py-20">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-3xl font-bold tracking-tight mb-6">
              What We&apos;re Building
            </h2>
            <div className="prose text-muted-foreground space-y-4">
              <p>
                GuildForger is a comprehensive platform for gaming guilds and
                communities. Our goal is to give guild leaders all the tools they
                need without the complexity of managing multiple services, bots,
                or writing code.
              </p>
              <p>
                Whether you&apos;re running an MMO raid guild, an esports team, a
                multi-game organization, or a casual gaming community, GuildForger
                provides the foundation. You bring the leadership and community
                &mdash; we handle the technology.
              </p>
              <p>
                We&apos;re constantly adding new features based on feedback from our
                community of guild leaders. If there&apos;s something you need that we
                don&apos;t have yet, we want to hear about it.
              </p>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-background to-secondary/10" />
          <div className="mx-auto max-w-7xl px-6 lg:px-8 relative">
            <div className="mx-auto max-w-2xl text-center bg-card/80 backdrop-blur-sm border border-border rounded-2xl p-8">
              <h2 className="text-3xl font-bold tracking-tight">
                Join Our Community of Guild Leaders
              </h2>
              <p className="mt-6 text-lg text-muted-foreground">
                Start building your guild today and join hundreds of leaders
                who have chosen GuildForger.
              </p>
              <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
                <NotifyCtaButton size="xl" className="btn-glow">
                  Start Your Guild Free
                  <ArrowRight className="ml-2 h-5 w-5" />
                </NotifyCtaButton>
                <Button
                  size="xl"
                  variant="outline"
                  className="border-border hover:border-primary/50"
                  asChild
                >
                  <a href="/contact">Contact Us</a>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

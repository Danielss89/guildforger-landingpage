import { Metadata } from "next";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { NotifyCtaButton } from "@/components/notify-cta-button";
import { ArrowRight, Heart, Shield, Zap, Users } from "lucide-react";

export const metadata: Metadata = {
  title: "About WorldForger - Our Mission and Story",
  description:
    "Learn about WorldForger's mission to empower roleplay community creators. Discover our story, values, and commitment to building the best platform for collaborative storytelling.",
  alternates: {
    canonical: "https://worldforger.online/about",
  },
  openGraph: {
    title: "About WorldForger - Empowering Roleplay Communities",
    description:
      "Learn about our mission to build the best platform for online roleplay communities.",
  },
};

const values = [
  {
    name: "Community First",
    description:
      "Everything we build starts with the needs of community creators and roleplayers. We listen, learn, and iterate based on real feedback from real users.",
    icon: Users,
  },
  {
    name: "Security & Privacy",
    description:
      "Your community data is precious. We use enterprise-grade security, complete tenant isolation, and never sell your data. Your community is yours.",
    icon: Shield,
  },
  {
    name: "Continuous Innovation",
    description:
      "The roleplay community space is always evolving. We're committed to staying ahead with new features, improvements, and integrations.",
    icon: Zap,
  },
  {
    name: "Built with Love",
    description:
      "We're roleplayers ourselves. We understand the joy of collaborative storytelling and build WorldForger with the same passion we bring to our own games.",
    icon: Heart,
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
              About <span className="gradient-text">WorldForger</span>
            </h1>
            <p className="mt-6 text-lg text-muted-foreground">
              We&apos;re on a mission to make it easy for anyone to create and run
              thriving online roleplay communities.
            </p>
          </div>
        </section>

        {/* Our Story */}
        <section className="mx-auto max-w-7xl px-6 lg:px-8 mb-20">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-3xl font-bold tracking-tight mb-6">Our Story</h2>
            <div className="prose text-muted-foreground space-y-4">
              <p>
                WorldForger was born from frustration. As longtime roleplayers and
                community administrators, we spent years cobbling together forums,
                custom spreadsheets, Discord bots, and various plugins to create the
                experience we wanted for our communities. It was messy, time-consuming,
                and often broke.
              </p>
              <p>
                We knew there had to be a better way. So we started building it.
              </p>
              <p>
                WorldForger is the platform we wished existed when we started our
                first roleplay community. It combines everything you need in one
                place: rich forums for storytelling, real-time chat for quick
                interactions, character sheets that actually work, game systems like
                quests and achievements, and a virtual economy that brings your world
                to life.
              </p>
              <p>
                But we&apos;re not just building software. We&apos;re building a home for
                collaborative storytelling. Every feature we create is designed to
                help communities thrive, players connect, and stories unfold in ways
                that surprise and delight.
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
                These principles guide everything we do at WorldForger.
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
                WorldForger is a comprehensive platform for online roleplay
                communities. Our goal is to give community creators all the tools they
                need without the complexity of managing multiple services or writing
                code.
              </p>
              <p>
                Whether you&apos;re running a fantasy kingdom, a sci-fi starship, a
                magical school, or any other setting you can imagine, WorldForger
                provides the foundation. You bring the creativity and the community
                &mdash; we handle the technology.
              </p>
              <p>
                We&apos;re constantly adding new features based on feedback from our
                community of creators. If there&apos;s something you need that we
                don&apos;t have yet, we want to hear about it.
              </p>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 bg-primary">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-bold tracking-tight text-primary-foreground">
                Join Our Community of Creators
              </h2>
              <p className="mt-6 text-lg text-primary-foreground/80">
                Start building your world today and join thousands of community
                creators who have chosen WorldForger.
              </p>
              <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
                <NotifyCtaButton
                  size="xl"
                  className="bg-white text-primary hover:bg-white/90"
                >
                  Join WorldForger Free
                  <ArrowRight className="ml-2 h-5 w-5" />
                </NotifyCtaButton>
                <Button
                  size="xl"
                  variant="outline"
                  className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10"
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

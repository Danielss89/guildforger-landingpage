import type { Metadata } from "next";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { RegisterForm } from "@/components/register-form";
import { Sparkles, Shield, Zap, Users } from "lucide-react";

export const metadata: Metadata = {
  title: "Create Your Roleplay Community",
  description:
    "Sign up for GuildForger and start building your online roleplay community today. Create forums, character sheets, quests, and more - all for free.",
  openGraph: {
    title: "Create Your Roleplay Community | GuildForger",
    description:
      "Sign up for GuildForger and start building your online roleplay community today. Create forums, character sheets, quests, and more - all for free.",
  },
};

const benefits = [
  {
    icon: Zap,
    title: "Launch in Minutes",
    description: "Your community will be live and ready for members within minutes of signing up.",
  },
  {
    icon: Users,
    title: "Unlimited Members",
    description: "Invite as many players as you want to join your roleplay world at no extra cost.",
  },
  {
    icon: Shield,
    title: "Free Forever Plan",
    description: "Start with our generous free tier and upgrade only when you need more features.",
  },
];

export default function RegisterPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen pt-24 pb-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
            {/* Left column - Form */}
            <div className="order-2 lg:order-1">
              <div className="bg-card border rounded-2xl p-8 shadow-lg">
                <div className="text-center mb-8">
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-primary/10 mb-4">
                    <Sparkles className="h-7 w-7 text-primary" />
                  </div>
                  <h1 className="text-2xl font-bold">Create Your World</h1>
                  <p className="text-muted-foreground mt-2">
                    Fill in the details below to get started with your roleplay community
                  </p>
                </div>

                <RegisterForm />

                <p className="text-xs text-muted-foreground text-center mt-6">
                  By creating an account, you agree to our{" "}
                  <a href="/terms" className="text-primary underline underline-offset-2">
                    Terms of Service
                  </a>{" "}
                  and{" "}
                  <a href="/privacy" className="text-primary underline underline-offset-2">
                    Privacy Policy
                  </a>
                </p>
              </div>
            </div>

            {/* Right column - Benefits */}
            <div className="order-1 lg:order-2 lg:sticky lg:top-32">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
                Start Building Your{" "}
                <span className="gradient-text">Roleplay Community</span>
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                Join thousands of community creators who have brought their roleplay visions to life
                with GuildForger&apos;s powerful yet easy-to-use platform for building immersive
                online worlds.
              </p>

              <div className="space-y-6">
                {benefits.map((benefit) => (
                  <div key={benefit.title} className="flex gap-4">
                    <div className="flex-shrink-0">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                        <benefit.icon className="h-6 w-6 text-primary" />
                      </div>
                    </div>
                    <div>
                      <h3 className="font-semibold">{benefit.title}</h3>
                      <p className="text-muted-foreground text-sm mt-1">
                        {benefit.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-10 p-6 bg-muted/50 rounded-xl">
                <p className="text-sm text-muted-foreground">
                  <strong className="text-foreground">No credit card required.</strong>{" "}
                  Start with our free plan and explore all the features GuildForger has to offer
                  before deciding if you want to upgrade.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

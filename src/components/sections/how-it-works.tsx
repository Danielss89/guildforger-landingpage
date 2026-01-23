import { Rocket, Settings, Users, Sparkles } from "lucide-react";

const steps = [
  {
    step: "01",
    name: "Create Your Guild",
    description:
      "Sign up and name your guild, then choose your theme, set up your branding, and customize the entire look and feel to match your gaming community's identity.",
    icon: Rocket,
  },
  {
    step: "02",
    name: "Configure Features",
    description:
      "Set up your forums, events, DKP systems, ranks, and recruitment workflows. Enable exactly the features you need and configure permissions for different member ranks.",
    icon: Settings,
  },
  {
    step: "03",
    name: "Invite Your Members",
    description:
      "Share your guild link with members who can apply, create their profiles, and start engaging immediately. Import existing rosters from Discord or spreadsheets.",
    icon: Users,
  },
  {
    step: "04",
    name: "Watch Your Guild Thrive",
    description:
      "Your guild will take on a life of its own as members earn achievements, attend events, climb the ranks, and bond with each other. Track activity and engagement with built-in analytics.",
    icon: Sparkles,
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section header */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-base font-semibold text-primary">Get Started</h2>
          <p className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            Launch Your Guild in Minutes
          </p>
          <p className="mt-6 text-lg text-muted-foreground">
            No technical expertise needed. Our intuitive setup wizard guides you through
            every step of creating your gaming guild.
          </p>
        </div>

        {/* Steps */}
        <div className="mx-auto mt-16 max-w-5xl">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
            {steps.map((step, index) => (
              <div key={step.name} className="relative flex gap-6">
                {/* Step number */}
                <div className="flex flex-col items-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-primary-foreground font-bold text-lg shadow-lg">
                    {step.step}
                  </div>
                  {index < steps.length - 1 && (
                    <div className="flex-1 w-px bg-border mt-4 hidden lg:block" />
                  )}
                </div>

                {/* Content */}
                <div className="flex-1 pb-8">
                  <div className="flex items-center gap-3 mb-3">
                    <step.icon className="h-6 w-6 text-primary" />
                    <h3 className="text-xl font-semibold">{step.name}</h3>
                  </div>
                  <p className="text-muted-foreground">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

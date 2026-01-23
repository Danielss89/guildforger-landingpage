"use client";

import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNotifyPopup } from "@/components/notify-popup";
import { cn } from "@/lib/utils";

const tiers = [
  {
    name: "Starter",
    id: "starter",
    price: { monthly: "Free", annually: "Free" },
    description: "Perfect for small communities just getting started.",
    features: [
      "Up to 50 members",
      "Basic forums & chat",
      "5 custom fields",
      "Standard themes",
      "Community support",
    ],
    cta: "Start Free",
    featured: false,
  },
  {
    name: "Pro",
    id: "pro",
    price: { monthly: "$29", annually: "$24" },
    description: "For growing communities that need more power.",
    features: [
      "Up to 500 members",
      "Advanced forums & chat",
      "Unlimited custom fields",
      "Custom themes & CSS",
      "Quest & achievement system",
      "Virtual economy",
      "Priority support",
      "Custom domain",
    ],
    cta: "Start Pro Trial",
    featured: true,
  },
  {
    name: "Enterprise",
    id: "enterprise",
    price: { monthly: "$99", annually: "$79" },
    description: "For large communities with advanced needs.",
    features: [
      "Unlimited members",
      "Everything in Pro",
      "Multiple admin roles",
      "API access",
      "Advanced analytics",
      "Dedicated support",
      "White-label option",
      "SLA guarantee",
    ],
    cta: "Contact Sales",
    featured: false,
  },
];

export function Pricing() {
  const { openPopup } = useNotifyPopup();

  return (
    <section id="pricing" className="py-20 lg:py-32 bg-muted/30">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section header */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-base font-semibold text-primary">Pricing</h2>
          <p className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            Plans for Every Community
          </p>
          <p className="mt-6 text-lg text-muted-foreground">
            Start free and scale as your community grows. No hidden fees, cancel anytime.
          </p>
        </div>

        {/* Pricing cards */}
        <div className="mx-auto mt-16 grid max-w-5xl grid-cols-1 gap-8 lg:grid-cols-3">
          {tiers.map((tier) => (
            <div
              key={tier.id}
              className={cn(
                "relative rounded-3xl border bg-card p-8",
                tier.featured
                  ? "border-primary shadow-xl scale-105 lg:scale-110"
                  : "border-border"
              )}
            >
              {tier.featured && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="inline-flex items-center rounded-full bg-primary px-4 py-1 text-sm font-semibold text-primary-foreground">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="text-center">
                <h3 className="text-lg font-semibold">{tier.name}</h3>
                <div className="mt-4 flex items-baseline justify-center gap-x-2">
                  <span className="text-4xl font-bold tracking-tight">
                    {tier.price.monthly}
                  </span>
                  {tier.price.monthly !== "Free" && (
                    <span className="text-sm text-muted-foreground">/month</span>
                  )}
                </div>
                <p className="mt-2 text-sm text-muted-foreground">{tier.description}</p>
              </div>

              <ul className="mt-8 space-y-3">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>

              <Button
                className="mt-8 w-full"
                variant={tier.featured ? "default" : "outline"}
                size="lg"
                onClick={openPopup}
              >
                {tier.cta}
              </Button>
            </div>
          ))}
        </div>

        {/* Additional info */}
        <div className="mx-auto mt-12 max-w-2xl text-center">
          <p className="text-sm text-muted-foreground">
            All plans include SSL certificates, automatic backups, and 99.9% uptime guarantee.
            Need something custom?{" "}
            <a href="/contact" className="text-primary underline underline-offset-2">
              Contact us
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}

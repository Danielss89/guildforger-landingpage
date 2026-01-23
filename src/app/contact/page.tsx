import { Metadata } from "next";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Mail, MessageSquare, HelpCircle, Briefcase } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact Us - Get in Touch with GuildForger",
  description:
    "Have a question about GuildForger? Contact our team for support, sales inquiries, partnerships, or feedback. We're here to help you build amazing roleplay communities.",
  alternates: {
    canonical: "https://guildforger.online/contact",
  },
  openGraph: {
    title: "Contact GuildForger - We're Here to Help",
    description:
      "Reach out to our team for support, sales questions, or feedback. We typically respond within 24-48 hours.",
  },
};

const contactOptions = [
  {
    name: "General Inquiries",
    description: "Questions about GuildForger, partnerships, or anything else.",
    email: "hello@guildforger.online",
    icon: Mail,
  },
  {
    name: "Support",
    description: "Need help with your account or community? We're here to help.",
    email: "support@guildforger.online",
    icon: HelpCircle,
  },
  {
    name: "Sales",
    description: "Questions about pricing, enterprise plans, or custom solutions.",
    email: "sales@guildforger.online",
    icon: Briefcase,
  },
  {
    name: "Feedback",
    description: "Ideas, suggestions, or feature requests? We'd love to hear them.",
    email: "feedback@guildforger.online",
    icon: MessageSquare,
  },
];

export default function ContactPage() {
  return (
    <>
      <Header />
      <main className="pt-32 pb-20">
        {/* Hero */}
        <section className="mx-auto max-w-7xl px-6 lg:px-8 mb-20">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
              Get in <span className="gradient-text">Touch</span>
            </h1>
            <p className="mt-6 text-lg text-muted-foreground">
              Have a question, idea, or just want to say hello? We&apos;d love to hear
              from you. Choose the best way to reach us below.
            </p>
          </div>
        </section>

        {/* Contact Options */}
        <section className="mx-auto max-w-7xl px-6 lg:px-8 mb-20">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
            {contactOptions.map((option) => (
              <a
                key={option.name}
                href={`mailto:${option.email}`}
                className="bg-card rounded-2xl border p-8 card-hover block"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary flex-shrink-0">
                    <option.icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-2">{option.name}</h3>
                    <p className="text-muted-foreground text-sm mb-4">
                      {option.description}
                    </p>
                    <span className="text-primary font-medium">{option.email}</span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* Response Time */}
        <section className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-muted-foreground">
              We typically respond within 24-48 hours. For urgent support issues,
              Pro and Enterprise customers receive priority response times.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

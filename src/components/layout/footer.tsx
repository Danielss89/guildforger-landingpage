import Link from "next/link";
import { Shield, Mail } from "lucide-react";

const footerLinks = {
  product: [
    { name: "Features", href: "/features" },
    { name: "FAQ", href: "/faq" },
    { name: "Guild Forums", href: "/features/forums" },
    { name: "Platform Alternatives", href: "/alternatives" },
  ],
  useCases: [
    { name: "MMO Guilds", href: "/use-cases/mmo-guild" },
    { name: "Esports Teams", href: "/use-cases/esports-team" },
    { name: "Gaming Clans", href: "/use-cases/gaming-clan" },
    { name: "Tabletop RPG Groups", href: "/use-cases/tabletop-rpg-group" },
    { name: "Multi-Game Communities", href: "/use-cases/multi-game-community" },
  ],
  resources: [
    { name: "Blog", href: "/blog" },
    { name: "Guild Building Guide", href: "/guides/how-to-build-gaming-guild" },
    { name: "Recruitment Strategies", href: "/guides/guild-recruitment-strategies" },
    { name: "Discord Alternative", href: "/alternatives/discord-alternative" },
  ],
  company: [
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ],
  legal: [
    { name: "Privacy Policy", href: "/privacy" },
    { name: "Terms of Service", href: "/terms" },
    { name: "Cookie Policy", href: "/cookies" },
  ],
  family: [
    { name: "WorldForger", description: "Roleplay communities", href: "https://worldforger.online" },
    { name: "FanForger", description: "Fan communities", href: "https://fanforger.online" },
    { name: "GuildForger", description: "Guilds and clans", href: "https://guildforger.online" },
  ],
  social: [
    { name: "Email", href: "mailto:hello@guildforger.online", icon: Mail },
  ],
};

export function Footer() {
  return (
    <footer className="bg-muted/50 border-t">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8 lg:py-16">
        <div className="xl:grid xl:grid-cols-3 xl:gap-8">
          {/* Logo and description */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <Shield className="h-8 w-8 text-primary" />
              <span className="text-xl font-bold">
                <span className="text-primary">Guild</span>
                <span className="text-secondary">Forger</span>
              </span>
            </Link>
            <p className="text-sm text-muted-foreground max-w-xs">
              Build legendary gaming guilds with powerful tools for recruitment,
              DKP, events, and member progression.
            </p>
            <div className="flex gap-4">
              {footerLinks.social.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="text-muted-foreground hover:text-foreground transition-colors"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="sr-only">{item.name}</span>
                  <item.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div className="mt-16 grid grid-cols-2 gap-8 xl:col-span-2 xl:mt-0 md:grid-cols-4">
            <div>
              <h3 className="text-sm font-semibold text-foreground">Product</h3>
              <ul className="mt-4 space-y-3">
                {footerLinks.product.map((item) => (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-foreground">Use Cases</h3>
              <ul className="mt-4 space-y-3">
                {footerLinks.useCases.map((item) => (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-foreground">Resources</h3>
              <ul className="mt-4 space-y-3">
                {footerLinks.resources.map((item) => (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-foreground">Company</h3>
              <ul className="mt-4 space-y-3">
                {footerLinks.company.map((item) => (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
              <h3 className="text-sm font-semibold text-foreground mt-6">Legal</h3>
              <ul className="mt-4 space-y-3">
                {footerLinks.legal.map((item) => (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 border-t pt-8">
          <nav aria-label="One platform, three brands" className="mb-6 flex flex-col items-center gap-3 sm:flex-row sm:justify-center sm:gap-6">
            <span className="text-sm font-semibold text-foreground">One platform, three brands</span>
            <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2">
              {footerLinks.family.map((item) => (
                <li key={item.name}>
                  {item.name === "GuildForger" ? (
                    <Link href="/" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                      {item.name} <span className="opacity-70">· {item.description}</span>
                    </Link>
                  ) : (
                    <a href={item.href} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                      {item.name} <span className="opacity-70">· {item.description}</span>
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </nav>
          <p className="text-xs text-muted-foreground text-center">
            &copy; {new Date().getFullYear()} GuildForger. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

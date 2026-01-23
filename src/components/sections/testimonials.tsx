import { Star } from "lucide-react";

const testimonials = [
  {
    content:
      "GuildForger transformed how we run our raid team. DKP tracking, attendance, and event scheduling all in one place. Raid organization time dropped by 80% and our raiders love the progression system.",
    author: "Marcus T.",
    role: "Guild Master, Mythic Raiding Guild",
    rating: 5,
  },
  {
    content:
      "We switched from Discord + spreadsheets to GuildForger and never looked back. Recruitment is streamlined, attendance tracks automatically, and our officers finally have the tools they need.",
    author: "Sarah K.",
    role: "Officer, FFXIV Free Company",
    rating: 5,
  },
  {
    content:
      "Managing a multi-game community was chaos before GuildForger. Now each game division has its own space while keeping everyone connected. Cross-game events actually work now.",
    author: "Alex R.",
    role: "Founder, Multi-Game Community",
    rating: 5,
  },
  {
    content:
      "The recruitment system is exactly what we needed. Structured applications, trial tracking, and approval workflows. We went from scattered DMs to a professional process overnight.",
    author: "James L.",
    role: "Recruitment Officer, PvP Guild",
    rating: 5,
  },
  {
    content:
      "Our tabletop group uses GuildForger to coordinate sessions, track characters, and share campaign notes. Scheduling around 6 adults' calendars finally works. Session attendance is up 40%.",
    author: "David H.",
    role: "Dungeon Master, D&D Campaign",
    rating: 5,
  },
  {
    content:
      "GuildForger helped us professionalize our esports team. Practice schedules, match coordination, and roster management all integrated. We operate like a real organization now.",
    author: "Jessica M.",
    role: "Team Manager, Competitive Valorant",
    rating: 5,
  },
];

export function Testimonials() {
  return (
    <section className="py-20 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section header */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-base font-semibold text-primary">Testimonials</h2>
          <p className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            Trusted by Guild Leaders
          </p>
          <p className="mt-6 text-lg text-muted-foreground">
            Don&apos;t just take our word for it. Here&apos;s what guild leaders are saying
            about GuildForger.
          </p>
        </div>

        {/* Testimonials grid */}
        <div className="mx-auto mt-16 grid max-w-6xl grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="relative bg-card rounded-2xl border p-8 card-hover"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="h-5 w-5 fill-secondary text-secondary"
                  />
                ))}
              </div>

              {/* Content */}
              <p className="text-muted-foreground">&ldquo;{testimonial.content}&rdquo;</p>

              {/* Author */}
              <div className="mt-6 flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <span className="text-sm font-semibold text-primary">
                    {testimonial.author.charAt(0)}
                  </span>
                </div>
                <div>
                  <p className="font-semibold text-sm">{testimonial.author}</p>
                  <p className="text-xs text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

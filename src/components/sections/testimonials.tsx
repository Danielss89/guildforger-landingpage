import { Star } from "lucide-react";

const testimonials = [
  {
    content:
      "GuildForger transformed how we engage with our fanbase. The progression system and events keep fans coming back daily. Engagement is up 400% since we switched from Discord.",
    author: "Jessica L.",
    role: "Community Manager, Indie Artist",
    rating: 5,
  },
  {
    content:
      "Our K-pop fan club finally has a proper home. The event coordination for comebacks, voting campaigns, and streaming parties is seamless. Our fans love earning badges and climbing ranks!",
    author: "Min-Ji K.",
    role: "Admin, K-Pop Fan Community",
    rating: 5,
  },
  {
    content:
      "As an esports org, we needed to engage fans beyond match days. GuildForger's achievements for watch hours, prediction systems, and local chapters have built real community loyalty.",
    author: "Alex T.",
    role: "Fan Engagement Lead, Esports Team",
    rating: 5,
  },
  {
    content:
      "The virtual economy is a game-changer. Fans earn coins by participating and spend them on exclusive content. It's driven so much more engagement than just posting to social media.",
    author: "Marcus R.",
    role: "Content Creator, 500K+ Subscribers",
    rating: 5,
  },
  {
    content:
      "We migrated our supporters group to GuildForger and it's been incredible. Ticket swaps, watch party coordination, and away travel planning all in one place. Our members are thrilled.",
    author: "David H.",
    role: "President, Sports Supporters Group",
    rating: 5,
  },
  {
    content:
      "The support team helped us migrate from our old forum and set up everything perfectly. GuildForger genuinely understands what fan communities need - because they're fans themselves.",
    author: "Sarah W.",
    role: "Manager, Wrestling Fan Community",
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
            Loved by Creators & Communities
          </p>
          <p className="mt-6 text-lg text-muted-foreground">
            Don&apos;t just take our word for it. Here&apos;s what community builders are saying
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

import { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { NotifyCtaLink } from "@/components/notify-cta-button";

export const metadata: Metadata = {
  title: "Roleplay Glossary - RP Terms and Definitions | WorldForger",
  description:
    "Learn common roleplay terminology including literate RP, play-by-post, IC/OOC, godmodding, metagaming, and more. Essential guide for online roleplayers.",
  keywords: [
    "roleplay glossary",
    "rp terms",
    "roleplay terminology",
    "literate rp meaning",
    "play by post meaning",
    "pbp roleplay",
    "ic ooc meaning",
    "godmodding definition",
    "metagaming roleplay",
    "novella rp",
    "freeform roleplay",
    "roleplay dictionary",
    "rp slang",
    "online roleplay terms",
  ],
  openGraph: {
    title: "Roleplay Glossary - RP Terms and Definitions",
    description:
      "Learn common roleplay terminology including literate RP, play-by-post, IC/OOC, godmodding, and more.",
  },
  alternates: {
    canonical: "https://worldforger.online/glossary",
  },
};

interface GlossaryTerm {
  term: string;
  definition: string;
  relatedLink?: {
    text: string;
    href: string;
  };
}

const glossaryTerms: GlossaryTerm[] = [
  {
    term: "Literate RP",
    definition:
      "A style of roleplay that emphasizes proper grammar, spelling, punctuation, and narrative prose. Literate roleplayers typically write in third person past tense and focus on detailed descriptions of actions, thoughts, and dialogue. Posts are usually multiple paragraphs long.",
    relatedLink: {
      text: "Learn about literate roleplay communities",
      href: "/literate-roleplay-community",
    },
  },
  {
    term: "Semi-Literate",
    definition:
      "A middle ground between literate and casual roleplay. Semi-literate posts are typically one to three paragraphs, use proper grammar and spelling, but may not include the extensive detail found in literate or novella RP. A popular style for players who want quality writing without lengthy time commitments.",
  },
  {
    term: "Play-by-Post (PBP)",
    definition:
      "A roleplay format where participants take turns writing posts in a forum or message thread, rather than chatting in real-time. Players can take hours or days between posts, making it ideal for people with busy schedules. Also known as forum RP or asynchronous roleplay.",
    relatedLink: {
      text: "Explore play-by-post platforms",
      href: "/play-by-post-roleplay",
    },
  },
  {
    term: "IC (In-Character)",
    definition:
      "Content written from the perspective of your character. When you're IC, you're speaking, acting, and thinking as your character would, not as yourself. IC posts describe what your character does, says, thinks, and feels within the story.",
  },
  {
    term: "OOC (Out-of-Character)",
    definition:
      "Communication as yourself, the player, rather than your character. OOC is used for planning scenes, asking questions, discussing plot points, or just chatting with fellow players. Usually marked with brackets like (( )) or [[ ]] to distinguish it from IC content.",
  },
  {
    term: "GM/DM (Game Master/Dungeon Master)",
    definition:
      "The person who runs and facilitates a roleplay or game. They control the world, NPCs, plot events, and often adjudicate rules. In collaborative storytelling, this role might be shared or rotated among players.",
  },
  {
    term: "NPC (Non-Player Character)",
    definition:
      "Any character in the story not controlled by a main player. NPCs are typically controlled by the GM or introduced temporarily by players to populate scenes. They can range from minor background characters to important recurring figures in the story.",
  },
  {
    term: "Canon",
    definition:
      "The official, accepted events, lore, and facts within a roleplay universe. If something is canon, it happened and is part of the story's history. Communities often have detailed canon documents outlining their world's rules, history, and established facts.",
  },
  {
    term: "AU (Alternate Universe)",
    definition:
      "A setting or scenario that differs from the original or main canon. AUs might change fundamental aspects of the world, timeline, or characters. For example, a modern AU of a fantasy setting, or a scenario where a key historical event happened differently.",
  },
  {
    term: "Oneshot",
    definition:
      "A self-contained roleplay story meant to be completed in a single session or short series of posts. Oneshots have a clear beginning, middle, and end, and don't require ongoing commitment. Great for trying new characters or exploring specific scenarios.",
  },
  {
    term: "Multi-Para",
    definition:
      "A writing style where posts typically contain multiple paragraphs (usually 3-5+). Multi-para roleplayers value detailed descriptions, character introspection, and thorough scene-setting. Falls between semi-literate and novella on the length spectrum.",
  },
  {
    term: "Novella RP",
    definition:
      "The most detailed and lengthy roleplay style, where posts can be thousands of words long. Novella roleplayers treat each post like a chapter of a book, with extensive descriptions, internal monologue, and literary techniques. Requires significant time investment but produces rich, immersive narratives.",
  },
  {
    term: "Freeform",
    definition:
      "Roleplay without mechanical rules or dice systems. In freeform RP, outcomes are determined through collaborative storytelling and player agreement rather than game mechanics. Focuses purely on narrative and character development.",
  },
  {
    term: "Dice RP",
    definition:
      "Roleplay that incorporates dice rolls or other random elements to determine outcomes of actions, especially combat or skill checks. Can range from simple pass/fail rolls to complex systems like D&D. Adds unpredictability and fairness to challenging situations.",
  },
  {
    term: "Character Sheet",
    definition:
      "A document or form containing information about a roleplay character, including their name, appearance, personality, backstory, abilities, and other relevant details. Character sheets help other players understand your character and may need approval before you can start playing.",
  },
  {
    term: "Face Claim / FC",
    definition:
      "A real person (usually a celebrity or model) whose appearance is used to represent a roleplay character. Face claims help other players visualize your character and are common in modern and realistic settings. Some communities have rules about using or reserving face claims.",
  },
  {
    term: "Mary Sue / Gary Stu",
    definition:
      "A character who is unrealistically perfect, overpowered, or lacking meaningful flaws. Mary Sues often have tragic backstories that don't affect them, excel at everything, and are loved by everyone. Generally considered poor character design and discouraged in most roleplay communities.",
  },
  {
    term: "Godmodding",
    definition:
      "Writing actions that unfairly control the outcome of a situation, especially in combat. Examples include making your character dodge every attack, hit every time, or be immune to consequences. Also called godmoding or powerplaying. Considered a major etiquette violation.",
  },
  {
    term: "Metagaming",
    definition:
      "When a player uses information their character wouldn't know to make decisions. For example, if you read another player's post about their character's secret plan, then have your character act on that knowledge without an IC reason. Breaks immersion and is generally prohibited.",
  },
  {
    term: "Retcon (Retroactive Continuity)",
    definition:
      "Changing or rewriting something that was previously established as canon. Retcons might fix plot holes, undo unpopular developments, or adjust details that no longer fit the story. Usually requires agreement from involved parties or GM approval.",
  },
];

export default function GlossaryPage() {
  const definedTermSetSchema = {
    "@context": "https://schema.org",
    "@type": "DefinedTermSet",
    name: "Roleplay Glossary",
    description:
      "A comprehensive glossary of common roleplay and online RP terminology",
    url: "https://worldforger.online/glossary",
    hasDefinedTerm: glossaryTerms.map((item) => ({
      "@type": "DefinedTerm",
      name: item.term,
      description: item.definition,
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(definedTermSetSchema) }}
      />
      <Header />
      <main className="py-16 lg:py-24">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Glossary" },
            ]}
          />

          <div className="mb-12">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
              Roleplay <span className="gradient-text">Glossary</span>
            </h1>
            <p className="mt-6 text-xl text-muted-foreground">
              New to roleplay? This glossary covers the most common terms and
              abbreviations you&apos;ll encounter in online RP communities. From IC
              and OOC to godmodding and metagaming, learn the language of
              collaborative storytelling.
            </p>
          </div>

          {/* Quick navigation */}
          <nav className="mb-12 p-6 bg-muted/30 rounded-2xl">
            <h2 className="text-lg font-semibold mb-4">Jump to Term</h2>
            <div className="flex flex-wrap gap-2">
              {glossaryTerms.map((item) => (
                <a
                  key={item.term}
                  href={`#${item.term.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
                  className="text-sm px-3 py-1.5 rounded-full bg-background border hover:border-primary hover:text-primary transition-colors"
                >
                  {item.term}
                </a>
              ))}
            </div>
          </nav>

          {/* Glossary terms */}
          <div className="space-y-8">
            {glossaryTerms.map((item) => (
              <article
                key={item.term}
                id={item.term.toLowerCase().replace(/[^a-z0-9]+/g, "-")}
                className="scroll-mt-24 border-b pb-8 last:border-b-0"
              >
                <h2 className="text-2xl font-bold text-primary mb-3">
                  {item.term}
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  {item.definition}
                </p>
                {item.relatedLink && (
                  <Link
                    href={item.relatedLink.href}
                    className="inline-block mt-4 text-sm font-medium text-primary hover:underline"
                  >
                    {item.relatedLink.text} &rarr;
                  </Link>
                )}
              </article>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-16 text-center p-8 bg-muted/30 rounded-2xl">
            <h2 className="text-2xl font-bold mb-4">
              Ready to Start Roleplaying?
            </h2>
            <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
              Now that you know the lingo, create your own roleplay community on
              WorldForger. All the tools you need to build immersive worlds and
              tell amazing stories.
            </p>
            <NotifyCtaLink
              className="inline-flex items-center justify-center rounded-md bg-primary px-8 py-4 text-base font-semibold text-primary-foreground shadow-sm hover:bg-primary/90 transition-colors"
            >
              Create Your Community
            </NotifyCtaLink>
          </div>

          {/* Related pages */}
          <div className="mt-12 pt-8 border-t">
            <h2 className="text-lg font-semibold mb-4">Related Resources</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <Link
                href="/faq"
                className="block p-4 rounded-xl border hover:border-primary transition-colors"
              >
                <h3 className="font-medium mb-1">WorldForger FAQ</h3>
                <p className="text-sm text-muted-foreground">
                  Common questions about WorldForger and roleplay platforms
                </p>
              </Link>
              <Link
                href="/guides"
                className="block p-4 rounded-xl border hover:border-primary transition-colors"
              >
                <h3 className="font-medium mb-1">Community Building Guides</h3>
                <p className="text-sm text-muted-foreground">
                  Learn how to create and manage roleplay communities
                </p>
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

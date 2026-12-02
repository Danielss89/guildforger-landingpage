import type { ContentSection } from "./content-pages";

export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  date: string; // ISO date string
  dateModified?: string; // ISO date string, set when an existing post is updated
  author: string;
  keywords: string[];
  content: ContentSection[];
  image?: string;
}

export const blogPosts: Record<string, BlogPost> = {
  "guild-engagement-strategies": {
    slug: "guild-engagement-strategies",
    title: "15 Guild Engagement Strategies That Actually Work in 2026",
    description:
      "Discover proven strategies to keep your guild members engaged. From gamification to events, these tactics will transform casual players into dedicated guild members.",
    keywords: [
      "guild engagement",
      "guild management",
      "member retention",
      "engagement strategies",
      "gamification",
      "gaming guild",
      "guild activity",
      "guild loyalty"
    ],
    date: "2026-01-20",
    author: "GuildForger Team",
    content: [
      {
        type: "intro",
        content:
          "Guild engagement isn't about scheduling more raids - it's about creating systems that give members reasons to stay active. Whether you're running an MMO guild, esports team, or multi-game community, these 15 strategies are used by the most successful guilds to maintain high activity over time."
      },
      {
        type: "heading",
        title: "Gamification Strategies"
      },
      {
        type: "paragraph",
        content:
          "Gamification taps into fundamental human psychology - our desire for progress, achievement, and recognition. The most successful guilds use these mechanics because they work."
      },
      {
        type: "list",
        items: [
          "1. Progression Systems - Let members rank up through participation. Visible progress creates motivation to continue. Each rank should unlock something meaningful.",
          "2. Achievement Badges - Recognize specific accomplishments like 'First Raid Clear', 'Year-Long Member', or 'Top DPS'. Make them visible on profiles.",
          "3. Leaderboards - Create friendly competition with weekly and monthly activity rankings. Reset periods give everyone a fresh chance.",
          "4. Exclusive Access - Unlock features, channels, or events as members reach higher ranks. Give them something to work toward.",
          "5. Guild Currency - Let members earn and spend points on perks, creating an engagement loop that keeps them coming back."
        ]
      },
      {
        type: "heading",
        title: "Event-Based Strategies"
      },
      {
        type: "paragraph",
        content:
          "Events create shared experiences that build guild bonds. They give members something to look forward to and reasons to log in at specific times."
      },
      {
        type: "list",
        items: [
          "6. Regular Scheduled Events - Weekly raid nights, monthly tournaments, or seasonal celebrations create anticipation and habits.",
          "7. Countdown Events - Build excitement for game patches, expansion releases, or guild anniversaries with visible countdowns.",
          "8. Collaborative Goals - Organize guild-wide objectives that require group participation, like server firsts or contribution goals.",
          "9. Competitions and Tournaments - Internal tournaments, achievement races, PvP brackets, and skill challenges.",
          "10. Anniversary Celebrations - Celebrate guild milestones and member anniversaries to create emotional connection."
        ]
      },
      {
        type: "heading",
        title: "Recognition Strategies"
      },
      {
        type: "paragraph",
        content:
          "People crave recognition. Simple acknowledgment of contribution can be more motivating than any in-game reward."
      },
      {
        type: "list",
        items: [
          "11. Member Spotlights - Feature outstanding guild members regularly in dedicated posts or announcements.",
          "12. Performance Highlights - Showcase exceptional gameplay, clutch moments, or helpful contributions.",
          "13. Founding Member Status - Give early adopters permanent special recognition they can display forever.",
          "14. Thank You Systems - Simple but meaningful appreciation for helping with recruitment, organizing events, or mentoring.",
          "15. Officer Roles - Recognize dedicated members with responsibilities and special status."
        ]
      },
      {
        type: "heading",
        title: "Implementation Tips"
      },
      {
        type: "paragraph",
        content:
          "Don't try to implement everything at once. Start with 2-3 strategies that fit your guild's culture, measure their impact, and iterate. The best engagement systems evolve based on what your specific guild responds to. Track metrics like daily active members, event attendance, and retention to see what's working."
      }
    ]
  },
  "discord-vs-dedicated-guild-platform": {
    slug: "discord-vs-dedicated-guild-platform",
    title: "Discord vs Dedicated Guild Platform: Which Is Right for Your Guild?",
    description:
      "Should you run your guild on Discord or a dedicated platform? We break down the pros and cons to help you make the right choice.",
    keywords: [
      "discord alternative",
      "discord vs guild platform",
      "guild management platform",
      "discord for guilds",
      "guild platform comparison",
      "discord limitations"
    ],
    date: "2026-01-18",
    author: "GuildForger Team",
    content: [
      {
        type: "intro",
        content:
          "Discord has become the default choice for gaming communities, but is it really the best option for serious guilds? Let's break down when Discord works, when it doesn't, and how to decide what's right for your guild."
      },
      {
        type: "heading",
        title: "When Discord Works Well"
      },
      {
        type: "list",
        items: [
          "You're just starting out and need something quick and free",
          "Your guild is primarily about voice chat during gameplay",
          "Members are already familiar with Discord",
          "You don't need organized, searchable content",
          "Guild size is under a few hundred active members"
        ]
      },
      {
        type: "heading",
        title: "Discord's Limitations for Guilds"
      },
      {
        type: "paragraph",
        content:
          "As guilds grow, Discord's limitations become increasingly painful. Here's what we hear from guild leaders who've hit the wall."
      },
      {
        type: "list",
        items: [
          "Information disappears - Important announcements, guides, and strategies get buried in endless scroll",
          "New members can't catch up - There's no guild history to explore, no way to understand context",
          "Organization is difficult - Channels multiply and become overwhelming quickly",
          "No meaningful progression - Built-in levels don't unlock anything useful",
          "Event management is painful - You need unreliable third-party bots",
          "You don't own your data - Discord could change policies or ban your server anytime"
        ]
      },
      {
        type: "heading",
        title: "When to Consider a Dedicated Platform"
      },
      {
        type: "list",
        items: [
          "You need organized, searchable content (guides, strategies, roster info)",
          "Events are central to your guild (raids, tournaments, scrims)",
          "You want to reward active members with progression systems",
          "New members need to catch up on guild context and rules",
          "You want your own branding and domain",
          "You need to own your guild data"
        ]
      },
      {
        type: "heading",
        title: "The Best of Both Worlds"
      },
      {
        type: "paragraph",
        content:
          "Many successful guilds use both - Discord for voice chat during gameplay, and a dedicated platform for organized content, events, and engagement systems. This gives members options while ensuring important information doesn't get lost."
      }
    ]
  },
  "mmo-guild-management-guide": {
    slug: "mmo-guild-management-guide",
    title: "How to Build a Successful MMO Guild in 2026",
    description:
      "Complete guide to building and running an MMO guild. From raid scheduling to loot distribution, learn what makes MMO guilds thrive.",
    keywords: [
      "mmo guild management",
      "mmo guild",
      "guild leadership",
      "build mmo guild",
      "raid scheduling",
      "loot distribution",
      "guild recruitment",
      "guild organization"
    ],
    date: "2026-01-15",
    author: "GuildForger Team",
    content: [
      {
        type: "intro",
        content:
          "MMO guilds are complex organizations. Running a successful one requires understanding the unique challenges - from raid scheduling across timezones to fair loot distribution, member management to progression tracking. This guide covers everything you need to know."
      },
      {
        type: "heading",
        title: "What Makes MMO Guilds Different"
      },
      {
        type: "paragraph",
        content:
          "MMO guilds aren't just social clubs. They're organized groups working toward shared in-game goals that require coordination, commitment, and structure."
      },
      {
        type: "list",
        items: [
          "Coordination-heavy - Raids, dungeons, and group content require scheduling and organization",
          "Event-driven - Reset days, patches, and content releases create natural guild moments",
          "Global and timezone-diverse - Members span the world and need timezone-aware scheduling",
          "Progression-oriented - Members want to track and celebrate collective accomplishments",
          "Documentation-heavy - Guides, strategies, and roster info need organized storage"
        ]
      },
      {
        type: "heading",
        title: "Essential Features for MMO Guilds"
      },
      {
        type: "feature-grid",
        features: [
          { title: "Event Calendar", description: "Raid scheduling with timezone conversion and sign-up tracking" },
          { title: "Roster Management", description: "Track member roles, gear levels, and availability" },
          { title: "Strategy Guides", description: "Centralized boss strategies that don't get lost in chat" },
          { title: "Loot Tracking", description: "Fair systems for tracking who gets what" },
          { title: "Member Progression", description: "Reward dedicated members who show up consistently" },
          { title: "Archive", description: "Preserve guild history for new members to discover" }
        ]
      },
      {
        type: "heading",
        title: "Organizing Around Content Releases"
      },
      {
        type: "paragraph",
        content:
          "Content patches are the heartbeat of MMO guilds. Structure your guild around these events with dedicated spaces for pre-patch preparation, release day coordination, progression tracking, and post-clear farm schedules. Create clear timelines and responsibilities so everyone knows how to participate."
      },
      {
        type: "heading",
        title: "Building Long-Term Engagement"
      },
      {
        type: "paragraph",
        content:
          "The challenge isn't getting members excited during progression - it's maintaining engagement during farm content. Use progression systems to reward consistent participation. Create ongoing activities like alt runs, achievement hunting, and social events. Celebrate member anniversaries and guild milestones to maintain community feeling year-round."
      }
    ]
  },
  "esports-team-management": {
    slug: "esports-team-management",
    title: "Esports Team Management: Building a Winning Organization",
    description:
      "Learn how to structure and manage an esports team for success. From practice schedules to performance tracking.",
    keywords: [
      "esports team management",
      "esports organization",
      "competitive gaming",
      "esports coaching",
      "team management",
      "practice schedules",
      "performance tracking"
    ],
    date: "2026-01-12",
    author: "GuildForger Team",
    content: [
      {
        type: "intro",
        content:
          "Running an esports team requires more than talented players. You need structure, systems, and organization to turn individual skill into team success. Whether you're managing an amateur squad or semi-pro roster, these principles apply."
      },
      {
        type: "heading",
        title: "The Infrastructure Challenge"
      },
      {
        type: "paragraph",
        content:
          "Most esports teams fail not because of lack of talent, but lack of infrastructure. Practice schedules fall apart, scrims get missed, and communication breaks down. The teams that win consistently are the ones with systems."
      },
      {
        type: "heading",
        title: "Essential Team Infrastructure"
      },
      {
        type: "list",
        items: [
          "Structured practice schedules with clear expectations",
          "Scrim scheduling and opponent tracking",
          "VOD review systems for analyzing performance",
          "Communication protocols for in-game and out-of-game",
          "Goal setting and progress tracking",
          "Performance metrics and improvement tracking"
        ]
      },
      {
        type: "heading",
        title: "Building Team Culture"
      },
      {
        type: "feature-grid",
        features: [
          { title: "Clear Expectations", description: "Everyone knows what's expected in terms of practice, availability, and conduct" },
          { title: "Accountability Systems", description: "Track attendance, participation, and follow-through" },
          { title: "Feedback Loops", description: "Regular review sessions for individual and team improvement" },
          { title: "Recognition", description: "Celebrate wins, improvements, and contributions" },
          { title: "Conflict Resolution", description: "Clear processes for handling disagreements" },
          { title: "Growth Paths", description: "Help members develop and advance their roles" }
        ]
      },
      {
        type: "heading",
        title: "Managing Multiple Rosters"
      },
      {
        type: "paragraph",
        content:
          "Many organizations run teams across multiple games or have academy/main rosters. This multiplies complexity. You need clear organizational structure, separate spaces for each team, and unified systems that work across the organization."
      }
    ]
  },
  "guild-recruitment-guide": {
    slug: "guild-recruitment-guide",
    title: "Guild Recruitment: Finding and Keeping Quality Members",
    description:
      "Master the art of guild recruitment. Learn how to attract the right members, evaluate applications, and retain your best players.",
    keywords: [
      "guild recruitment",
      "recruiting members",
      "guild applications",
      "member retention",
      "quality recruitment",
      "guild growth"
    ],
    date: "2026-01-10",
    author: "GuildForger Team",
    content: [
      {
        type: "intro",
        content:
          "Recruitment makes or breaks guilds. Recruit too fast and you dilute culture. Recruit too slow and you stagnate. The best guilds have systematic approaches to finding, evaluating, and retaining quality members."
      },
      {
        type: "heading",
        title: "Define What You're Looking For"
      },
      {
        type: "paragraph",
        content:
          "Before you recruit, know what you need. Skill level? Availability? Personality? Role/class? Be specific about requirements versus nice-to-haves. A clear profile helps you evaluate candidates and helps candidates self-select."
      },
      {
        type: "heading",
        title: "Recruitment Channels"
      },
      {
        type: "list",
        items: [
          "In-game recruitment - Still the most effective for many games",
          "Reddit and forums - Game-specific subreddits and community forums",
          "Discord servers - Public LFG servers for your game",
          "Social media - Twitter/X, TikTok for reaching younger players",
          "Referrals - Your best members often know other good players"
        ]
      },
      {
        type: "heading",
        title: "The Application Process"
      },
      {
        type: "feature-grid",
        features: [
          { title: "Application Form", description: "Standardized questions that reveal what you need to know" },
          { title: "Trial Period", description: "Test fit before full membership commitment" },
          { title: "Interview/Voice Chat", description: "Get to know applicants beyond their application" },
          { title: "References", description: "Check with previous guilds when possible" },
          { title: "Clear Expectations", description: "Make sure applicants know what they're signing up for" },
          { title: "Fast Response", description: "Good players don't wait around - respond quickly" }
        ]
      },
      {
        type: "heading",
        title: "Retention Is Recruitment"
      },
      {
        type: "paragraph",
        content:
          "The best recruitment strategy is retention. Every member who leaves is a recruitment need. Focus on keeping your good members through recognition, progression systems, and community building. A reputation for member satisfaction is your best recruiting tool."
      }
    ]
  },
  "multi-game-community-guide": {
    slug: "multi-game-community-guide",
    title: "Building a Multi-Game Community That Lasts",
    description:
      "Learn how to build a gaming community that survives game transitions. Strategies for multi-game organizations and long-term community building.",
    keywords: [
      "multi-game community",
      "multi-game guild",
      "gaming community",
      "community building",
      "game transitions",
      "long-term guild"
    ],
    date: "2026-01-08",
    author: "GuildForger Team",
    content: [
      {
        type: "intro",
        content:
          "Single-game guilds live and die with their games. Multi-game communities can last for decades. The most successful gaming organizations aren't built around a single game - they're built around people and shared values."
      },
      {
        type: "heading",
        title: "Why Multi-Game?"
      },
      {
        type: "list",
        items: [
          "Games have lifecycles - Even the best games eventually decline",
          "Members have varied interests - Not everyone plays the same games",
          "Reduces churn - When one game gets stale, members stay for other games",
          "Stronger bonds - Relationships across games are deeper than single-game friendships",
          "More resilient - Community survives individual game deaths"
        ]
      },
      {
        type: "heading",
        title: "Organizational Structure"
      },
      {
        type: "paragraph",
        content:
          "Multi-game communities need clear structure. You need organization-wide leadership and game-specific leadership. Shared spaces for cross-game interaction and game-specific spaces for focused discussion."
      },
      {
        type: "feature-grid",
        features: [
          { title: "Central Hub", description: "Organization-wide announcements, general chat, shared events" },
          { title: "Game Chapters", description: "Dedicated spaces for each active game with their own leadership" },
          { title: "Cross-Pollination", description: "Systems to help members discover other games in the org" },
          { title: "Unified Identity", description: "Shared branding, values, and culture across all games" },
          { title: "Game Transitions", description: "Clear process for launching new game chapters" },
          { title: "Legacy Support", description: "Archives for inactive games and returning players" }
        ]
      },
      {
        type: "heading",
        title: "Managing Game Transitions"
      },
      {
        type: "paragraph",
        content:
          "When new games launch, multi-game communities have an advantage - built-in recruitment from existing members. When games decline, you don't lose the community. The key is maintaining engagement in the central community even when individual game activity fluctuates."
      }
    ]
  },
  "raid-leading-tips": {
    slug: "raid-leading-tips",
    title: "10 Raid Leading Tips from Veteran Guild Leaders",
    description:
      "Master the art of raid leading with tips from experienced guild leaders. Learn to manage your team, handle wipes, and keep morale high during progression.",
    keywords: [
      "raid leading",
      "raid leader tips",
      "guild leadership",
      "raid management",
      "wow raiding",
      "mmo raids"
    ],
    date: "2026-01-06",
    author: "GuildForger Team",
    content: [
      {
        type: "intro",
        content:
          "Raid leading is one of the most demanding roles in any MMO guild. You're responsible for strategy, timing, morale, and keeping 10-40 people focused and working together. Here are 10 tips from veteran raid leaders who've led thousands of pulls."
      },
      {
        type: "heading",
        title: "Before the Raid"
      },
      {
        type: "list",
        items: [
          "1. Know the fights inside-out - Watch videos, read guides, understand every mechanic before you explain it to others.",
          "2. Set clear expectations - Start time, required consumables, expected attempts, break schedule.",
          "3. Check your roster early - Know who's available, who needs to be benched, backup plans for no-shows."
        ]
      },
      {
        type: "heading",
        title: "During the Raid"
      },
      {
        type: "list",
        items: [
          "4. Keep callouts concise - Short, clear commands. Don't clutter comms with unnecessary talk.",
          "5. Stay calm after wipes - Your tone sets the mood. Frustration is contagious, so is composure.",
          "6. Call breaks proactively - Don't wait for tilt. Regular breaks keep people sharp.",
          "7. Recognize good plays - Quick acknowledgment of good performance boosts morale."
        ]
      },
      {
        type: "heading",
        title: "After the Raid"
      },
      {
        type: "list",
        items: [
          "8. Log and review - Post logs, identify patterns in deaths and low performance.",
          "9. Communicate progress - Even if you didn't kill the boss, celebrate progress milestones.",
          "10. Ask for feedback - Best raid leaders keep improving. Ask what went well and what didn't."
        ]
      }
    ]
  },
  "dkp-loot-systems": {
    slug: "dkp-loot-systems",
    title: "DKP and Loot Systems: Which One Is Right for Your Guild?",
    description:
      "Compare different loot distribution systems including DKP, EPGP, loot council, and more. Find the right system for your guild's culture and goals.",
    keywords: [
      "dkp system",
      "guild loot",
      "loot distribution",
      "epgp",
      "loot council",
      "guild currency"
    ],
    date: "2026-01-04",
    author: "GuildForger Team",
    content: [
      {
        type: "intro",
        content:
          "Loot distribution causes more guild drama than almost anything else. The right system depends on your guild's culture, size, and goals. Here's a breakdown of the most popular options."
      },
      {
        type: "heading",
        title: "DKP (Dragon Kill Points)"
      },
      {
        type: "paragraph",
        content:
          "The classic system. Members earn points for attendance and boss kills, spend them on loot. Pros: Transparent, rewards consistency. Cons: Hoarding behavior, doesn't account for item value differences."
      },
      {
        type: "heading",
        title: "EPGP (Effort Points / Gear Points)"
      },
      {
        type: "paragraph",
        content:
          "Members earn EP for contribution, spend GP for loot. Priority is EP/GP ratio. Pros: Decay prevents hoarding, ratio system is fair. Cons: More complex, requires tracking tools."
      },
      {
        type: "heading",
        title: "Loot Council"
      },
      {
        type: "paragraph",
        content:
          "Officers decide who gets loot based on performance, attendance, and upgrade value. Pros: Optimizes gear distribution for progression. Cons: Requires trust, can create drama if not handled transparently."
      },
      {
        type: "heading",
        title: "Choosing Your System"
      },
      {
        type: "list",
        items: [
          "Casual guilds: Roll-based or simple DKP works fine",
          "Progression-focused: Loot council or EPGP for optimization",
          "Large guilds: DKP or EPGP for fairness at scale",
          "Small tight-knit groups: Loot council with trust"
        ]
      }
    ]
  },
  "guild-officer-guide": {
    slug: "guild-officer-guide",
    title: "The Complete Guild Officer Guide: Roles and Responsibilities",
    description:
      "Everything you need to know about being an effective guild officer. From recruitment to conflict resolution, master the skills that keep guilds running.",
    keywords: [
      "guild officer",
      "officer duties",
      "guild leadership",
      "recruitment officer",
      "raid leader",
      "guild management"
    ],
    date: "2026-01-02",
    author: "GuildForger Team",
    content: [
      {
        type: "intro",
        content:
          "Guild officers are the backbone of any successful guild. They handle the day-to-day operations that keep things running smoothly. Here's what it takes to be an effective officer."
      },
      {
        type: "heading",
        title: "Common Officer Roles"
      },
      {
        type: "list",
        items: [
          "Guild Master - Overall leadership, final decisions, guild direction",
          "Raid Leader - Coordinates raids, handles strategy, manages raid roster",
          "Recruitment Officer - Finds and vets new members, manages applications",
          "Class/Role Lead - Expert in specific classes, helps members improve",
          "Bank Officer - Manages guild resources, DKP, virtual economy",
          "Social Officer - Organizes non-raid events, maintains culture"
        ]
      },
      {
        type: "heading",
        title: "Key Officer Skills"
      },
      {
        type: "list",
        items: [
          "Communication - Clear, consistent, professional messaging",
          "Conflict Resolution - Handle drama before it spreads",
          "Time Management - Balance officer duties with your own gameplay",
          "Empathy - Understand member concerns and perspectives",
          "Documentation - Keep records of decisions and policies"
        ]
      },
      {
        type: "heading",
        title: "Avoiding Burnout"
      },
      {
        type: "paragraph",
        content:
          "Officer burnout kills guilds. Distribute responsibilities, take breaks when needed, and remember that this should be fun. If it's not fun anymore, it's okay to step back."
      }
    ]
  },
  "guild-bank-management": {
    slug: "guild-bank-management",
    title: "Guild Bank Management: Resources, Currency, and Trust",
    description:
      "Best practices for managing guild resources, from in-game gold to virtual currencies. Build systems that are fair, transparent, and sustainable.",
    keywords: [
      "guild bank",
      "guild resources",
      "guild treasury",
      "dkp management",
      "guild gold",
      "resource management"
    ],
    date: "2025-12-28",
    author: "GuildForger Team",
    content: [
      {
        type: "intro",
        content:
          "A well-managed guild bank supports progression, rewards members fairly, and builds trust. A poorly managed one creates drama and drives members away. Here's how to get it right."
      },
      {
        type: "heading",
        title: "Transparency Is Everything"
      },
      {
        type: "paragraph",
        content:
          "Members should always know: what's in the bank, how resources are earned, how they're spent, and who makes decisions. Hidden bank balances breed suspicion."
      },
      {
        type: "heading",
        title: "Clear Policies"
      },
      {
        type: "list",
        items: [
          "Deposit rules - What's expected from members? Mandatory or optional?",
          "Withdrawal limits - Who can take what and when?",
          "Consumable distribution - How are raid supplies handled?",
          "Emergency funds - What's the reserve policy?"
        ]
      },
      {
        type: "heading",
        title: "Virtual Currencies"
      },
      {
        type: "paragraph",
        content:
          "Beyond in-game gold, many guilds use DKP or custom currencies. Keep inflation in check with sinks (ways to spend), decay (points expire over time), or caps (maximum balance)."
      },
      {
        type: "heading",
        title: "Tools for Tracking"
      },
      {
        type: "paragraph",
        content:
          "Spreadsheets work but are error-prone and hard to audit. Purpose-built tools like GuildForger's virtual economy feature provide automatic tracking, member-visible balances, and transaction history."
      }
    ]
  }
};

export function getAllBlogSlugs(): string[] {
  return Object.keys(blogPosts);
}

export function getBlogPost(slug: string): BlogPost | undefined {
  return blogPosts[slug];
}

export function getAllBlogPosts(): BlogPost[] {
  return Object.values(blogPosts).sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
}

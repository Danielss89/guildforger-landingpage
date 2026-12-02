export interface ContentPage {
  slug: string;
  title: string;
  description: string;
  keywords: string[];
  content: ContentSection[];
  cta?: {
    title: string;
    description: string;
  };
}

export interface ContentSection {
  type: "intro" | "heading" | "paragraph" | "list" | "comparison" | "feature-grid" | "link";
  title?: string;
  content?: string;
  href?: string; // "link" only: a site path ("/blog/...") or a full https:// URL; content is the link text
  items?: string[];
  features?: { title: string; description: string }[];
  comparison?: { us: string; them: string }[];
}

// ===== GUIDES =====
export const guides: Record<string, ContentPage> = {
  "how-to-build-gaming-guild": {
    slug: "how-to-build-gaming-guild",
    title: "How to Build a Successful Gaming Guild - Complete Guide",
    description: "Learn how to build a thriving gaming guild from scratch. Step-by-step guide covering platform setup, recruitment, rank systems, and member engagement.",
    keywords: ["build gaming guild", "guild management", "gaming community", "guild recruitment", "mmo guild", "clan management"],
    content: [
      {
        type: "intro",
        content: "Building a successful gaming guild requires more than creating a Discord server. This guide covers everything you need to know - from choosing the right platform to implementing rank systems and keeping members engaged between gaming sessions."
      },
      {
        type: "heading",
        title: "Step 1: Define Your Guild Identity"
      },
      {
        type: "paragraph",
        content: "Before building anything, get clear on what your guild is about. Are you hardcore raiders? Casual social players? PvP focused? The clearest guilds have a focused identity that attracts the right members and sets expectations from day one."
      },
      {
        type: "list",
        items: [
          "What games will your guild focus on? (single game vs multi-game)",
          "What's your playstyle? (hardcore, casual, competitive, social)",
          "What timezone and schedule will you operate on?",
          "What makes your guild different from others?"
        ]
      },
      {
        type: "heading",
        title: "Step 2: Choose the Right Platform"
      },
      {
        type: "paragraph",
        content: "Discord is fine for voice chat, but guilds need more. Application systems, rank tracking, event scheduling, DKP systems - these require dedicated tools. GuildForger combines everything guilds need in one platform while integrating with Discord for voice."
      },
      {
        type: "feature-grid",
        features: [
          { title: "Application System", description: "Structured recruitment with customizable forms and approval workflows." },
          { title: "Rank Management", description: "Flexible rank systems with permissions and progression paths." },
          { title: "Event Scheduling", description: "Raid calendars, signups, and attendance tracking." },
          { title: "DKP/Loot Systems", description: "Track contributions and distribute rewards fairly." }
        ]
      },
      {
        type: "heading",
        title: "Step 3: Set Up Your Rank Structure"
      },
      {
        type: "list",
        items: [
          "Define clear ranks with meaningful progression",
          "Set requirements for promotion (attendance, contribution, skill)",
          "Create officer roles with specific responsibilities",
          "Document rank privileges and expectations"
        ]
      },
      {
        type: "heading",
        title: "Step 4: Build Your Recruitment Pipeline"
      },
      {
        type: "paragraph",
        content: "Consistent recruitment keeps guilds healthy. Create a public-facing application system, define your requirements clearly, and establish a trial period process. The best guilds make joining feel special while filtering for culture fit."
      },
      {
        type: "heading",
        title: "Step 5: Maintain Engagement"
      },
      {
        type: "paragraph",
        content: "The hardest part is keeping members engaged between content releases. Use progression systems, regular events, and social activities to maintain community bonds. Track attendance and participation to identify at-risk members before they go inactive."
      }
    ],
    cta: {
      title: "Ready to Build Your Guild?",
      description: "GuildForger gives you all the tools from this guide built-in. Start free today."
    }
  },
  "guild-recruitment-strategies": {
    slug: "guild-recruitment-strategies",
    title: "Guild Recruitment: 10 Strategies to Find Quality Members",
    description: "Discover proven strategies to recruit quality guild members. From application systems to trial periods, learn how to build a roster of dedicated players.",
    keywords: ["guild recruitment", "find guild members", "recruiting players", "guild application", "mmo recruitment"],
    content: [
      {
        type: "intro",
        content: "Quality recruitment is the foundation of successful guilds. These 10 strategies will help you find players who fit your culture, meet your skill requirements, and stick around for the long term."
      },
      {
        type: "heading",
        title: "Application-Based Strategies"
      },
      {
        type: "list",
        items: [
          "1. Structured Applications - Use detailed forms to filter for serious candidates. Ask about playtime, experience, and goals.",
          "2. Gear/Achievement Requirements - Set clear minimum standards to attract appropriately skilled players.",
          "3. Trial Periods - Give recruits 2-4 weeks to prove they fit before full membership.",
          "4. Officer Interviews - Have leadership speak with candidates to assess culture fit.",
          "5. Reference Checks - Ask for references from previous guilds for competitive rosters."
        ]
      },
      {
        type: "heading",
        title: "Outreach Strategies"
      },
      {
        type: "list",
        items: [
          "6. Forum/Reddit Presence - Post detailed recruitment threads on game-specific forums.",
          "7. In-Game Recruiting - Identify skilled unguilded players and reach out personally.",
          "8. Community Events - Host public events to showcase your guild culture.",
          "9. Content Creation - Stream raids or create guides to attract like-minded players.",
          "10. Referral Programs - Reward members who bring in quality recruits."
        ]
      },
      {
        type: "heading",
        title: "Red Flags to Watch For"
      },
      {
        type: "paragraph",
        content: "Not every applicant is a good fit. Watch for players who badmouth previous guilds, can't commit to your schedule, or have unrealistic expectations. A rigorous application process saves drama later."
      }
    ],
    cta: {
      title: "Streamline Your Recruitment",
      description: "GuildForger's application system handles everything. Custom forms, approval workflows, trial tracking."
    }
  },
  "discord-guild-management": {
    slug: "discord-guild-management",
    title: "Discord for Guilds: Why You Need More Than a Server",
    description: "Discord is great for voice chat, but guilds need more. Learn why dedicated guild platforms complement Discord and what features you're missing.",
    keywords: ["discord guild", "guild discord server", "discord alternative", "guild management", "discord limitations"],
    content: [
      {
        type: "intro",
        content: "Discord has become the default for gaming communities, but it wasn't built for guild management. If you're struggling with recruitment tracking, attendance, DKP, or member engagement, you need dedicated tools that complement Discord rather than replace it."
      },
      {
        type: "heading",
        title: "What Discord Does Well"
      },
      {
        type: "list",
        items: [
          "Voice chat during raids and events",
          "Real-time text communication",
          "Screen sharing and streaming",
          "Easy to join and familiar to gamers"
        ]
      },
      {
        type: "heading",
        title: "What Discord Lacks for Guilds"
      },
      {
        type: "list",
        items: [
          "No structured application system - recruiting is chaotic",
          "No attendance tracking - can't identify inactive members",
          "No DKP or loot management - need third-party bots",
          "No event signups - raid organization is manual",
          "Messages disappear - important info gets lost",
          "No progression systems - ranks are just colors"
        ]
      },
      {
        type: "heading",
        title: "The Solution: Discord + Dedicated Platform"
      },
      {
        type: "paragraph",
        content: "The best guilds use Discord for voice and real-time chat while using a dedicated platform for organization. GuildForger handles recruitment, roster management, events, and engagement while your Discord server remains the voice hub. They complement each other."
      }
    ],
    cta: {
      title: "Level Up Your Guild Management",
      description: "Keep Discord for voice. Add GuildForger for everything else."
    }
  }
};

// ===== USE CASES =====
export const useCases: Record<string, ContentPage> = {
  "mmo-guild": {
    slug: "mmo-guild",
    title: "MMO Guild Management Platform - Organize Your Raid Team",
    description: "Build and manage MMO guilds with GuildForger. Raid scheduling, DKP systems, roster management, recruitment tools, and attendance tracking for WoW, FFXIV, and more.",
    keywords: ["mmo guild", "wow guild", "ffxiv free company", "raid guild", "guild management", "dkp system", "raid scheduling"],
    content: [
      {
        type: "intro",
        content: "MMO guilds need more than a Discord server. Raid scheduling, attendance tracking, DKP management, and recruitment require dedicated tools. GuildForger provides everything MMO guilds need to organize content and keep raiders engaged."
      },
      {
        type: "feature-grid",
        features: [
          { title: "Raid Calendar", description: "Schedule raids with timezone support, signups, and role requirements." },
          { title: "Attendance Tracking", description: "Automatically track who shows up. Identify reliable raiders and address issues early." },
          { title: "DKP/Loot Council", description: "Fair loot distribution with point tracking, bidding systems, or council voting." },
          { title: "Recruitment System", description: "Application forms, trial tracking, and approval workflows." },
          { title: "Roster Management", description: "Track mains, alts, roles, and gear. Build balanced raid compositions." },
          { title: "Progress Tracking", description: "Log boss kills and track progression across tiers." }
        ]
      },
      {
        type: "heading",
        title: "Works With Your Favorite MMOs"
      },
      {
        type: "list",
        items: [
          "World of Warcraft (retail and classic)",
          "Final Fantasy XIV",
          "Elder Scrolls Online",
          "Guild Wars 2",
          "New World",
          "Any MMO with organized group content"
        ]
      }
    ],
    cta: {
      title: "Organize Your Raid Team",
      description: "Join guilds who've streamlined their operations with GuildForger."
    }
  },
  "gaming-clan": {
    slug: "gaming-clan",
    title: "Gaming Clan Platform - Manage Your Competitive Team",
    description: "Build and manage gaming clans with GuildForger. Team rosters, match scheduling, tryouts, rank systems, and member engagement for FPS, battle royale, and competitive games.",
    keywords: ["gaming clan", "esports clan", "fps clan", "competitive team", "clan management", "team roster"],
    content: [
      {
        type: "intro",
        content: "Competitive gaming clans need structure. From tryout systems to team rosters, match scheduling to rank progression, GuildForger provides the tools clans need to compete at their best."
      },
      {
        type: "feature-grid",
        features: [
          { title: "Tryout System", description: "Structured applications with skill requirements and evaluation periods." },
          { title: "Team Rosters", description: "Manage multiple teams/divisions with role assignments and availability." },
          { title: "Match Scheduling", description: "Schedule scrims and matches with opponent tracking and results logging." },
          { title: "Rank System", description: "Progression from recruit to veteran with meaningful tier unlocks." },
          { title: "Stats Tracking", description: "Log match results, individual performance, and team statistics." },
          { title: "Practice Coordination", description: "Schedule practice sessions with attendance tracking." }
        ]
      },
      {
        type: "heading",
        title: "Perfect for Competitive Games"
      },
      {
        type: "list",
        items: [
          "Counter-Strike 2 / Valorant teams",
          "Battle royale squads (Apex, Fortnite, PUBG)",
          "Fighting game communities",
          "Racing leagues and sim racing teams",
          "Any competitive gaming organization"
        ]
      }
    ],
    cta: {
      title: "Build Your Competitive Clan",
      description: "Join clans who dominate with better organization."
    }
  },
  "tabletop-rpg-group": {
    slug: "tabletop-rpg-group",
    title: "Tabletop RPG Group Platform - Organize Your Campaign",
    description: "Manage tabletop RPG groups with GuildForger. Session scheduling, character tracking, campaign wikis, and player coordination for D&D, Pathfinder, and more.",
    keywords: ["tabletop rpg", "dnd group", "pathfinder group", "ttrpg", "campaign management", "session scheduling"],
    content: [
      {
        type: "intro",
        content: "Tabletop RPG groups need more than a group chat. Session scheduling, character sheets, campaign notes, and player coordination require dedicated tools. GuildForger helps DMs and players stay organized between sessions."
      },
      {
        type: "feature-grid",
        features: [
          { title: "Session Scheduling", description: "Find times that work for everyone with availability tracking and recurring sessions." },
          { title: "Character Profiles", description: "Store character sheets, backstories, and progression in one place." },
          { title: "Campaign Wiki", description: "Document NPCs, locations, lore, and session recaps." },
          { title: "Attendance Tracking", description: "Know who's coming and plan around absences." },
          { title: "Party Resources", description: "Track shared loot, party funds, and group inventory." },
          { title: "Session Notes", description: "Collaborative note-taking and session summaries." }
        ]
      },
      {
        type: "heading",
        title: "Works With Any System"
      },
      {
        type: "list",
        items: [
          "Dungeons & Dragons (5e and earlier)",
          "Pathfinder 1e and 2e",
          "Call of Cthulhu",
          "Vampire: The Masquerade",
          "Any tabletop RPG system"
        ]
      }
    ],
    cta: {
      title: "Organize Your Campaign",
      description: "Keep your party together and your campaign on track."
    }
  },
  "larp-organization": {
    slug: "larp-organization",
    title: "LARP Organization Platform - Manage Your Live Action Group",
    description: "Manage LARP organizations with GuildForger. Event coordination, character registration, faction management, and player engagement for live action guild.",
    keywords: ["larp organization", "larp group", "live action guild", "larp event", "larp management"],
    content: [
      {
        type: "intro",
        content: "LARP organizations juggle complex logistics - event planning, character approval, faction coordination, and player communication. GuildForger provides the dedicated tools LARP groups need to run smoothly."
      },
      {
        type: "feature-grid",
        features: [
          { title: "Event Management", description: "Plan events with registration, payment tracking, and logistics coordination." },
          { title: "Character Registration", description: "Character submission, approval workflows, and progression tracking." },
          { title: "Faction System", description: "Organize players into factions with leadership and communication tools." },
          { title: "Rule Documentation", description: "Centralized rulebooks, skill lists, and reference materials." },
          { title: "XP Tracking", description: "Track experience, skills, and character progression across events." },
          { title: "Post-Event Wrap-up", description: "Downtime submissions, XP awards, and feedback collection." }
        ]
      }
    ],
    cta: {
      title: "Organize Your LARP",
      description: "Run smoother events with better organization."
    }
  },
  "multi-game-community": {
    slug: "multi-game-community",
    title: "Multi-Game Community Platform - Unite Your Players",
    description: "Build multi-game gaming communities with GuildForger. Manage multiple game divisions, cross-game events, and unified membership across all your games.",
    keywords: ["multi-game community", "gaming community", "multi-game guild", "gaming organization"],
    content: [
      {
        type: "intro",
        content: "Multi-game communities face unique challenges - coordinating across different games while maintaining unified identity. GuildForger helps gaming organizations manage multiple divisions while keeping everyone connected."
      },
      {
        type: "feature-grid",
        features: [
          { title: "Game Divisions", description: "Separate spaces for each game with division-specific leadership and events." },
          { title: "Unified Membership", description: "One profile across all games with cross-division recognition." },
          { title: "Cross-Game Events", description: "Community-wide events that bring all divisions together." },
          { title: "Division Analytics", description: "Track activity and health across all your game divisions." },
          { title: "Shared Progression", description: "Community-wide ranks and achievements that span games." },
          { title: "Division Leaders", description: "Empower division leaders with tools for their specific games." }
        ]
      }
    ],
    cta: {
      title: "Unite Your Gaming Community",
      description: "One platform for all your games."
    }
  },
  "esports-team": {
    slug: "esports-team",
    title: "Esports Team Management Platform - Professional Organization",
    description: "Manage esports teams with GuildForger. Player contracts, practice schedules, match coordination, and team operations for competitive organizations.",
    keywords: ["esports team", "esports management", "competitive team", "esports organization", "team management"],
    content: [
      {
        type: "intro",
        content: "Esports teams need professional organization tools. From practice schedules to match coordination, player management to content scheduling, GuildForger helps esports organizations operate efficiently."
      },
      {
        type: "feature-grid",
        features: [
          { title: "Roster Management", description: "Track active roster, subs, and academy players with contract status." },
          { title: "Practice Scheduling", description: "Coordinate practice times, VOD reviews, and team meetings." },
          { title: "Match Calendar", description: "Tournament schedules, scrims, and official matches in one place." },
          { title: "Performance Tracking", description: "Log match results, stats, and improvement over time." },
          { title: "Team Communication", description: "Internal announcements, discussions, and coordination." },
          { title: "Content Coordination", description: "Schedule streams, videos, and social content around matches." }
        ]
      }
    ],
    cta: {
      title: "Professionalize Your Team",
      description: "Operate like a pro organization."
    }
  }
};

// ===== ALTERNATIVES =====
export const alternatives: Record<string, ContentPage> = {
  "discord-alternative": {
    slug: "discord-alternative",
    title: "Discord Alternative for Gaming Guilds - Why GuildForger Is Better",
    description: "Looking for a Discord alternative for your gaming guild? GuildForger offers structured recruitment, DKP systems, attendance tracking, and features Discord can't match.",
    keywords: ["discord alternative", "discord replacement", "guild discord", "discord for guilds", "guild management"],
    content: [
      {
        type: "intro",
        content: "Discord is great for voice chat during raids, but it wasn't built for guild management. If you're struggling with recruitment, attendance, loot systems, or organization, you need purpose-built tools that complement Discord."
      },
      {
        type: "heading",
        title: "Why Discord Falls Short for Guilds"
      },
      {
        type: "list",
        items: [
          "No structured application system - recruiting is chaos",
          "No attendance tracking - can't identify inactive members",
          "No DKP or loot management - need unreliable bots",
          "No event signups - raid organization is manual",
          "Messages disappear - important info gets lost",
          "Ranks are just colors - no meaningful progression"
        ]
      },
      {
        type: "heading",
        title: "GuildForger vs Discord"
      },
      {
        type: "comparison",
        comparison: [
          { us: "Structured application forms with approval workflows", them: "Discord: Unstructured recruitment via DMs" },
          { us: "Automatic attendance tracking and reports", them: "Discord: Manual tracking or unreliable bots" },
          { us: "Built-in DKP, EPGP, and loot council systems", them: "Discord: Third-party bots that break" },
          { us: "Event calendar with signups and role requirements", them: "Discord: Events lack signup features" },
          { us: "Permanent, organized content", them: "Discord: Messages lost in scroll" }
        ]
      },
      {
        type: "heading",
        title: "Use Both Together"
      },
      {
        type: "paragraph",
        content: "You don't have to choose. Keep Discord for voice chat during raids. Use GuildForger for recruitment, roster management, events, and engagement. They complement each other perfectly."
      }
    ],
    cta: {
      title: "Ready to Upgrade?",
      description: "Keep Discord for voice. Add GuildForger for organization."
    }
  },
  "guilded-alternative": {
    slug: "guilded-alternative",
    title: "Guilded Alternative - GuildForger for Serious Gaming Communities",
    description: "Looking for a Guilded alternative? GuildForger offers better recruitment tools, DKP systems, and guild management features for serious gaming communities.",
    keywords: ["guilded alternative", "guilded replacement", "guild platform", "gaming community platform"],
    content: [
      {
        type: "intro",
        content: "Guilded tried to be Discord with guild features, but it's been acquired and development has slowed. GuildForger focuses specifically on what gaming guilds need - serious management tools without the bloat."
      },
      {
        type: "heading",
        title: "GuildForger vs Guilded"
      },
      {
        type: "comparison",
        comparison: [
          { us: "Focused on guild management features", them: "Guilded: Trying to be another Discord" },
          { us: "Active development with guild-focused roadmap", them: "Guilded: Uncertain future after Roblox acquisition" },
          { us: "Advanced DKP and loot systems built-in", them: "Guilded: Basic or missing loot features" },
          { us: "Professional recruitment workflows", them: "Guilded: Limited application features" },
          { us: "Works alongside Discord for voice", them: "Guilded: Trying to replace Discord entirely" }
        ]
      }
    ],
    cta: {
      title: "Make the Switch",
      description: "GuildForger is built for guilds, not trying to be everything."
    }
  },
  "enjin-alternative": {
    slug: "enjin-alternative",
    title: "Enjin Alternative - Modern Guild Management with GuildForger",
    description: "Looking for an Enjin alternative? GuildForger offers modern guild websites, recruitment, DKP, and management tools without the outdated tech.",
    keywords: ["enjin alternative", "enjin replacement", "guild website", "guild management"],
    content: [
      {
        type: "intro",
        content: "Enjin served guilds for years, but it's showing its age. Outdated design, slow development, and clunky interfaces frustrate modern guilds. GuildForger provides modern guild management with clean design and active development."
      },
      {
        type: "heading",
        title: "GuildForger vs Enjin"
      },
      {
        type: "comparison",
        comparison: [
          { us: "Modern, responsive design", them: "Enjin: Outdated interfaces" },
          { us: "Active development with regular updates", them: "Enjin: Slow development, pivot to NFTs" },
          { us: "Simple, focused feature set", them: "Enjin: Bloated with unused features" },
          { us: "Built for 2024+ guild needs", them: "Enjin: Built for 2010s guild needs" },
          { us: "Clear, transparent pricing", them: "Enjin: Complex pricing tiers" }
        ]
      }
    ],
    cta: {
      title: "Modernize Your Guild",
      description: "GuildForger brings guild management into the modern era."
    }
  }
};

// Export combined content
export const allContent = {
  guides: Object.values(guides),
  useCases: Object.values(useCases),
  alternatives: Object.values(alternatives)
};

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
  "raid-roster-and-raid-calendar": {
    slug: "raid-roster-and-raid-calendar",
    title: "Raid Roster and Raid Calendar: How to Build and Run Both",
    description:
      "How to build a raid roster with a core group, backups and clear roles, and run a raid calendar that members check, confirm and turn up for.",
    keywords: [
      "raid calendar",
      "raid roster",
      "guild management",
      "raid roster management",
      "raid scheduling",
      "raid attendance",
      "guild leader"
    ],
    date: "2027-01-18",
    author: "GuildForger Team",
    content: [
      {
        type: "intro",
        content:
          "Raid night starts in ten minutes and you are counting names in three places: the spreadsheet, the chat channel and your own memory. Two members are unconfirmed, one backup was never told, and nobody is sure which tank is coming. A raid roster and a raid calendar fix this together. The roster says who is in. The calendar says when. This guide shows how to build both so that guild management takes less of your evening, not more."
      },
      {
        type: "heading",
        title: "Build the Raid Roster First"
      },
      {
        type: "paragraph",
        content:
          "A roster is a promise between the guild and its members. Those on it know they have a place. Those off it know what they need to do to get one. Without that, every raid night is a fresh argument."
      },
      {
        type: "paragraph",
        content:
          "Start with the numbers your content asks for. Write down how many members the raid needs, and how many of each role: tanks, healers and damage dealers, plus any special duties such as interrupts or utility. Then count who you have for each role."
      },
      {
        type: "list",
        items: [
          "Core group - The members who hold a fixed place. Aim for the size of the raid itself, and no more.",
          "Backups - Members ready to step in for any absence. Say you run with ten core members: three or four backups, covering every role, keep the raid safe from the usual gaps.",
          "Role cover - At least one backup for each critical role. A spare damage dealer does not help when your only healer is ill.",
          "Trial members - New members who raid with the group before a permanent place is decided. Tell them the length of the trial and what you will look at."
        ]
      },
      {
        type: "paragraph",
        content:
          "Decide who owns the roster. One officer, or a small raid team, should make the calls, and the guild should know who they are. When members can see who decides and why, they argue less."
      },
      {
        type: "paragraph",
        content:
          "Explain rotation before anyone asks. If backups never get a turn, they leave. Say how often a backup takes a place, whether for progress nights, for easier content, or when the core group has spare slots. Fair does not mean equal time for everyone. It means members know the rule and see it applied the same way."
      },
      {
        type: "paragraph",
        content:
          "Review the roster on a set day, for example once a month. Look at attendance, role balance and who wants a different place. A roster that only changes in a crisis changes in the worst mood."
      },
      {
        type: "heading",
        title: "Make Availability and Confirmation a Habit"
      },
      {
        type: "paragraph",
        content:
          "A roster on paper is a plan. Confirmation turns it into a raid. Build a small routine and repeat it every week, so members do it without thinking."
      },
      {
        type: "list",
        items: [
          "Open availability early - Ask for answers at the start of the week. Three answers are enough: in, out and maybe.",
          "Set a deadline for maybes - For example the evening before. After that, a maybe counts as an out, and a backup is called.",
          "Confirm the day before - Ask the core group to confirm once. A confirmed member has committed to being ready at the start time.",
          "Tell the backups early - Backups should know by the day before whether they are needed, not at the start of the evening.",
          "Post the final roster - One message, in one place, with names by role."
        ]
      },
      {
        type: "paragraph",
        content:
          "Keep the bar low. A one-tap answer gets more replies than a message that needs writing. Whatever tool you use, it should show the current answers at a glance, so you are not rebuilding the list by hand."
      },
      {
        type: "heading",
        title: "Run the Raid Calendar"
      },
      {
        type: "paragraph",
        content:
          "A raid calendar is the single place where members see the next raid, the time and their own status. It works only if members actually look at it. That comes down to a few rules."
      },
      {
        type: "list",
        items: [
          "Fixed nights - Put raids on the same evenings every week. Two reliable nights beat four shaky ones.",
          "One reference time - Choose one time zone, state it every time, and stick to it.",
          "Local time where possible - A good calendar shows each member their own local time. If yours does not, post the time in the two or three zones your members live in.",
          "One place to look - Decide where the calendar lives and point everything else at it. A second list in a second channel becomes a second version of the truth.",
          "Early notice of changes - If a raid moves or is cancelled, say so the moment you know, in the same place where members look."
        ]
      },
      {
        type: "paragraph",
        content:
          "Time zones, reminders and RSVPs have more detail than fits here. Our guide to scheduling guild events and raids covers them step by step."
      },
      {
        type: "link",
        content: "How to Schedule Guild Events and Raids People Show Up For",
        href: "/blog/schedule-guild-events-and-raids"
      },
      {
        type: "heading",
        title: "Handle No-Shows Fairly"
      },
      {
        type: "paragraph",
        content:
          "No-shows come with every roster. What matters is whether the guild can absorb them and whether members think the response is fair."
      },
      {
        type: "paragraph",
        content:
          "Separate notice from silence. A member who writes on Tuesday that Thursday is not possible has done the right thing, and a backup can be called in good time. A member who just does not appear has left nine others waiting. Your rule should treat the two differently, and say so."
      },
      {
        type: "paragraph",
        content:
          "Write the rule down before you need it. It should say how much notice is expected, what happens after repeated absences without notice, and who decides. Keep it to a few lines. Members accept a rule they read in advance far more easily than one invented after the fact."
      },
      {
        type: "paragraph",
        content:
          "Talk first. A member who drops out several times in a row may have a busy spell at work or a problem at home. A private and kind message often solves what a warning would make worse."
      },
      {
        type: "paragraph",
        content:
          "Hold officers to the same rule. Nothing damages trust like a roster where the leadership is exempt. And look after the bench: when a backup fills a gap at short notice, thank them in public and give them a fair turn next time."
      },
      {
        type: "paragraph",
        content:
          "How loot is shared is a separate question, and it shapes how members feel about showing up. If you want to look at it, start with our explainer on how DKP works and the fair alternatives."
      },
      {
        type: "link",
        content: "DKP Explained: How Dragon Kill Points Work and Fair Alternatives",
        href: "/blog/dkp-explained-fair-loot-alternatives"
      },
      {
        type: "heading",
        title: "A Simple Weekly Rhythm"
      },
      {
        type: "paragraph",
        content:
          "Put the parts together into one repeating week. This is an example for a guild with two raid nights, so adjust the days to yours."
      },
      {
        type: "list",
        items: [
          "Monday - Post the roster for the week and open availability on the raid calendar.",
          "Wednesday - Availability closes. Maybes settle. Call backups for any gap.",
          "Day before each raid - Ask for confirmation. Tell backups whether they are needed.",
          "Raid night - Everyone is ready at the start time. The roster lead makes the final call on any last-minute change.",
          "After the raid - Five minutes of review: what went well, what to fix, and who was absent with or without notice."
        ]
      },
      {
        type: "paragraph",
        content:
          "After two or three weeks the routine runs on its own. Members know what comes when, and you stop chasing answers."
      },
      {
        type: "heading",
        title: "Raid Roster and Raid Calendar Checklist"
      },
      {
        type: "list",
        items: [
          "The raid size and the number of members needed per role are written down.",
          "Core group and backups are named, with at least one backup for each critical role.",
          "One officer or small team owns the roster, and members know who.",
          "The rotation rule for backups is explained.",
          "Availability opens early in the week with three answers: in, out, maybe.",
          "Maybes settle by a fixed deadline.",
          "Confirmation happens the day before, and backups hear early.",
          "The raid calendar lives in one place, with one stated reference time.",
          "The no-show rule is written, short and applies to officers too.",
          "The roster is reviewed on a set day each month."
        ]
      },
      {
        type: "heading",
        title: "Frequently Asked Questions"
      },
      {
        type: "paragraph",
        content:
          "How many backups does a raid roster need? Enough to cover every critical role, and usually a few more than you expect. For a ten-member raid, three or four backups is a common starting point. Adjust after a month of real attendance."
      },
      {
        type: "paragraph",
        content:
          "Do I still need a spreadsheet if I have a raid calendar? Not if the calendar shows the roster and the answers. Two systems drift apart. Keep one as the source of truth and remove the other."
      },
      {
        type: "paragraph",
        content:
          "What should I do when a member keeps cancelling? Talk to them privately. The night may no longer suit them, or they may be overcommitted. A move to backup, with a clear way back to the core group, often keeps a good member in the guild."
      }
    ]
  },
  "schedule-guild-events-and-raids": {
    slug: "schedule-guild-events-and-raids",
    title: "How to Schedule Guild Events and Raids People Show Up For",
    description:
      "How to pick event times, handle time zones, run RSVPs and reminders, and set fair attendance rules so fewer members miss your guild events and raids.",
    keywords: [
      "guild event manager",
      "raid scheduling",
      "guild event scheduling",
      "guild time zones",
      "guild attendance policy",
      "raid attendance",
      "guild leader"
    ],
    date: "2026-12-30",
    author: "GuildForger Team",
    content: [
      {
        type: "intro",
        content:
          "A raid night with two missing members is worse than one that never happened. Everyone who showed up waits, the group content cannot start, and the next event feels a little less worth attending. If you lead a guild or run raids, scheduling is the quiet job that decides whether your events happen at all. This guide covers how to pick times, handle time zones, run RSVPs, send reminders and set attendance rules that members accept as fair."
      },
      {
        type: "heading",
        title: "Why Members Miss Events"
      },
      {
        type: "paragraph",
        content:
          "Before you change anything, find out why people are missing. Most no-shows fall into a few groups, and each one needs a different fix."
      },
      {
        type: "list",
        items: [
          "They did not know - The event was announced once, in a channel they do not read, or at a time they converted wrongly.",
          "They forgot - Life got in the way between the announcement and the start.",
          "The time does not fit - The slot suits half the roster and is impossible for the rest.",
          "Nothing was at stake - Nobody noticed they were absent, so staying home cost nothing.",
          "They burned out - Too many events, too close together, with too much expected of everyone."
        ]
      },
      {
        type: "paragraph",
        content:
          "Ask five or six of your regular members which one sounds like them. A short, friendly conversation will tell you more than any rule you could invent."
      },
      {
        type: "heading",
        title: "Pick a Regular Rhythm"
      },
      {
        type: "paragraph",
        content:
          "The most reliable way to reduce no-shows is to make events predictable. When raid night is always the same evening at the same time, members plan their week around it. When it moves every week, each event is a fresh negotiation and some people drop out of it."
      },
      {
        type: "paragraph",
        content:
          "Start with fewer fixed slots than you think you need. Two reliable nights beat four shaky ones. You can always add an extra event when the core ones are healthy, and an extra event that is clearly optional causes much less friction than a fourth mandatory night."
      },
      {
        type: "paragraph",
        content:
          "Keep the length clear too: say when the event ends and whether people can leave early."
      },
      {
        type: "paragraph",
        content:
          "Choose the slot with data, not guesses. Ask members which evenings they can usually play, count the answers, and pick the slot that fits the most of your core group. Then tell everyone the reasoning, including the members the slot does not suit. People accept a time more easily when they can see it was chosen fairly."
      },
      {
        type: "heading",
        title: "Handle Time Zones Without Confusion"
      },
      {
        type: "paragraph",
        content:
          "Time zones are a common reason for missed events. A guild with members in several regions will always have someone converting times in their head, and sooner or later someone gets it wrong, especially when clocks change in one region and not another."
      },
      {
        type: "paragraph",
        content:
          "Use one reference time for the whole guild. Pick a single zone, state it every time, and never post an event without it. Many guilds use the zone of the game's servers, or the zone where most of the officers live. The choice matters less than sticking to it."
      },
      {
        type: "paragraph",
        content:
          "Then help members see their own local time. Where your tools show events in each member's local time, use that. Where they do not, post the time in two or three of the zones your members actually live in, or point to a time converter in your pinned message. Do not make anyone calculate."
      },
      {
        type: "paragraph",
        content:
          "Watch for clock changes. Daylight saving starts and ends on different dates in different parts of the world, so a fixed evening in one zone can shift by an hour for members in another. Mention it a week ahead whenever a change is coming, and tell members which time stays fixed."
      },
      {
        type: "paragraph",
        content:
          "If your members are spread too widely for one slot, run two. A second event at a different hour, led by a different officer, keeps members from being shut out."
      },
      {
        type: "heading",
        title: "Use RSVPs and Reserves"
      },
      {
        type: "paragraph",
        content:
          "An RSVP turns a vague plan into a commitment. When a member says yes in writing, they are more likely to turn up than when they were simply told the date. It also gives you something you cannot get any other way: a head count before the event, while you can still do something about it."
      },
      {
        type: "paragraph",
        content:
          "Keep RSVPs simple. Three answers are enough: coming, not coming, and maybe. Ask the maybes to settle on yes or no by a set time, for example a day before the event."
      },
      {
        type: "paragraph",
        content:
          "Open RSVPs early and close them at a clear point. Closing gives you time to fix problems. If your raid needs a minimum number of people and the list is short at closing time, you can recruit stand-ins, change the plan or move the event, instead of finding out when everyone is already waiting."
      },
      {
        type: "paragraph",
        content:
          "Name reserves. A reserve is a member who is not guaranteed a place but is ready to fill one. They are your insurance against last-minute gaps, and they should be treated well: tell them early that they are on the list, give them a fair turn in the main group over time, and thank them when they step in."
      },
      {
        type: "heading",
        title: "Send Reminders That Work"
      },
      {
        type: "paragraph",
        content:
          "Even committed members forget. Reminders are not nagging; they are part of the service a guild offers. Two are usually enough: one a day or two before, and one shortly before the start."
      },
      {
        type: "list",
        items: [
          "The day before - Date, time in the reference zone, what you will do and what to bring or prepare.",
          "Shortly before the start - A short nudge with where to meet. Keep it to one line.",
          "After a no-answer - A private message to anyone who answered maybe and never confirmed."
        ]
      },
      {
        type: "paragraph",
        content:
          "Send reminders where members actually look. If most of your guild answers in one channel, use that one. A reminder buried in a channel nobody reads is the same as no reminder."
      },
      {
        type: "heading",
        title: "Set Attendance Rules That Are Fair"
      },
      {
        type: "paragraph",
        content:
          "Some attendance expectation is reasonable. A raid team needs people who show up, and members who carry that load deserve to know others will too. But rules that feel arbitrary or harsh drive away exactly the members you want to keep."
      },
      {
        type: "paragraph",
        content:
          "Write the rules down and keep them short. A fair attendance rule answers four questions: what counts as being present, how much notice is expected for an absence, what happens after repeated no-shows, and who decides. When members know the answers in advance, enforcing them feels like keeping a promise, not punishing someone."
      },
      {
        type: "paragraph",
        content:
          "Distinguish between telling you and not telling you. A member who says on Tuesday that they cannot make Thursday has done their part. A member who simply disappears has not. Treat the two differently, and say so in your rules."
      },
      {
        type: "paragraph",
        content:
          "Apply rules the same way to everyone, including officers. Nothing erodes trust faster than an exception for friends. If you need flexibility, build it into the rule itself, for example by allowing a set number of absences with notice."
      },
      {
        type: "paragraph",
        content:
          "Talk before you act. A member who misses several events in a row may be having a hard time with work, health or something at home. A private, kind message first usually settles the matter better than a warning."
      },
      {
        type: "heading",
        title: "Handle Last-Minute Cancellations"
      },
      {
        type: "paragraph",
        content:
          "Some cancellations are unavoidable. What matters is whether you can absorb them. Decide in advance what you do when the group is short on the day."
      },
      {
        type: "list",
        items: [
          "Call the reserves - Ask them in the order you agreed, with a short deadline to answer.",
          "Change the content - If you are one or two short, run something smaller instead of cancelling the evening.",
          "Postpone early - If you will clearly not make it, say so quickly. Cancelling thirty minutes before the start respects everyone's time more than waiting until the hour has passed.",
          "Say thank you - Thank those who gave notice, so telling you early becomes the normal thing to do."
        ]
      },
      {
        type: "paragraph",
        content:
          "Tell members plainly that a message at the last minute is better than silence."
      },
      {
        type: "heading",
        title: "Review What Worked"
      },
      {
        type: "paragraph",
        content:
          "Scheduling is never finished. Every month or so, look back at your last handful of events with a few simple questions: how many people said yes, how many arrived on time, which slots filled best, and which reminders got answers."
      },
      {
        type: "paragraph",
        content:
          "Ask the members too. A two-question check-in, such as whether the time still suits them and whether the pace is right, shows you problems before they turn into departures."
      },
      {
        type: "heading",
        title: "Frequently Asked Questions"
      },
      {
        type: "paragraph",
        content:
          "How far ahead should I announce an event? Regular events should already be on the calendar. For one-off events, give at least a week where you can, and longer when members live in many time zones."
      },
      {
        type: "paragraph",
        content:
          "How do I schedule across very different time zones? Pick one reference time, show local times where you can, and consider running two slots so that no region is permanently left out."
      },
      {
        type: "paragraph",
        content:
          "Should I punish no-shows? Start with a conversation. Use consequences only for repeated, unannounced absences, and make sure the rule was written down before you apply it."
      },
      {
        type: "paragraph",
        content:
          "What if the same few members always cancel? Talk to them privately. The slot may not suit them, or they may be overcommitted. Sometimes the right answer is a lighter role, such as reserve."
      },
      {
        type: "heading",
        title: "Where to Go From Here"
      },
      {
        type: "paragraph",
        content:
          "Pick one change for this month: a fixed weekly slot, a reference time on every post, or a reminder the day before. Run it for a few weeks, look at who turned up, and adjust."
      }
    ]
  },
  "esports-team-management-guide": {
    slug: "esports-team-management-guide",
    title: "Esports Team Management: A Guide for Captains and Managers",
    description:
      "Esports team management in practice: who does what, how to run practice, how to communicate, and how to keep a team together through conflict and burnout.",
    keywords: [
      "esports team management",
      "esports team captain",
      "esports manager",
      "team practice schedule",
      "team communication",
      "esports roles",
      "team burnout"
    ],
    date: "2026-12-23",
    author: "GuildForger Team",
    content: [
      {
        type: "intro",
        content:
          "A team with strong mechanics can still lose to a team that is simply better run. Practice starts on time, everyone knows their job, and problems get raised before they grow. If you are a captain or a manager, that work is yours. This guide covers how to split responsibilities, plan a week, set communication rules, handle conflict and burnout, and bring in new members."
      },
      {
        type: "heading",
        title: "Captain vs Manager: Who Does What"
      },
      {
        type: "paragraph",
        content:
          "Small teams often have one person doing both jobs, and that is where things get muddy. The two jobs are different, even if one person holds both for a while."
      },
      {
        type: "list",
        items: [
          "The captain owns the game. They lead in matches, make the calls under pressure, run the tactical side of practice and set the standard for how the team plays.",
          "The manager owns the team around the game. They handle the schedule, scrim and match logistics, attendance, contact with other teams and organizers, and the paperwork that nobody enjoys.",
          "When there is only one of you, write down which hat you are wearing. A decision about who plays a map is a captain decision. A decision about moving practice to Thursday is a manager decision. Keeping them apart makes it easier to explain your choices."
        ]
      },
      {
        type: "heading",
        title: "Roles and Delegation"
      },
      {
        type: "paragraph",
        content:
          "You do not need a large staff. You do need every job to have a name next to it. Common roles on competitive teams:"
      },
      {
        type: "list",
        items: [
          "Coach: builds the practice plan, gives feedback and helps each member improve. Often stands outside the active roster.",
          "Analyst: watches recordings of your matches and of opponents, and turns them into a short list of things to change.",
          "In-game leader or caller: makes the live calls. This is often the captain, but it does not have to be.",
          "Substitutes: members who know the team's systems well enough to step in. Treat them as part of the team, not as a waiting room.",
          "Scheduler or admin: keeps the calendar and sends reminders. Usually the manager, but it is a good job to hand to a reliable member."
        ]
      },
      {
        type: "paragraph",
        content:
          "Delegate whole jobs, not scraps of tasks. 'You own the scrim calendar' works better than 'can you check if anyone is free on Tuesday'. Agree what done looks like, and check in on it once a week rather than hovering."
      },
      {
        type: "heading",
        title: "A Weekly Rhythm: Practice, Review, Rest"
      },
      {
        type: "paragraph",
        content:
          "A steady week beats a heroic one. Teams that practice at the same times each week, and know what each session is for, waste less energy on logistics. A simple pattern:"
      },
      {
        type: "list",
        items: [
          "Focused practice sessions: one clear goal each, such as a specific strategy, a map, or a situation that has been costing you rounds. Say the goal at the start.",
          "Scrims or matches: use them to test what you practiced, not as a replacement for practice.",
          "A review session: go through recordings of the week's matches together. Pick two or three moments and discuss them. More than that and nothing sticks.",
          "At least one day off: no practice, no review, no team chat about the game. Put it in the schedule so nobody feels guilty for taking it."
        ]
      },
      {
        type: "paragraph",
        content:
          "Fix the week first, then adjust as you learn. If your team plays a season with set match days, build the rest of the week around them."
      },
      {
        type: "heading",
        title: "Communication Rules In and Out of Matches"
      },
      {
        type: "paragraph",
        content:
          "In a match, communication should be short and consistent. Agree a few things in advance and write them down:"
      },
      {
        type: "list",
        items: [
          "Who makes the calls, and who can interrupt them.",
          "The words you use for the same situation, so nobody has to guess.",
          "A rule for after a mistake: note it, move on, discuss it in review. Nobody gets blamed while the match is still being played."
        ]
      },
      {
        type: "paragraph",
        content:
          "Outside matches, the problem is usually the opposite: too many places and too many messages. Pick one place for schedule changes and announcements, one for casual chat and one for match-day coordination. Agree how fast people should reply to availability questions. If an announcement can be missed, it will be, so keep important ones in one pinned spot."
      },
      {
        type: "heading",
        title: "Scheduling Across Time Zones"
      },
      {
        type: "paragraph",
        content:
          "Online teams often span several time zones, and schedules slip when nobody is sure what 8 PM means. Share times with a time zone attached, or in one agreed reference time. Remember that clocks change on different dates in different countries, so a practice that was fine last month may shift for some members."
      },
      {
        type: "paragraph",
        content:
          "Ask each member for the hours they can reliably commit to, then look for the overlap. Build your fixed sessions inside it. Be honest about school, work and sleep: a schedule that only works if everyone gives up sleep will break within weeks. Where members are young, keep late sessions off the table and make sure sessions end at times that suit their families."
      },
      {
        type: "heading",
        title: "Handling Conflict"
      },
      {
        type: "paragraph",
        content:
          "Every team has disagreements. What matters is whether they get dealt with. A few habits help:"
      },
      {
        type: "list",
        items: [
          "Talk to people early and in private, before a small annoyance becomes a team-wide problem.",
          "Describe what happened and what you need, not what kind of person someone is. 'You were late to the last three sessions and we started short' is easier to hear than 'you do not care'.",
          "Listen to the other side before you decide.",
          "Write down your team's expectations for attendance, conduct and respect, so you are pointing to an agreement and not to your opinion.",
          "If two members cannot work things out, step in as a neutral third party, or ask someone outside the dispute to help."
        ]
      },
      {
        type: "heading",
        title: "Spotting and Preventing Burnout"
      },
      {
        type: "paragraph",
        content:
          "Burnout rarely announces itself. It looks like missed sessions, flat energy in practice, short replies in chat or a member who used to joke around going quiet. Treat those signs as information, not as a lack of effort."
      },
      {
        type: "list",
        items: [
          "Protect rest days and holidays in the schedule.",
          "Vary practice so it does not feel like the same day repeated.",
          "Ask how people are doing as a regular check-in, not only after a bad result.",
          "Make it easy to say 'I need a week off' without being judged for it.",
          "Remember that people have lives beyond the team. Exams, jobs and family come first, and a good team makes room for that."
        ]
      },
      {
        type: "heading",
        title: "Recruiting and Trialling New Members"
      },
      {
        type: "paragraph",
        content:
          "Skill is part of the picture, but a good fit also depends on availability, attitude and how someone takes feedback. Decide what you need before you look: a role, the hours, and the kind of team culture you want. Our recruitment guide covers where to find people and how to write a post that attracts the right ones."
      },
      {
        type: "link",
        content: "How to Recruit Members for Your Gaming Guild",
        href: "/blog/how-to-recruit-guild-members"
      },
      {
        type: "paragraph",
        content:
          "For a trial, agree the length and what you will assess before it begins. Include time in practice and at least one review session, so you see how the person handles feedback. Tell them how the decision will be made and when they will hear back. Whatever the answer, give clear feedback. Ask for a parent or guardian's agreement before involving anyone under 18."
      },
      {
        type: "heading",
        title: "Simple Ways to Track Progress"
      },
      {
        type: "paragraph",
        content:
          "You do not need a dashboard. A shared document or spreadsheet is enough if you keep it up to date. Track a small number of things that connect to your goals:"
      },
      {
        type: "list",
        items: [
          "Attendance at practice and matches.",
          "Results of scrims and matches, with a note on what you tried.",
          "One or two improvement goals per member, reviewed every few weeks.",
          "The list of things from review that you agreed to change, and whether you did."
        ]
      },
      {
        type: "paragraph",
        content:
          "Review the numbers together, and treat them as a conversation starter rather than a verdict on any one member."
      },
      {
        type: "heading",
        title: "FAQ"
      },
      {
        type: "heading",
        title: "Do we need both a captain and a manager?"
      },
      {
        type: "paragraph",
        content:
          "Not always. Many small teams have one person doing both. It helps to split the jobs once the team has regular matches, because match preparation and team logistics both need attention at the same time."
      },
      {
        type: "heading",
        title: "How often should a team practice?"
      },
      {
        type: "paragraph",
        content:
          "It depends on your members' availability and your goals. Pick a schedule that the whole team can keep for months, include rest days, and add sessions only when the team asks for more."
      },
      {
        type: "heading",
        title: "What should we do when a member keeps missing sessions?"
      },
      {
        type: "paragraph",
        content:
          "Talk to them privately first. Find out whether something changed in their life, check the expectation you agreed, and adjust the schedule or their role if that is possible. If nothing changes, a clear conversation about whether the team is the right fit is kinder than letting it drag on."
      }
    ]
  },
  "guild-management-guide": {
    slug: "guild-management-guide",
    title: "Guild Management: Roles, Tools and Routines",
    description:
      "How to manage a gaming guild: leadership roles, recruitment, event scheduling, loot rules and the tools that keep members engaged.",
    keywords: [
      "guild management",
      "guild management software",
      "how to manage a guild",
      "guild leader",
      "guild officers",
      "guild rules",
      "guild schedule",
      "gaming guild"
    ],
    date: "2026-12-14",
    author: "GuildForger Team",
    content: [
      {
        type: "intro",
        content:
          "A guild of ten runs on goodwill. A guild of fifty runs on structure. Guild management is the work of turning a group of friends into a team that still functions when the leader is asleep, on holiday or tired of answering the same question. This guide covers the roles you need, the routines that keep a week predictable, the rules worth writing down and what to ask of the tools you use."
      },
      {
        type: "heading",
        title: "What Guild Management Covers"
      },
      {
        type: "paragraph",
        content:
          "Guild management is not one job. It is five, and most leaders do all of them until something breaks:"
      },
      {
        type: "list",
        items: [
          "People - recruiting, welcoming and keeping members",
          "Schedule - raids, events and the rhythm of the week",
          "Rules - loot, attendance and conduct, written down and applied the same way to everyone",
          "Information - guides, announcements and decisions that members can find again",
          "Culture - the reason people log in when there is nothing to clear"
        ]
      },
      {
        type: "paragraph",
        content:
          "Growing pains usually show up as one of these five slipping. Naming them helps you see which one is failing, and who could own it instead of you."
      },
      {
        type: "heading",
        title: "Roles and Delegation"
      },
      {
        type: "paragraph",
        content:
          "The most common mistake in a growing guild is a leader who holds every role. Decisions queue up, officers wait for permission and members get slow answers. Give each job a name and an owner."
      },
      {
        type: "heading",
        title: "The Guild Leader"
      },
      {
        type: "paragraph",
        content:
          "The leader sets direction: what kind of guild this is, how serious, how social. The leader settles disputes that officers cannot and makes the call on rules. The leader should not be the person who schedules every raid or answers every application. If you are still doing both, delegation is your first fix."
      },
      {
        type: "heading",
        title: "Officers"
      },
      {
        type: "paragraph",
        content:
          "Officers carry the daily load. Pick people for reliability and temperament, not for gear or rank. An officer who is calm when a member is angry is worth more than one who tops the meters. Agree what officers may decide alone (invites, minor warnings, rescheduling) and what goes to the leader (removals, rule changes). Our guild officer guide goes deeper on this."
      },
      {
        type: "heading",
        title: "Recruiters"
      },
      {
        type: "paragraph",
        content:
          "Recruitment is a standing job, not an emergency. One or two people who write the posts, read the applications and run the first conversation keep the roster healthy without drama. They also protect the guild: they know what the guild needs and can say no politely. See our guide on how to recruit members for your gaming guild for the full process."
      },
      {
        type: "heading",
        title: "Raid and Activity Leads"
      },
      {
        type: "paragraph",
        content:
          "Whoever leads the group content owns that content: the roster for the night, the strategy, the start time. Splitting this from the officer role lets a good raid lead focus on the raid without also handling every member question. Smaller activities, such as social nights or alt runs, can have their own volunteer organisers, which also gives newer members a way to contribute."
      },
      {
        type: "heading",
        title: "Routines That Keep a Guild Predictable"
      },
      {
        type: "paragraph",
        content:
          "Members stay when they know what to expect. A routine does that without needing anyone to push."
      },
      {
        type: "heading",
        title: "A Simple Weekly Schedule"
      },
      {
        type: "list",
        items: [
          "Fixed raid or event nights, posted in the same place every week",
          "One announcement day, so members know when to look for news",
          "A set point in the week when the next week's roster is confirmed",
          "One social slot that has nothing to do with progression"
        ]
      },
      {
        type: "paragraph",
        content:
          "If your members live in different time zones, post every time with its zone, or use a calendar that converts for each reader. Confusion about start times costs more raid nights than most leaders expect."
      },
      {
        type: "heading",
        title: "Meeting Cadence"
      },
      {
        type: "paragraph",
        content:
          "Officers need a regular, short check-in: who is joining, who is struggling, what is coming. Keep it to the same slot each week and the same few questions. Once a month or once a season, hold a wider conversation with the whole guild about what is working. Write down what was decided and where members can read it, so absent members do not have to ask."
      },
      {
        type: "heading",
        title: "Rules: Loot, Attendance and Conduct"
      },
      {
        type: "paragraph",
        content:
          "Rules do not make a guild cold. Unwritten rules make it unfair, because they get applied differently to different people. Write down three things and keep each one short."
      },
      {
        type: "list",
        items: [
          "Loot - how items are distributed (council, rolls or a points system) and who can change the method",
          "Attendance - what counts as showing up, how to give notice and what happens after repeated no-shows",
          "Conduct - how members treat each other, what is not acceptable and what officers do when it happens"
        ]
      },
      {
        type: "paragraph",
        content:
          "Announce rule changes before they apply, not after the first argument. If you use a points-based loot system, explain it with a worked example. Members accept a system they understand even when it does not favour them."
      },
      {
        type: "heading",
        title: "Handling Conflict Before It Spreads"
      },
      {
        type: "paragraph",
        content:
          "Every guild has disputes: a loot decision that felt unfair, a member who keeps arriving late, two officers who disagree. What matters is that members can see there is a process. Ask people to raise a problem with an officer first, not in the main channel. Hear both sides, check the written rule and decide quickly. If the rule was unclear, fix the rule and say so openly."
      },
      {
        type: "paragraph",
        content:
          "Keep warnings private and decisions consistent. A member who is removed should know exactly which rule was involved, and the officers should be able to say the same thing in the same words. When officers disagree, they settle it among themselves and present one answer to the guild. A leader who backs the officers in public and corrects them in private keeps both the team and the guild's trust."
      },
      {
        type: "heading",
        title: "Guild Management Software: What Your Tools Must Do"
      },
      {
        type: "paragraph",
        content:
          "Most guilds begin with a chat server and a spreadsheet. That works until the guild is large enough that nobody can find anything. Whatever you use for guild management software - a forum, a website, a calendar or a mix - test it against this checklist:"
      },
      {
        type: "list",
        items: [
          "Home for information: guides, rules and announcements stay findable after the chat has scrolled on",
          "Calendar: events show in each member's own time zone, and members can say whether they are coming",
          "Roles and permissions: officers can do their jobs without holding the leader's full access",
          "Applications: new applicants go through one visible process, not through private messages",
          "Records: loot, attendance and decisions are kept somewhere officers can check them",
          "Member profiles: you can see who plays what and when they are usually available",
          "Low effort: if officers dislike using it, the information will not be kept up"
        ]
      },
      {
        type: "paragraph",
        content:
          "Voice chat and a dedicated guild site do different jobs, and many guilds use both. Chat is for the moment. A site is for what needs to still be there next month."
      },
      {
        type: "heading",
        title: "Scaling Pains and How to Handle Them"
      },
      {
        type: "list",
        items: [
          "Everything goes through the leader - hand over named responsibilities and stop answering questions that an officer can answer",
          "New members feel lost - give each one a welcome step and a first contact person",
          "Cliques form - mix groups on social nights and rotate who leads smaller activities",
          "Burnout in officers - share the load, set time off and thank people in public",
          "Old rules no longer fit - review them once a season and drop the ones nobody follows"
        ]
      },
      {
        type: "heading",
        title: "Frequently Asked Questions"
      },
      {
        type: "heading",
        title: "How many officers does a guild need?"
      },
      {
        type: "paragraph",
        content:
          "There is no fixed number. A common starting point is one officer for every handful of active members, with at least one who covers each main time zone. Add officers when the same people are overloaded, not before."
      },
      {
        type: "heading",
        title: "How often should a guild hold meetings?"
      },
      {
        type: "paragraph",
        content:
          "A short weekly check-in for officers and a wider guild conversation once a month or once a season is enough for most guilds. Consistency matters more than length."
      },
      {
        type: "heading",
        title: "What should a guild write down?"
      },
      {
        type: "paragraph",
        content:
          "Start with loot rules, attendance expectations and conduct. Add the application process and officer responsibilities next. Short and clear beats long and complete."
      },
      {
        type: "heading",
        title: "When does a guild need more than a chat server?"
      },
      {
        type: "paragraph",
        content:
          "When members ask the same questions again and again, when a schedule lives in several places or when decisions get lost in scrollback. Those are signs that information needs a permanent home."
      },
      {
        type: "heading",
        title: "Keep Building"
      },
      {
        type: "paragraph",
        content:
          "Good guild management is mostly small habits repeated: clear roles, a steady week, rules that are written down. Pick the one that is hurting most today and fix that first. For the officer side, see the guild officer guide."
      },
      {
        type: "link",
        content: "Read the guild officer guide",
        href: "/blog/guild-officer-guide"
      }
    ]
  },
  "how-to-recruit-guild-members": {
    slug: "how-to-recruit-guild-members",
    title: "How to Recruit Members for Your Gaming Guild",
    description:
      "Where to find guild members, what to put in a recruitment post and how to keep new members past week one. A practical guide for guild leaders.",
    keywords: [
      "guild recruitment",
      "recruit guild members",
      "guild recruitment post",
      "guild application questions",
      "guild onboarding",
      "gaming guild",
      "guild leader"
    ],
    date: "2026-12-07",
    author: "GuildForger Team",
    content: [
      {
        type: "intro",
        content:
          "Most guilds do not struggle to find people. They struggle to find the right people and keep them past the first week. If you want to recruit guild members who stay, the work starts before you write a single post: you need to know who you are looking for and say so plainly. This guide walks through where to look, what to write, how to screen and how to welcome new members."
      },
      {
        type: "heading",
        title: "Why Guild Recruitment Fails"
      },
      {
        type: "paragraph",
        content:
          "Most failed recruits come down to one thing: mismatched expectations. The new member thought the guild was relaxed, and the officers expected three raid nights a week. Or the leader wanted a social group and the recruit wanted a competitive team."
      },
      {
        type: "paragraph",
        content:
          "Nobody lied. Nobody said enough. Every step below is a way to put expectations on the table early, while it is still easy for both sides to say 'this is not a fit'."
      },
      {
        type: "heading",
        title: "Step 1: Decide Who You Want"
      },
      {
        type: "paragraph",
        content:
          "Write a short profile before you recruit. Keep it to three things, and be honest about each:"
      },
      {
        type: "list",
        items: [
          "Playtime - Which days and hours does the guild play together? What do you expect from a member in a normal week?",
          "Goals - Are you clearing hard content, climbing a ladder, finishing quests at a relaxed pace, or mostly hanging out?",
          "Tone - Is the chat jokey, serious, quiet? Is voice chat expected? Is there a minimum age or a language requirement?"
        ]
      },
      {
        type: "paragraph",
        content:
          "Separate must-haves from nice-to-haves. 'Can attend our raid nights' is a must-have. 'Has a particular class' is often a nice-to-have. A short list of must-haves makes decisions faster and keeps you from turning away good people."
      },
      {
        type: "heading",
        title: "Step 2: Choose Where to Post"
      },
      {
        type: "paragraph",
        content:
          "Go where people who want what you offer are already looking. Try a few places and note which ones bring in good applications. Do not judge a channel by volume alone."
      },
      {
        type: "list",
        items: [
          "Game forums and official recruitment boards - Many games have a dedicated section for guild ads. Read its posting rules first.",
          "Community servers and chat groups - Look for groups built around finding teammates for your game, and follow their rules for ads.",
          "In-game chat - Useful when it is allowed, but people see it for a few seconds. Keep it short and point to a longer post.",
          "Your own members - Ask them to bring a friend they would happily play with. Referred recruits tend to know what they are joining.",
          "Your own guild site - A page that explains who you are and how to apply gives every ad somewhere to point. It also lets candidates read about you before they contact an officer."
        ]
      },
      {
        type: "heading",
        title: "Step 3: Write a Recruitment Post That Filters"
      },
      {
        type: "paragraph",
        content:
          "A good recruitment post does not try to appeal to everyone. It helps the right people say 'that is us' and the wrong people move on. Short, specific and honest beats long and flashy."
      },
      {
        type: "paragraph",
        content:
          "Here is a fill-in structure you can copy. Replace the brackets with your own details."
      },
      {
        type: "list",
        items: [
          "Headline - [Guild name] is recruiting [roles or types of member] for [game or activity].",
          "Who we are - Two sentences on the guild: how long it has existed, what you play, the general mood.",
          "When we play - [Days and times, with time zone]. Say which events are required and which are optional.",
          "What we are working on - [Current goals, for example a progression target, a season, a tournament, or relaxed play].",
          "Who we want - [Your must-haves from Step 1], in plain words.",
          "What we offer - What members actually get: a regular group, help with gear or builds, events, a friendly voice channel. Only list what is true today.",
          "How to apply - One clear next step: a form, a message to a named officer, or a thread. Say when applicants can expect a reply."
        ]
      },
      {
        type: "paragraph",
        content:
          "Keep the post updated. If you have filled your tank slots, say so. An out-of-date ad wastes the time of everyone who answers it."
      },
      {
        type: "heading",
        title: "Step 4: Screen With a Few Good Questions"
      },
      {
        type: "paragraph",
        content:
          "An application does not need to be long. Five to eight questions is plenty. Ask what you need to know to make a decision, and nothing more."
      },
      {
        type: "list",
        items: [
          "What do you play, and what do you want from it right now?",
          "What days and times can you usually play, and in which time zone?",
          "What guilds or groups have you been in before, and what made you leave?",
          "What do you enjoy most: progression, competition, socialising, or helping others?",
          "What is one thing you want from a guild that you did not get elsewhere?",
          "Is there anything we should know about your schedule or play style?"
        ]
      },
      {
        type: "paragraph",
        content:
          "The answers matter, and so does how people write them. Careful, honest answers tell you more than a perfect resume. Ask for nothing personal: an in-game name and play habits are enough. Never ask for real names, addresses or anything private, and be careful with applicants who may be under 18."
      },
      {
        type: "paragraph",
        content:
          "If you can, follow the form with a short voice or text chat. Ten relaxed minutes show you whether someone will fit the tone of the group, which a form cannot."
      },
      {
        type: "heading",
        title: "Step 5: Use a Trial Period"
      },
      {
        type: "paragraph",
        content:
          "A trial takes pressure off everyone. The new member can leave without awkwardness and you can end it without a fight. Agree on three things at the start: how long it lasts, what you will look at (turning up, attitude, willingness to learn) and who will give feedback at the end."
      },
      {
        type: "paragraph",
        content:
          "Give a clear answer when the trial ends. Silence is the fastest way to lose a good recruit."
      },
      {
        type: "heading",
        title: "Step 6: Onboard in the First Week"
      },
      {
        type: "paragraph",
        content:
          "The first week decides whether a new member stays. Do not leave them to work it out alone."
      },
      {
        type: "list",
        items: [
          "Welcome them where the guild can see it, and have one officer be their first contact.",
          "Send a short 'how we do things' note: rules, schedule, how events are announced, who to ask.",
          "Invite them to one activity in the first few days, ideally something small and friendly.",
          "Introduce them to two or three current members with similar interests.",
          "Check in after the first week and ask what is unclear or missing."
        ]
      },
      {
        type: "heading",
        title: "Step 7: Keep Members Once They Are In"
      },
      {
        type: "paragraph",
        content:
          "Every member who leaves is another recruitment need, so retention is recruitment. Three habits help most:"
      },
      {
        type: "list",
        items: [
          "Roles - Give members something to own, such as organising an event, welcoming newcomers or keeping the schedule. People stay where they matter.",
          "Events - A regular rhythm of activities, including some that are not about progression, gives members a reason to log in.",
          "Recognition - Thank people in public for specific things. Small, honest thanks cost nothing and are remembered."
        ]
      },
      {
        type: "paragraph",
        content:
          "For more on this, see our posts on guild engagement strategies and on the guild officer role."
      },
      {
        type: "heading",
        title: "Common Recruitment Mistakes"
      },
      {
        type: "list",
        items: [
          "Recruiting in a panic - Filling slots fast after a few departures usually means taking people who do not fit.",
          "Hiding the hard parts - If raid nights are mandatory, say so in the ad, not after the invite.",
          "Slow replies - Good applicants often apply in several places. A reply within a day or two keeps you in the running.",
          "Leaving newcomers alone - No welcome and no first contact means many leave quietly.",
          "Judging only on skill - A pleasant member who turns up is often worth more than a skilled one who creates friction.",
          "Never updating the ad - Old posts bring the wrong applicants and reflect badly on the guild."
        ]
      },
      {
        type: "heading",
        title: "Frequently Asked Questions"
      },
      {
        type: "paragraph",
        content:
          "How many members does a guild need? It depends on what you do. Your game's group content sets the minimum number of people who can play together, and you will need more than that to cover days when some are away. Many guilds do better with a smaller group that turns up than a large roster that does not."
      },
      {
        type: "paragraph",
        content:
          "How long should a trial period last? Long enough to see a new member in a few normal weeks of guild life, and short enough that nobody feels stuck. Agree the length in advance and stick to it."
      },
      {
        type: "paragraph",
        content:
          "Should I recruit friends of current members? Often yes. They arrive knowing someone and usually understand what the guild is. They still go through the same application and trial as everyone else, so the process stays fair."
      },
      {
        type: "paragraph",
        content:
          "What if a new member is not a fit? Say so kindly and soon, thank them for their time, and keep the door open if it is only a matter of timing. Be specific about the reason; vague answers cause more hurt than honest ones."
      },
      {
        type: "heading",
        title: "Where to Go From Here"
      },
      {
        type: "paragraph",
        content:
          "Start small: write your one-paragraph profile, post in one or two places and answer every applicant promptly. Adjust after your first few recruits."
      },
      {
        type: "link",
        content: "See how GuildForger works",
        href: "https://guildforger.online"
      }
    ]
  },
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
    title: "MMO Guilds: Raids, Patches and Keeping Members Through Farm Content",
    description:
      "What sets an MMO guild apart: timezone-aware raid nights, patch-day planning and ways to keep members engaged once progression slows.",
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
          { title: "Event Calendar", description: "Raid scheduling with timezone conversion and RSVP tracking" },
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
      },
      {
        type: "link",
        content: "Guild management: roles, tools and routines",
        href: "/blog/guild-management-guide"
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
    title: "Guild Applications and Retention: Evaluate Candidates, Keep Members",
    description:
      "How to evaluate guild applications, run a trial period and keep the members you accept. A guide for officers who review candidates and care about retention.",
    keywords: [
      "guild recruitment",
      "recruiting members",
      "guild applications",
      "member retention",
      "quality recruitment",
      "guild growth"
    ],
    date: "2026-12-08",
    author: "GuildForger Team",
    content: [
      {
        type: "intro",
        content:
          "Accepting members makes or breaks guilds. Accept too fast and you dilute culture. Accept too slowly and you stagnate. This guide covers the two steps after a candidate shows interest: evaluating the application and keeping the member once they join."
      },
      {
        type: "heading",
        title: "Define What You're Looking For"
      },
      {
        type: "paragraph",
        content:
          "Before you recruit, know what you need. Skill level? Availability? Personality? Role/class? Be specific about requirements versus nice-to-haves. A clear profile helps you evaluate applications and helps candidates decide for themselves whether to apply."
      },
      {
        type: "heading",
        title: "Where Applicants Come From"
      },
      {
        type: "list",
        items: [
          "In-game recruitment - Still the most effective for many games",
          "Reddit and forums - Game-specific subreddits and community forums",
          "Discord servers - Public LFG servers for your game",
          "Social media - Twitter/X, TikTok",
          "Referrals - Your best members often know other good candidates"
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
          { title: "Clear Expectations", description: "Make sure applicants know what the guild expects of them" },
          { title: "Fast Response", description: "Good candidates don't wait around - respond quickly" }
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
      },
      {
        type: "link",
        content: "Read next: How to Recruit Members for Your Gaming Guild",
        href: "/blog/how-to-recruit-guild-members"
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
    title: "Guild Officer Guide: Skills, Burnout and Sharing the Load",
    description:
      "The skills an officer needs, how to avoid burnout and how to share the work so no single officer carries the guild.",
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
      },
      {
        type: "link",
        content: "Guild management: roles, tools and routines",
        href: "/blog/guild-management-guide"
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

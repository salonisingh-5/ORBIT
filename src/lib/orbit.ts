export const EVENT_TYPE_INTERESTS = [
  "Hackathon",
  "Workshop",
  "Competition",
  "CTF",
] as const;

export const TOPIC_INTERESTS = [
  "AI/ML",
  "Web Dev",
  "Cybersecurity",
  "Design",
  "Robotics",
  "Business",
] as const;

export const ALL_INTERESTS = [
  ...EVENT_TYPE_INTERESTS,
  ...TOPIC_INTERESTS,
] as const;

export type OrbitInterest = (typeof ALL_INTERESTS)[number];

export const SPACE_AVATAR_IDS = [
  "default",
  "astronaut",
  "alien",
  "robot",
  "rocket-cat",
  "saturn-explorer",
  "comet-fox",
  "nebula-owl",
  "lunar-rover",
] as const;

export type SpaceAvatarId = (typeof SPACE_AVATAR_IDS)[number];

const TOPIC_KEYWORDS: Array<{ tag: (typeof TOPIC_INTERESTS)[number]; pattern: RegExp }> = [
  {
    tag: "AI/ML",
    pattern: /\b(ai|ml|machine learning|deep learning|llm|gemini|tensorflow|tinyml|nlp|neural|computer vision|reinforcement learning)\b/i,
  },
  {
    tag: "Web Dev",
    pattern: /\b(web|react|next\.?js|flutter|firebase|cloud|full[- ]?stack|frontend|backend|api|kotlin|compose|redis|distributed|open[- ]?source|systems)\b/i,
  },
  {
    tag: "Cybersecurity",
    pattern: /\b(cyber|security|ctf|forensics|cryptography|reverse engineering|exploit|malware|infosec|hacking)\b/i,
  },
  {
    tag: "Design",
    pattern: /\b(design|ui|ux|figma|prototyp|product strategy|user experience|wireframe)\b/i,
  },
  {
    tag: "Robotics",
    pattern: /\b(robot|rover|ros\s?2|lidar|slam|autonomous|drone|uav|iot|embedded|pcb|hardware|microcontroller|scrimmage)\b/i,
  },
  {
    tag: "Business",
    pattern: /\b(startup|founder|pitch|fintech|venture|business|case study|pricing|go-to-market|unit economics|commerce)\b/i,
  },
];

export function deriveEventTags(opp: {
  category: string;
  title: string;
  description: string;
}): OrbitInterest[] {
  const tags = new Set<OrbitInterest>();

  switch (opp.category) {
    case "HACKATHON":
      tags.add("Hackathon");
      break;
    case "WORKSHOP":
      tags.add("Workshop");
      break;
    case "COMPETITION":
    case "CODING_CONTEST":
      tags.add("Competition");
      break;
    case "CTF":
      tags.add("CTF");
      tags.add("Cybersecurity");
      break;
  }

  const text = `${opp.title} ${opp.description}`;
  for (const { tag, pattern } of TOPIC_KEYWORDS) {
    if (pattern.test(text)) {
      tags.add(tag);
    }
  }

  return Array.from(tags);
}

export function scoreEventForUser(
  opp: { category: string; title: string; description: string },
  userInterests: string[]
): {
  tags: OrbitInterest[];
  matchedTags: OrbitInterest[];
  matchCount: number;
} {
  const tags = deriveEventTags(opp);
  const interestSet = new Set(userInterests);
  const matchedTags = tags.filter((tag) => interestSet.has(tag));
  return {
    tags,
    matchedTags,
    matchCount: matchedTags.length,
  };
}

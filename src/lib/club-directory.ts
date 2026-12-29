export type ClubCategory = "Technical" | "Entrepreneurship" | "Cultural" | "Service";

export const CLUB_CATEGORIES: ClubCategory[] = [
  "Technical",
  "Entrepreneurship",
  "Cultural",
  "Service",
];

const CLUB_CATEGORY_BY_SLUG: Record<string, ClubCategory> = {
  "coding-club-rvce": "Technical",
  "gdg-on-campus-rvce": "Technical",
  "ieee-rvce": "Technical",
  "team-astra-robotics": "Technical",
  "ashwa-racing": "Technical",
  dhruva: "Technical",
  "ham-club": "Technical",
  "team-antariksh": "Technical",
  "team-chimera": "Technical",
  "team-vyoma": "Technical",
  "accelerate-club": "Technical",
  anoraniya: "Technical",
  chitrak: "Technical",
  "frequency-club": "Technical",
  garuda: "Technical",
  jatayu: "Technical",
  krushi: "Technical",
  helios: "Technical",
  spark: "Technical",
  "women-in-cloud": "Technical",
  "acm-rvce": "Technical",
  "rvce-ecell": "Entrepreneurship",
  alaap: "Cultural",
  evoke: "Cultural",
  footprints: "Cultural",
  "rv-quizcorp": "Cultural",
  raag: "Cultural",
  cubex: "Cultural",
  "nss-rvce": "Service",
  "ncc-rvce": "Service",
  "rotaract-rvce": "Service",
};

export function getClubCategory(slug: string, name?: string): ClubCategory {
  if (CLUB_CATEGORY_BY_SLUG[slug]) {
    return CLUB_CATEGORY_BY_SLUG[slug];
  }
  const lower = (name || slug).toLowerCase();
  if (lower.includes("e-cell") || lower.includes("ecell")) return "Entrepreneurship";
  if (
    lower.includes("nss") ||
    lower.includes("ncc") ||
    lower.includes("rotaract")
  ) {
    return "Service";
  }
  if (
    lower.includes("alaap") ||
    lower.includes("evoke") ||
    lower.includes("footprints") ||
    lower.includes("quizcorp") ||
    lower.includes("raag") ||
    lower.includes("cubex")
  ) {
    return "Cultural";
  }
  return "Technical";
}

export interface ClubSeedEntry {
  name: string;
  slug: string;
  category: ClubCategory;
  description: string;
  websiteUrl: string;
}

export const RVCE_CLUB_DIRECTORY: ClubSeedEntry[] = [
  {
    name: "Ashwa Racing",
    slug: "ashwa-racing",
    category: "Technical",
    description: "Student Formula SAE / motorsport engineering team at RVCE.",
    websiteUrl: "https://rvce.edu.in/innovative_teams/",
  },
  {
    name: "dhRuVa",
    slug: "dhruva",
    category: "Technical",
    description: "Technical student club and innovative team at RVCE.",
    websiteUrl: "https://rvce.edu.in/innovative_teams/",
  },
  {
    name: "Ham Club",
    slug: "ham-club",
    category: "Technical",
    description: "Amateur radio and wireless communications club at RVCE.",
    websiteUrl: "https://rvce.edu.in/innovative_teams/",
  },
  {
    name: "Team Antariksh",
    slug: "team-antariksh",
    category: "Technical",
    description: "Student rocketry and space systems engineering team at RVCE.",
    websiteUrl: "https://rvce.edu.in/innovative_teams/",
  },
  {
    name: "Team Chimera",
    slug: "team-chimera",
    category: "Technical",
    description: "Student electric vehicle and motorsport engineering team at RVCE.",
    websiteUrl: "https://rvce.edu.in/innovative_teams/",
  },
  {
    name: "Team Vyoma",
    slug: "team-vyoma",
    category: "Technical",
    description: "Student aeromodelling and aerospace engineering team at RVCE.",
    websiteUrl: "https://rvce.edu.in/innovative_teams/",
  },
  {
    name: "Accelerate Club",
    slug: "accelerate-club",
    category: "Technical",
    description: "Technical student club at RV College of Engineering.",
    websiteUrl: "https://rvce.edu.in/innovative_teams/",
  },
  {
    name: "Anoraniya",
    slug: "anoraniya",
    category: "Technical",
    description: "Technical student club at RV College of Engineering.",
    websiteUrl: "https://rvce.edu.in/innovative_teams/",
  },
  {
    name: "Chitrak",
    slug: "chitrak",
    category: "Technical",
    description: "Technical student club at RV College of Engineering.",
    websiteUrl: "https://rvce.edu.in/innovative_teams/",
  },
  {
    name: "Frequency Club",
    slug: "frequency-club",
    category: "Technical",
    description: "Technical student club at RV College of Engineering.",
    websiteUrl: "https://rvce.edu.in/innovative_teams/",
  },
  {
    name: "Garuda",
    slug: "garuda",
    category: "Technical",
    description: "Technical student team at RV College of Engineering.",
    websiteUrl: "https://rvce.edu.in/innovative_teams/",
  },
  {
    name: "Jatayu",
    slug: "jatayu",
    category: "Technical",
    description: "Student unmanned aerial systems and robotics team at RVCE.",
    websiteUrl: "https://rvce.edu.in/innovative_teams/",
  },
  {
    name: "Krushi",
    slug: "krushi",
    category: "Technical",
    description: "Technical student team at RV College of Engineering.",
    websiteUrl: "https://rvce.edu.in/innovative_teams/",
  },
  {
    name: "Helios",
    slug: "helios",
    category: "Technical",
    description: "Student solar vehicle and clean-mobility engineering team at RVCE.",
    websiteUrl: "https://rvce.edu.in/innovative_teams/",
  },
  {
    name: "SPARK",
    slug: "spark",
    category: "Technical",
    description: "Technical student club at RV College of Engineering.",
    websiteUrl: "https://rvce.edu.in/innovative_teams/",
  },
  {
    name: "Women in Cloud",
    slug: "women-in-cloud",
    category: "Technical",
    description: "Student community focused on cloud computing and developer skills at RVCE.",
    websiteUrl: "https://rvce.edu.in/innovative_teams/",
  },
  {
    name: "ACM",
    slug: "acm-rvce",
    category: "Technical",
    description: "Association for Computing Machinery student chapter at RVCE.",
    websiteUrl: "https://rvce.edu.in/innovative_teams/",
  },
  {
    name: "Alaap",
    slug: "alaap",
    category: "Cultural",
    description: "Cultural music club at RV College of Engineering.",
    websiteUrl: "https://rvce.edu.in",
  },
  {
    name: "Evoke",
    slug: "evoke",
    category: "Cultural",
    description: "Cultural club at RV College of Engineering.",
    websiteUrl: "https://rvce.edu.in",
  },
  {
    name: "Footprints",
    slug: "footprints",
    category: "Cultural",
    description: "Student dance and performing arts club at RVCE.",
    websiteUrl: "https://rvce.edu.in",
  },
  {
    name: "RV QuizCorp",
    slug: "rv-quizcorp",
    category: "Cultural",
    description: "Student quizzing society at RV College of Engineering.",
    websiteUrl: "https://rvce.edu.in",
  },
  {
    name: "Raag",
    slug: "raag",
    category: "Cultural",
    description: "Cultural music club at RV College of Engineering.",
    websiteUrl: "https://rvce.edu.in",
  },
  {
    name: "Cubex",
    slug: "cubex",
    category: "Cultural",
    description: "Student cubing and puzzle club at RV College of Engineering.",
    websiteUrl: "https://rvce.edu.in",
  },
  {
    name: "NSS",
    slug: "nss-rvce",
    category: "Service",
    description: "National Service Scheme student volunteer unit at RVCE.",
    websiteUrl: "https://rvce.edu.in",
  },
  {
    name: "NCC",
    slug: "ncc-rvce",
    category: "Service",
    description: "National Cadet Corps unit at RV College of Engineering.",
    websiteUrl: "https://rvce.edu.in",
  },
  {
    name: "Rotaract",
    slug: "rotaract-rvce",
    category: "Service",
    description: "Student community service and leadership club at RVCE.",
    websiteUrl: "https://rvce.edu.in",
  },
];

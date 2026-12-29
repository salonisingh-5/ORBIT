import { Category, OpportunityStatus, PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const DEC_2026_EVENTS_BY_CLUB_SLUG: Record<
  string,
  {
    slug: string;
    title: string;
    description: string;
    category: Category;
    startDate: string;
    endDate: string;
    location: string;
  }
> = {
  "coding-club-rvce": {
    slug: "dec-2026-coding-club-year-end-codesprint",
    title: "Year-End CodeSprint & Open Source Jam",
    description:
      "Fast-paced year-end coding sprint and open-source PR marathon hosted by Coding Club RVCE.",
    category: Category.CODING_CONTEST,
    startDate: "2026-12-31T10:00:00+05:30",
    endDate: "2026-12-31T16:00:00+05:30",
    location: "CS Lab 1 & 2, RVCE",
  },
  "gdg-on-campus-rvce": {
    slug: "dec-2026-gdg-year-end-cloud-ai-study-jam",
    title: "Year-End Cloud & AI Study Jam",
    description:
      "Hands-on Google Cloud and Gemini developer workshop wrapping up the semester with live labs.",
    category: Category.WORKSHOP,
    startDate: "2026-12-31T10:00:00+05:30",
    endDate: "2026-12-31T16:00:00+05:30",
    location: "ISE Seminar Hall, RVCE",
  },
  "ieee-rvce": {
    slug: "dec-2026-ieee-new-year-eve-security-ctf",
    title: "New Year Eve Security & Hardware CTF",
    description:
      "Year-end cybersecurity and embedded hardware capture-the-flag challenge hosted by IEEE RVCE.",
    category: Category.CTF,
    startDate: "2026-12-31T10:00:00+05:30",
    endDate: "2026-12-31T18:00:00+05:30",
    location: "ECE Block Lab 3, RVCE",
  },
  "rvce-ecell": {
    slug: "dec-2026-ecell-startup-ideation-pitch-clinic",
    title: "Startup Ideation & Year-End Pitch Clinic",
    description:
      "Interactive pitch clinic and startup validation competition for student founders at RVCE.",
    category: Category.COMPETITION,
    startDate: "2026-12-31T14:00:00+05:30",
    endDate: "2026-12-31T18:00:00+05:30",
    location: "Main Auditorium, RVCE",
  },
  "team-astra-robotics": {
    slug: "dec-2026-astra-autonomous-bot-scrimmage",
    title: "Autonomous Bot Year-End Scrimmage",
    description:
      "Year-end robotics scrimmage testing autonomous navigation and obstacle-avoidance runs.",
    category: Category.COMPETITION,
    startDate: "2026-12-31T10:00:00+05:30",
    endDate: "2026-12-31T17:00:00+05:30",
    location: "RVCE Quadrangle Test Track",
  },
};

const DEC_30_DEADLINE = new Date("2026-12-30T23:59:00+05:30");
const DEC_31_START_IST = new Date("2026-12-31T00:00:00+05:30");
const DEC_31_END_IST = new Date("2026-12-31T23:59:59.999+05:30");
const MAX_DURATION_MS = 2 * 24 * 60 * 60 * 1000;

async function main() {
  // 1. Remove "Summer AI/ML Research Fellowship 2027"
  const removed = await prisma.opportunity.deleteMany({
    where: {
      OR: [
        { id: "opp-aiml-fellowship" },
        { slug: "summer-aiml-research-fellowship-2027" },
        { title: "Summer AI/ML Research Fellowship 2027" },
      ],
    },
  });
  console.log(`Removed Summer AI/ML Research Fellowship 2027: ${removed.count} row(s)`);

  // 2. Remove "[DEMO] " prefix from all event titles
  const demoTitled = await prisma.opportunity.findMany({
    where: { title: { startsWith: "[DEMO] " } },
    select: { id: true, title: true },
  });
  for (const opp of demoTitled) {
    const newTitle = opp.title.replace(/^\[DEMO\]\s+/, "");
    await prisma.opportunity.update({
      where: { id: opp.id },
      data: { title: newTitle },
    });
    console.log(`Renamed: "${opp.title}" -> "${newTitle}"`);
  }

  // 3. Add 5 December 2026 events (one per club, skipping clubs that already have one)
  const clubs = await prisma.club.findMany({ orderBy: { name: "asc" } });
  const creator =
    (await prisma.user.findFirst({
      where: { role: "ADMIN" },
      orderBy: { createdAt: "asc" },
    })) ?? (await prisma.user.findFirst({ orderBy: { createdAt: "asc" } }));

  if (!creator) {
    throw new Error("No user found in the database for createdById.");
  }

  for (const club of clubs) {
    const template = DEC_2026_EVENTS_BY_CLUB_SLUG[club.slug];
    if (!template) {
      console.log(`Skipped Dec 2026 event (no template for club): ${club.name}`);
      continue;
    }

    const existingForClubOnDec31 = await prisma.opportunity.findFirst({
      where: {
        OR: [
          { slug: template.slug },
          {
            clubId: club.id,
            startDate: { gte: DEC_31_START_IST, lte: DEC_31_END_IST },
          },
        ],
      },
      select: { id: true, title: true },
    });

    if (existingForClubOnDec31) {
      console.log(
        `Skipped Dec 2026 event for ${club.name} (already exists: ${existingForClubOnDec31.title})`
      );
      continue;
    }

    await prisma.opportunity.create({
      data: {
        title: template.title,
        slug: template.slug,
        description: template.description,
        category: template.category,
        officialUrl: club.websiteUrl ?? "https://rvce.edu.in/",
        deadline: DEC_30_DEADLINE,
        startDate: new Date(template.startDate),
        endDate: new Date(template.endDate),
        location: template.location,
        status: OpportunityStatus.APPROVED,
        clubId: club.id,
        createdById: creator.id,
      },
    });
    console.log(`Created Dec 2026 event: ${template.title} (${club.name})`);
  }

  // 4. Shorten any event lasting > 2 days (keeping startDate & deadline unchanged)
  const allWithDates = await prisma.opportunity.findMany({
    where: { startDate: { not: null }, endDate: { not: null } },
    select: { id: true, title: true, startDate: true, endDate: true },
  });

  let shortenedCount = 0;
  for (const opp of allWithDates) {
    if (!opp.startDate || !opp.endDate) continue;
    const duration = opp.endDate.getTime() - opp.startDate.getTime();
    if (duration > MAX_DURATION_MS) {
      const cappedEnd = new Date(opp.startDate.getTime() + MAX_DURATION_MS);
      await prisma.opportunity.update({
        where: { id: opp.id },
        data: { endDate: cappedEnd },
      });
      shortenedCount++;
      console.log(
        `Shortened: ${opp.title} endDate ${opp.endDate.toISOString()} -> ${cappedEnd.toISOString()}`
      );
    }
  }
  console.log(`Shortened events (> 2 days): ${shortenedCount}`);
}

main()
  .catch((error) => {
    console.error("Failed to apply calendar updates:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

import { Category, OpportunityStatus, PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const DECEMBER_EVENTS = [
  {
    clubSlug: "coding-club-rvce",
    slug: "dec-10-2026-coding-club-dsa-clinic",
    title: "December DSA & Competitive Coding Clinic",
    description:
      "Focused problem-solving session covering trees, shortest paths, and dynamic programming patterns for upcoming campus contests.",
    category: Category.WORKSHOP,
    deadline: "2026-12-09T23:59:00+05:30",
    startDate: "2026-12-10T14:00:00+05:30",
    endDate: "2026-12-10T17:30:00+05:30",
    location: "CSE Seminar Hall, RVCE",
  },
  {
    clubSlug: "gdg-on-campus-rvce",
    slug: "dec-15-2026-gdg-android-compose-lab",
    title: "Android Compose & Kotlin Multiplatform Lab",
    description:
      "Hands-on mobile engineering lab building declarative UIs in Jetpack Compose and sharing business logic across platforms.",
    category: Category.WORKSHOP,
    deadline: "2026-12-14T23:59:00+05:30",
    startDate: "2026-12-15T10:00:00+05:30",
    endDate: "2026-12-15T16:00:00+05:30",
    location: "ISE Seminar Hall, RVCE",
  },
  {
    clubSlug: "ieee-rvce",
    slug: "dec-18-2026-ieee-embedded-pcb-sprint",
    title: "Embedded Systems & PCB Prototyping Sprint",
    description:
      "Full-day hardware design and microcontroller debugging sprint hosted by IEEE RVCE for undergraduate engineering teams.",
    category: Category.COMPETITION,
    deadline: "2026-12-17T23:59:00+05:30",
    startDate: "2026-12-18T09:30:00+05:30",
    endDate: "2026-12-18T17:00:00+05:30",
    location: "ECE Block Lab 2, RVCE",
  },
  {
    clubSlug: "rvce-ecell",
    slug: "dec-22-2026-ecell-product-teardown-challenge",
    title: "Product Teardown & Campus Case Study Challenge",
    description:
      "Team case-study competition analyzing growth loops, pricing, and product strategy for early-stage Indian tech startups.",
    category: Category.COMPETITION,
    deadline: "2026-12-21T23:59:00+05:30",
    startDate: "2026-12-22T14:00:00+05:30",
    endDate: "2026-12-22T18:00:00+05:30",
    location: "IEM Auditorium, RVCE",
  },
];

async function main() {
  const creator =
    (await prisma.user.findFirst({
      where: { role: "ADMIN" },
      orderBy: { createdAt: "asc" },
    })) ?? (await prisma.user.findFirst({ orderBy: { createdAt: "asc" } }));

  if (!creator) {
    throw new Error("No user found in the database for createdById.");
  }

  let createdCount = 0;
  let skippedCount = 0;

  for (const event of DECEMBER_EVENTS) {
    const existing = await prisma.opportunity.findUnique({
      where: { slug: event.slug },
      select: { id: true },
    });

    if (existing) {
      skippedCount++;
      console.log(`Skipped (already exists): ${event.title}`);
      continue;
    }

    const club = await prisma.club.findUnique({
      where: { slug: event.clubSlug },
      select: { id: true, name: true, websiteUrl: true },
    });

    if (!club) {
      throw new Error(`Club not found for slug: ${event.clubSlug}`);
    }

    await prisma.opportunity.create({
      data: {
        title: event.title,
        slug: event.slug,
        description: event.description,
        category: event.category,
        officialUrl: club.websiteUrl ?? "https://rvce.edu.in/",
        deadline: new Date(event.deadline),
        startDate: new Date(event.startDate),
        endDate: new Date(event.endDate),
        location: event.location,
        status: OpportunityStatus.APPROVED,
        clubId: club.id,
        createdById: creator.id,
      },
    });

    createdCount++;
    console.log(`Created: ${event.title} (${club.name})`);
  }

  console.log(`\nDone. Created: ${createdCount}, Skipped: ${skippedCount}`);
}

main()
  .catch((error) => {
    console.error("Failed to add December events:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

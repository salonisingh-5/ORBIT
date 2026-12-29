import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const CLUB_OFFICIAL_URLS: Record<string, string> = {
  "coding-club-rvce": "https://codingclubrvce.com/",
  "team-astra-robotics": "https://rvce.edu.in/innovative_teams/astra/",
  "ieee-rvce": "https://ieeebangalore.org/",
  "rvce-ecell": "https://rvce.edu.in/cultural_teams/entrepreneurship-cell/",
  "gdg-on-campus-rvce":
    "https://gdg.community.dev/gdg-on-campus-rv-college-of-engineering-bengaluru-india/",
};

async function main() {
  const opportunities = await prisma.opportunity.findMany({
    where: {
      OR: [
        { createdBy: { email: "orbit-seed@seed.invalid" } },
        { title: { startsWith: "[DEMO]" } },
        { slug: { startsWith: "demo-" } },
      ],
    },
    include: {
      club: { select: { name: true, slug: true } },
    },
    orderBy: { createdAt: "asc" },
  });

  let updatedCount = 0;
  let skippedCount = 0;

  for (const opp of opportunities) {
    const clubSlug = opp.club?.slug;
    const targetUrl = clubSlug ? CLUB_OFFICIAL_URLS[clubSlug] : undefined;

    if (!targetUrl) {
      skippedCount++;
      console.log(`Skipped (no club URL mapping): ${opp.title}`);
      continue;
    }

    if (opp.officialUrl === targetUrl) {
      skippedCount++;
      console.log(`Skipped (already up to date): ${opp.title}`);
      continue;
    }

    await prisma.opportunity.update({
      where: { id: opp.id },
      data: { officialUrl: targetUrl },
    });

    updatedCount++;
    console.log(`Updated: ${opp.title} (${opp.club?.name}) -> ${targetUrl}`);
  }

  console.log(`\nOpportunities -> Updated: ${updatedCount}, Skipped: ${skippedCount}`);

  let clubsUpdated = 0;
  let clubsSkipped = 0;
  for (const [slug, websiteUrl] of Object.entries(CLUB_OFFICIAL_URLS)) {
    const club = await prisma.club.findUnique({
      where: { slug },
      select: { id: true, name: true, websiteUrl: true },
    });
    if (!club) {
      clubsSkipped++;
      console.log(`Club skipped (not found): ${slug}`);
      continue;
    }
    if (club.websiteUrl === websiteUrl) {
      clubsSkipped++;
      console.log(`Club skipped (already up to date): ${club.name}`);
      continue;
    }
    await prisma.club.update({
      where: { id: club.id },
      data: { websiteUrl },
    });
    clubsUpdated++;
    console.log(`Club updated: ${club.name} -> ${websiteUrl}`);
  }

  console.log(`\nClubs -> Updated: ${clubsUpdated}, Skipped: ${clubsSkipped}`);
}

main()
  .catch((error) => {
    console.error("Failed to update officialUrl:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

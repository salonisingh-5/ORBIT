import { PrismaClient } from "@prisma/client";
import { RVCE_CLUB_DIRECTORY } from "../src/lib/club-directory";

const prisma = new PrismaClient();

async function main() {
  let createdCount = 0;
  let skippedCount = 0;

  for (const club of RVCE_CLUB_DIRECTORY) {
    const existing = await prisma.club.findFirst({
      where: {
        OR: [{ slug: club.slug }, { name: club.name }],
      },
      select: { id: true, name: true },
    });

    if (existing) {
      skippedCount++;
      console.log(`Skipped (already exists): ${existing.name}`);
      continue;
    }

    await prisma.club.create({
      data: {
        name: club.name,
        slug: club.slug,
        description: club.description,
        websiteUrl: club.websiteUrl,
      },
    });

    createdCount++;
    console.log(`Created: ${club.name} (${club.slug})`);
  }

  const totalClubs = await prisma.club.count();
  console.log(`\nDone. Created: ${createdCount}, Skipped: ${skippedCount}, Total clubs: ${totalClubs}`);
}

main()
  .catch((error) => {
    console.error("Failed to add RVCE clubs:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

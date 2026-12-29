import type { Metadata } from "next";
import { Building2 } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { getClubCategory } from "@/lib/club-directory";
import {
  ClubsDirectory,
  type ClubDirectoryItem,
} from "@/components/clubs/clubs-directory";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "RVCE Clubs & Teams | ORBIT",
  description:
    "Browse technical teams, entrepreneurship cells, cultural societies, and service units at RV College of Engineering.",
};

export default async function ClubsPage() {
  const now = new Date();

  const clubs = await prisma.club.findMany({
    orderBy: { name: "asc" },
    include: {
      opportunities: {
        where: {
          status: "APPROVED",
          OR: [
            { startDate: { gte: now } },
            { deadline: { gte: now } },
          ],
        },
        orderBy: [{ startDate: "asc" }, { deadline: "asc" }],
        select: {
          id: true,
          title: true,
          slug: true,
          startDate: true,
          deadline: true,
        },
      },
    },
  });

  const directoryItems: ClubDirectoryItem[] = clubs.map((club) => ({
    id: club.id,
    name: club.name,
    slug: club.slug,
    category: getClubCategory(club.slug, club.name),
    description: club.description,
    websiteUrl: club.websiteUrl,
    upcomingEvents: club.opportunities.map((opp) => ({
      id: opp.id,
      title: opp.title,
      slug: opp.slug,
      startDate: opp.startDate ? opp.startDate.toISOString() : null,
      deadline: opp.deadline.toISOString(),
    })),
  }));

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-8">
      {/* Page Header */}
      <div className="border-b border-orbit-border pb-6">
        <div className="inline-flex items-center gap-2 rounded-full border border-orbit-border bg-orbit-card px-3 py-1 text-xs font-semibold text-orbit-gold-dark mb-3">
          <Building2 className="h-3.5 w-3.5 text-orbit-gold" />
          <span>Campus Directory</span>
        </div>

        <h1 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-orbit-brown">
          RVCE Clubs &amp; Teams
        </h1>

        <p className="mt-2 text-sm text-orbit-subtle max-w-2xl leading-relaxed">
          ORBIT features {clubs.length} RVCE clubs and teams across technical, entrepreneurship, cultural, and service communities.
        </p>
      </div>

      {/* Interactive Directory */}
      <ClubsDirectory clubs={directoryItems} />
    </div>
  );
}

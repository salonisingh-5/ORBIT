import type { Metadata } from "next";
import { Orbit } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/session";
import { scoreEventForUser } from "@/lib/orbit";
import { OrbitCanvas, type OrbitEventItem } from "@/components/orbit/orbit-canvas";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Orbit View | ORBIT RVCE",
  description:
    "Explore upcoming RVCE opportunities orbiting around your personal interests and deadlines.",
};

export default async function OrbitPage() {
  const now = new Date();
  const sessionUser = await getCurrentUser();

  const [dbUser, opportunities] = await Promise.all([
    sessionUser?.id
      ? prisma.user.findUnique({
          where: { id: sessionUser.id },
          select: { name: true, interests: true, avatarId: true },
        })
      : Promise.resolve(null),
    prisma.opportunity.findMany({
      where: {
        status: "APPROVED",
        OR: [
          { startDate: { gte: now } },
          { AND: [{ startDate: null }, { deadline: { gte: now } }] },
        ],
      },
      include: {
        club: { select: { name: true } },
      },
      orderBy: [{ deadline: "asc" }],
    }),
  ]);

  const userInterests = dbUser?.interests ?? [];
  const avatarId = dbUser?.avatarId ?? null;
  const displayName = dbUser?.name || sessionUser?.name || "RVCE";
  const initials =
    displayName
      .split(" ")
      .map((n) => n[0])
      .slice(0, 2)
      .join("")
      .toUpperCase() || "RV";

  const orbitEvents: OrbitEventItem[] = opportunities.map((opp) => {
    const scored = scoreEventForUser(
      {
        category: opp.category,
        title: opp.title,
        description: opp.description,
      },
      userInterests
    );

    return {
      id: opp.id,
      title: opp.title,
      slug: opp.slug,
      category: opp.category,
      officialUrl: opp.officialUrl,
      deadline: opp.deadline.toISOString(),
      startDate: opp.startDate ? opp.startDate.toISOString() : null,
      endDate: opp.endDate ? opp.endDate.toISOString() : null,
      location: opp.location,
      clubName: opp.club?.name || "RVCE Club",
      tags: scored.tags,
      matchedTags: scored.matchedTags,
      matchCount: scored.matchCount,
      registrationClosed: opp.deadline.getTime() < now.getTime(),
    };
  });

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-8">
      <div className="border-b border-orbit-border pb-6">
        <div className="inline-flex items-center gap-2 rounded-full border border-orbit-border bg-orbit-card px-3 py-1 text-xs font-semibold text-orbit-gold-dark mb-3">
          <Orbit className="h-3.5 w-3.5 text-orbit-gold" />
          <span>Personalized Radar</span>
        </div>

        <h1 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-orbit-brown">
          Orbit View
        </h1>

        <p className="mt-2 text-sm text-orbit-subtle max-w-2xl">
          Upcoming campus opportunities arranged around you — sooner deadlines orbit closer, and events matching your interests shine brighter.
        </p>
      </div>

      <OrbitCanvas
        events={orbitEvents}
        avatarId={avatarId}
        initials={initials}
        userInterests={userInterests}
        isSignedIn={Boolean(sessionUser?.id)}
      />
    </div>
  );
}

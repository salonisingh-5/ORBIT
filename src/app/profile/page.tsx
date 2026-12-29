import type { Metadata } from "next";
import { Sparkles } from "lucide-react";
import { getCurrentUser } from "@/lib/session";
import { prisma } from "@/lib/prisma";
import { SavedAuthCta } from "@/components/auth/saved-auth-cta";
import { ProfilePreferences } from "@/components/orbit/profile-preferences";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "My Interests & Avatar | ORBIT RVCE",
  description:
    "Customize your space avatar and event interests for Orbit View.",
};

export default async function ProfilePage() {
  const sessionUser = await getCurrentUser();

  if (!sessionUser?.id) {
    return (
      <div className="mx-auto w-full max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="border-b border-orbit-border pb-6">
          <h1 className="font-serif text-3xl font-bold tracking-tight text-orbit-brown">
            My Interests &amp; Avatar
          </h1>
          <p className="mt-2 text-sm text-orbit-subtle">
            Sign in with your RVCE account to customize your space avatar and event interests.
          </p>
        </div>
        <SavedAuthCta />
      </div>
    );
  }

  const dbUser = await prisma.user.findUnique({
    where: { id: sessionUser.id },
    select: {
      name: true,
      email: true,
      interests: true,
      avatarId: true,
    },
  });

  const name = dbUser?.name || sessionUser.name || "RVCE Student";
  const email = dbUser?.email || sessionUser.email || "";
  const initials =
    name
      .split(" ")
      .map((n) => n[0])
      .slice(0, 2)
      .join("")
      .toUpperCase() || "RV";

  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-10 sm:px-6 lg:px-8 space-y-8">
      <div className="border-b border-orbit-border pb-6">
        <div className="inline-flex items-center gap-2 rounded-full border border-orbit-border bg-orbit-card px-3 py-1 text-xs font-semibold text-orbit-gold-dark mb-3">
          <Sparkles className="h-3.5 w-3.5 text-orbit-gold" />
          <span>Personalize Orbit</span>
        </div>

        <h1 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-orbit-brown">
          My Interests &amp; Avatar
        </h1>

        <p className="mt-2 text-sm text-orbit-subtle max-w-2xl">
          Pick your space avatar and event interests to highlight matching opportunities in Orbit View.
        </p>
      </div>

      <ProfilePreferences
        initialInterests={dbUser?.interests ?? []}
        initialAvatarId={dbUser?.avatarId ?? null}
        userName={name}
        userEmail={email}
        initials={initials}
      />
    </div>
  );
}

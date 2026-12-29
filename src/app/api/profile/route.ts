import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { ALL_INTERESTS, SPACE_AVATAR_IDS } from "@/lib/orbit";

const ALLOWED_INTERESTS = new Set<string>(ALL_INTERESTS);
const ALLOWED_AVATARS = new Set<string>(SPACE_AVATAR_IDS);

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: {
      id: true,
      name: true,
      email: true,
      interests: true,
      avatarId: true,
    },
  });

  if (!user) {
    return NextResponse.json({ error: "User not found" }, { status: 404 });
  }

  return NextResponse.json({
    interests: user.interests,
    avatarId: user.avatarId ?? "default",
  });
}

export async function PATCH(request: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: { interests?: unknown; avatarId?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const nextInterests = Array.isArray(body.interests)
    ? Array.from(
        new Set(
          body.interests.filter(
            (item): item is string =>
              typeof item === "string" && ALLOWED_INTERESTS.has(item)
          )
        )
      )
    : undefined;

  let nextAvatarId: string | null | undefined = undefined;
  if (body.avatarId === null || body.avatarId === "default") {
    nextAvatarId = null;
  } else if (typeof body.avatarId === "string") {
    if (!ALLOWED_AVATARS.has(body.avatarId)) {
      return NextResponse.json({ error: "Invalid avatarId" }, { status: 400 });
    }
    nextAvatarId = body.avatarId;
  }

  const updated = await prisma.user.update({
    where: { id: session.user.id },
    data: {
      ...(nextInterests !== undefined && { interests: nextInterests }),
      ...(nextAvatarId !== undefined && { avatarId: nextAvatarId }),
    },
    select: {
      interests: true,
      avatarId: true,
    },
  });

  return NextResponse.json({
    interests: updated.interests,
    avatarId: updated.avatarId ?? "default",
  });
}

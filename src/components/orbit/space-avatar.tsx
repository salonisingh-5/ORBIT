"use client";

import type { SpaceAvatarId } from "@/lib/orbit";

export const SPACE_AVATAR_OPTIONS: Array<{ id: SpaceAvatarId; label: string }> = [
  { id: "default", label: "Default (Initials)" },
  { id: "astronaut", label: "Astronaut" },
  { id: "alien", label: "Alien" },
  { id: "robot", label: "Robot" },
  { id: "rocket-cat", label: "Rocket Cat" },
  { id: "saturn-explorer", label: "Saturn Explorer" },
  { id: "comet-fox", label: "Comet Fox" },
  { id: "nebula-owl", label: "Nebula Owl" },
  { id: "lunar-rover", label: "Lunar Rover" },
];

interface SpaceAvatarProps {
  avatarId?: string | null;
  initials?: string;
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<SpaceAvatarProps["size"]>, string> = {
  sm: "h-7 w-7 text-xs",
  md: "h-10 w-10 text-sm",
  lg: "h-14 w-14 text-base",
  xl: "h-16 w-16 text-lg",
};

function renderAvatarSvg(avatarId: string) {
  switch (avatarId) {
    case "astronaut":
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
          <rect width="64" height="64" rx="16" fill="#0D2238" />
          <circle cx="14" cy="14" r="1.5" fill="#FDE68A" />
          <circle cx="52" cy="18" r="1.5" fill="#FDE68A" />
          <circle cx="32" cy="34" r="18" fill="#F5F0EB" stroke="#C59B27" strokeWidth="2" />
          <rect x="19" y="24" width="26" height="17" rx="8" fill="#1D3A5C" />
          <path d="M24 28c2-2 6-2 9-1" stroke="#93C5FD" strokeWidth="2" strokeLinecap="round" fill="none" />
          <path d="M18 52c3-7 25-7 28 0" fill="#E6DED6" />
          <circle cx="32" cy="14" r="3" fill="#C59B27" />
        </svg>
      );
    case "alien":
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
          <rect width="64" height="64" rx="16" fill="#132A2E" />
          <circle cx="12" cy="18" r="1.5" fill="#A7F3D0" />
          <circle cx="50" cy="12" r="1.5" fill="#A7F3D0" />
          <line x1="32" y1="10" x2="32" y2="18" stroke="#34D399" strokeWidth="2.5" />
          <circle cx="32" cy="9" r="3" fill="#FBBF24" />
          <ellipse cx="32" cy="35" rx="17" ry="18" fill="#34D399" />
          <ellipse cx="25" cy="34" rx="4.5" ry="6" transform="rotate(-12 25 34)" fill="#064E3B" />
          <ellipse cx="39" cy="34" rx="4.5" ry="6" transform="rotate(12 39 34)" fill="#064E3B" />
          <circle cx="24" cy="32" r="1.5" fill="#ECFDF5" />
          <circle cx="38" cy="32" r="1.5" fill="#ECFDF5" />
          <path d="M27 44c3 2.5 7 2.5 10 0" stroke="#064E3B" strokeWidth="2" strokeLinecap="round" fill="none" />
        </svg>
      );
    case "robot":
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
          <rect width="64" height="64" rx="16" fill="#1E293B" />
          <line x1="32" y1="10" x2="32" y2="19" stroke="#94A3B8" strokeWidth="2.5" />
          <circle cx="32" cy="9" r="3" fill="#F59E0B" />
          <rect x="15" y="19" width="34" height="28" rx="8" fill="#CBD5E1" stroke="#475569" strokeWidth="2" />
          <rect x="20" y="26" width="24" height="10" rx="4" fill="#0F172A" />
          <circle cx="26" cy="31" r="2.5" fill="#38BDF8" />
          <circle cx="38" cy="31" r="2.5" fill="#38BDF8" />
          <rect x="24" y="40" width="16" height="3" rx="1.5" fill="#475569" />
          <rect x="11" y="28" width="4" height="10" rx="2" fill="#F59E0B" />
          <rect x="49" y="28" width="4" height="10" rx="2" fill="#F59E0B" />
        </svg>
      );
    case "rocket-cat":
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
          <rect width="64" height="64" rx="16" fill="#2A1B3D" />
          <circle cx="14" cy="14" r="1.5" fill="#FDE68A" />
          <circle cx="50" cy="48" r="1.5" fill="#FDE68A" />
          <polygon points="18,26 22,13 30,22" fill="#FDBA74" />
          <polygon points="46,26 42,13 34,22" fill="#FDBA74" />
          <circle cx="32" cy="35" r="16" fill="#FB923C" />
          <circle cx="32" cy="35" r="19" fill="none" stroke="#93C5FD" strokeWidth="2" strokeDasharray="4 2" />
          <circle cx="26" cy="33" r="2.5" fill="#1E1B4B" />
          <circle cx="38" cy="33" r="2.5" fill="#1E1B4B" />
          <polygon points="32,37 29.5,39.5 34.5,39.5" fill="#BE123C" />
          <path d="M28 42c2 2 6 2 8 0" stroke="#1E1B4B" strokeWidth="1.8" strokeLinecap="round" fill="none" />
        </svg>
      );
    case "saturn-explorer":
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
          <rect width="64" height="64" rx="16" fill="#17153B" />
          <circle cx="16" cy="14" r="1.5" fill="#FDE68A" />
          <circle cx="48" cy="16" r="1.5" fill="#FDE68A" />
          <circle cx="32" cy="32" r="14" fill="#F59E0B" />
          <ellipse cx="32" cy="32" rx="25" ry="7" transform="rotate(-18 32 32)" fill="none" stroke="#FDE68A" strokeWidth="3.5" />
          <circle cx="28" cy="29" r="2" fill="#451A03" />
          <circle cx="36" cy="29" r="2" fill="#451A03" />
          <path d="M29 36c2 1.8 4 1.8 6 0" stroke="#451A03" strokeWidth="1.8" strokeLinecap="round" fill="none" />
        </svg>
      );
    case "comet-fox":
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
          <rect width="64" height="64" rx="16" fill="#1E1B4B" />
          <polygon points="16,28 20,14 29,23" fill="#EA580C" />
          <polygon points="48,28 44,14 35,23" fill="#EA580C" />
          <ellipse cx="32" cy="36" rx="16" ry="14" fill="#F97316" />
          <polygon points="20,38 32,50 44,38 32,42" fill="#FFF7ED" />
          <circle cx="26" cy="34" r="2.2" fill="#1C1917" />
          <circle cx="38" cy="34" r="2.2" fill="#1C1917" />
          <circle cx="32" cy="41" r="2.2" fill="#1C1917" />
          <circle cx="50" cy="14" r="2" fill="#38BDF8" />
        </svg>
      );
    case "nebula-owl":
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
          <rect width="64" height="64" rx="16" fill="#1E1035" />
          <circle cx="14" cy="14" r="1.5" fill="#E9D5FF" />
          <circle cx="50" cy="14" r="1.5" fill="#E9D5FF" />
          <ellipse cx="32" cy="35" rx="17" ry="16" fill="#7C3AED" />
          <circle cx="25" cy="32" r="6.5" fill="#F5F3FF" />
          <circle cx="39" cy="32" r="6.5" fill="#F5F3FF" />
          <circle cx="25" cy="32" r="2.8" fill="#1E1B4B" />
          <circle cx="39" cy="32" r="2.8" fill="#1E1B4B" />
          <polygon points="32,36 29,41 35,41" fill="#FBBF24" />
        </svg>
      );
    case "lunar-rover":
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
          <rect width="64" height="64" rx="16" fill="#0F172A" />
          <circle cx="48" cy="14" r="5" fill="#E2E8F0" />
          <line x1="22" y1="20" x2="22" y2="30" stroke="#94A3B8" strokeWidth="2" />
          <rect x="18" y="16" width="10" height="6" rx="2" fill="#38BDF8" />
          <rect x="16" y="30" width="32" height="12" rx="4" fill="#E2E8F0" />
          <rect x="20" y="33" width="12" height="6" rx="2" fill="#0284C7" />
          <circle cx="21" cy="46" r="5" fill="#475569" stroke="#CBD5E1" strokeWidth="2" />
          <circle cx="32" cy="46" r="5" fill="#475569" stroke="#CBD5E1" strokeWidth="2" />
          <circle cx="43" cy="46" r="5" fill="#475569" stroke="#CBD5E1" strokeWidth="2" />
        </svg>
      );
    default:
      return null;
  }
}

export function SpaceAvatar({
  avatarId,
  initials = "RV",
  size = "sm",
  className = "",
}: SpaceAvatarProps) {
  const sizeClass = SIZE_CLASSES[size];
  const svg = avatarId && avatarId !== "default" ? renderAvatarSvg(avatarId) : null;

  if (svg) {
    return (
      <div
        className={`inline-flex shrink-0 items-center justify-center overflow-hidden rounded-lg border border-orbit-gold/40 shadow-xs ${sizeClass} ${className}`}
      >
        {svg}
      </div>
    );
  }

  return (
    <div
      className={`inline-flex shrink-0 items-center justify-center rounded-lg bg-orbit-gold-light font-bold text-orbit-gold-dark border border-orbit-gold/30 ${sizeClass} ${className}`}
    >
      {initials}
    </div>
  );
}

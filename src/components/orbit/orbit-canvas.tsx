"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ExternalLink,
  Calendar,
  Clock,
  MapPin,
  Sparkles,
  Lock,
  SlidersHorizontal,
} from "lucide-react";
import { SpaceAvatar } from "@/components/orbit/space-avatar";
import { formatDeadlineCountdown, formatEventDate } from "@/lib/date-utils";

export interface OrbitEventItem {
  id: string;
  title: string;
  slug: string;
  category: string;
  officialUrl: string;
  deadline: string;
  startDate: string | null;
  endDate: string | null;
  location: string | null;
  clubName: string;
  tags: string[];
  matchedTags: string[];
  matchCount: number;
  registrationClosed: boolean;
}

interface OrbitCanvasProps {
  events: OrbitEventItem[];
  avatarId: string | null;
  initials: string;
  userInterests: string[];
  isSignedIn: boolean;
}

interface PositionedPlanet {
  event: OrbitEventItem;
  xPercent: number;
  yPercent: number;
  ringIndex: number;
}

const PLANET_COLORS = [
  "from-amber-400 to-orange-500",
  "from-sky-400 to-indigo-500",
  "from-emerald-400 to-teal-600",
  "from-rose-400 to-pink-600",
  "from-violet-400 to-purple-600",
];

export function OrbitCanvas({
  events,
  avatarId,
  initials,
  userInterests,
  isSignedIn,
}: OrbitCanvasProps) {
  const orderedEvents = useMemo(() => {
    const open = events
      .filter((e) => !e.registrationClosed)
      .sort(
        (a, b) =>
          new Date(a.deadline).getTime() - new Date(b.deadline).getTime()
      );
    const closed = events
      .filter((e) => e.registrationClosed)
      .sort(
        (a, b) =>
          new Date(a.startDate || a.deadline).getTime() -
          new Date(b.startDate || b.deadline).getTime()
      );
    return [...open, ...closed];
  }, [events]);

  const [selectedId, setSelectedId] = useState<string | null>(
    orderedEvents[0]?.id ?? null
  );

  const selectedEvent = useMemo(
    () => orderedEvents.find((e) => e.id === selectedId) ?? orderedEvents[0] ?? null,
    [orderedEvents, selectedId]
  );

  const { planets, ringRadii } = useMemo(() => {
    const openEvents = orderedEvents.filter((e) => !e.registrationClosed);
    const closedEvents = orderedEvents.filter((e) => e.registrationClosed);

    const openRingsCount = openEvents.length > 0 ? Math.min(3, Math.ceil(openEvents.length / 5)) : 0;
    const totalRings = openRingsCount + (closedEvents.length > 0 ? 1 : 0);
    const radii: number[] = [];

    for (let i = 0; i < totalRings; i++) {
      const r = totalRings === 1 ? 34 : 21 + (i * 23) / Math.max(1, totalRings - 1);
      radii.push(r);
    }

    const positioned: PositionedPlanet[] = [];

    // Distribute open events across inner rings by deadline order
    if (openRingsCount > 0) {
      const perRing = Math.ceil(openEvents.length / openRingsCount);
      for (let rIdx = 0; rIdx < openRingsCount; rIdx++) {
        const slice = openEvents.slice(rIdx * perRing, (rIdx + 1) * perRing);
        const radius = radii[rIdx];
        slice.forEach((ev, idx) => {
          const angleOffset = (rIdx * Math.PI) / 4 - Math.PI / 2;
          const angle = angleOffset + (idx * 2 * Math.PI) / slice.length;
          positioned.push({
            event: ev,
            xPercent: 50 + radius * Math.cos(angle),
            yPercent: 50 + radius * Math.sin(angle),
            ringIndex: rIdx,
          });
        });
      }
    }

    // Place registration-closed upcoming events on the outermost ring
    if (closedEvents.length > 0) {
      const outerIdx = totalRings - 1;
      const radius = radii[outerIdx];
      closedEvents.forEach((ev, idx) => {
        const angle = -Math.PI / 3 + (idx * 2 * Math.PI) / closedEvents.length;
        positioned.push({
          event: ev,
          xPercent: 50 + radius * Math.cos(angle),
          yPercent: 50 + radius * Math.sin(angle),
          ringIndex: outerIdx,
        });
      });
    }

    return { planets: positioned, ringRadii: radii };
  }, [orderedEvents]);

  if (orderedEvents.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-orbit-border bg-orbit-paper/40 p-12 text-center">
        <p className="font-serif text-lg font-bold text-orbit-brown">
          No upcoming events in orbit right now
        </p>
        <p className="mt-2 text-xs text-orbit-subtle">
          Check back soon or browse the opportunity feed.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Legend & Quick Profile CTA */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-orbit-border bg-orbit-card px-4 py-3 text-xs">
        <div className="flex flex-wrap items-center gap-4 text-orbit-subtle">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400 ring-2 ring-amber-200" />
            <span>Bigger &amp; brighter = matches more interests</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-orbit-brown/40" />
            <span>Closer to centre = sooner deadline</span>
          </span>
        </div>

        <Link
          href="/profile"
          className="inline-flex items-center gap-1.5 font-semibold text-orbit-gold-dark hover:underline shrink-0"
        >
          <SlidersHorizontal className="h-3.5 w-3.5" />
          <span>
            {isSignedIn
              ? `Customize Interests (${userInterests.length})`
              : "Sign in to customize interests"}
          </span>
        </Link>
      </div>

      {/* Main Split: Orbital Map + Selected Event Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Orbital Map */}
        <div className="lg:col-span-7 rounded-2xl border border-[#1D3A5C] bg-[#0D2238] p-3 sm:p-5 shadow-md overflow-hidden">
          <div className="relative aspect-square w-full max-w-[560px] mx-auto">
            {/* Subtle starfield dots */}
            <div
              className="pointer-events-none absolute inset-0 opacity-40"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 18% 22%, #fde68a 1px, transparent 1px), radial-gradient(circle at 78% 18%, #93c5fd 1px, transparent 1px), radial-gradient(circle at 84% 76%, #fde68a 1px, transparent 1px), radial-gradient(circle at 22% 82%, #e2e8f0 1px, transparent 1px)",
              }}
            />

            {/* Concentric Orbit Rings */}
            {ringRadii.map((radius, idx) => (
              <div
                key={idx}
                className="pointer-events-none absolute rounded-full border border-dashed border-white/15"
                style={{
                  width: `${radius * 2}%`,
                  height: `${radius * 2}%`,
                  left: `${50 - radius}%`,
                  top: `${50 - radius}%`,
                }}
              />
            ))}

            {/* Centre User Avatar */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center">
              <div className="rounded-xl p-1 bg-[#1D3A5C]/90 ring-2 ring-orbit-gold/70 shadow-lg">
                <SpaceAvatar avatarId={avatarId} initials={initials} size="md" />
              </div>
              <span className="mt-1 rounded-full bg-[#0D2238]/90 px-2 py-0.5 text-[10px] font-semibold text-amber-200 border border-white/10">
                You
              </span>
            </div>

            {/* Event Planets */}
            {planets.map(({ event, xPercent, yPercent }, idx) => {
              const isSelected = selectedEvent?.id === event.id;
              const isMatched = event.matchCount > 0;
              const colorGradient = PLANET_COLORS[idx % PLANET_COLORS.length];

              const sizeClass =
                event.matchCount >= 2
                  ? "h-10 w-10 sm:h-12 sm:w-12"
                  : event.matchCount === 1
                  ? "h-8 w-8 sm:h-10 sm:w-10"
                  : "h-6 w-6 sm:h-7 sm:w-7";

              return (
                <button
                  key={event.id}
                  type="button"
                  onClick={() => setSelectedId(event.id)}
                  style={{
                    left: `${xPercent}%`,
                    top: `${yPercent}%`,
                  }}
                  title={
                    event.registrationClosed
                      ? `${event.title} (Registration closed)`
                      : event.title
                  }
                  aria-label={event.title}
                  className={`group absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center focus:outline-none ${
                    isSelected ? "z-30" : isMatched ? "z-20" : "z-10"
                  }`}
                >
                  <span
                    className={`rounded-full bg-gradient-to-br ${colorGradient} transition-transform duration-150 group-hover:scale-110 ${sizeClass} ${
                      event.registrationClosed
                        ? "opacity-45 grayscale"
                        : isMatched
                        ? "opacity-100 ring-2 ring-amber-200/90 shadow-[0_0_16px_rgba(251,191,36,0.55)]"
                        : "opacity-65 ring-1 ring-white/25"
                    } ${isSelected ? "scale-115 ring-2 ring-white" : ""}`}
                  />
                  <span
                    className={`mt-1 hidden sm:block max-w-[105px] truncate rounded px-1.5 py-0.5 text-[9px] font-medium transition ${
                      isSelected
                        ? "bg-white text-orbit-brown font-bold shadow"
                        : isMatched
                        ? "bg-[#0D2238]/85 text-amber-100"
                        : "bg-[#0D2238]/75 text-white/65"
                    }`}
                  >
                    {event.title}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Planet Inspector + Mobile/Quick List */}
        <div className="lg:col-span-5 space-y-4">
          {selectedEvent && (
            <div className="rounded-2xl border border-orbit-gold/50 bg-orbit-card p-6 shadow-sm space-y-4">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full border border-orbit-border bg-orbit-paper px-2.5 py-0.5 text-[10px] font-bold uppercase text-orbit-brown">
                      {selectedEvent.category}
                    </span>
                    {selectedEvent.registrationClosed ? (
                      <span className="inline-flex items-center gap-1 rounded-full border border-stone-300 bg-stone-100 px-2.5 py-0.5 text-[10px] font-bold text-stone-700">
                        <Lock className="h-3 w-3" />
                        <span>Registration closed</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded-full border border-amber-200 bg-amber-50 px-2.5 py-0.5 text-[10px] font-bold text-amber-900">
                        <Clock className="h-3 w-3" />
                        <span>
                          {formatDeadlineCountdown(selectedEvent.deadline).label}
                        </span>
                      </span>
                    )}
                  </div>

                  <h2 className="mt-2 font-serif text-xl font-bold text-orbit-brown">
                    {selectedEvent.title}
                  </h2>
                  <p className="text-xs text-orbit-muted mt-0.5">
                    {selectedEvent.clubName}
                  </p>
                </div>
              </div>

              <div className="space-y-1.5 text-xs text-orbit-subtle">
                {selectedEvent.startDate && (
                  <div className="flex items-center gap-2">
                    <Calendar className="h-3.5 w-3.5 text-orbit-gold-dark shrink-0" />
                    <span>Event: {formatEventDate(selectedEvent.startDate)}</span>
                  </div>
                )}
                <div className="flex items-center gap-2">
                  <Clock className="h-3.5 w-3.5 text-orbit-gold-dark shrink-0" />
                  <span>
                    {selectedEvent.registrationClosed
                      ? `Registration closed (${formatEventDate(selectedEvent.deadline)})`
                      : `Registration closes ${formatEventDate(selectedEvent.deadline)}`}
                  </span>
                </div>
                {selectedEvent.location && (
                  <div className="flex items-center gap-2">
                    <MapPin className="h-3.5 w-3.5 text-orbit-gold-dark shrink-0" />
                    <span>{selectedEvent.location}</span>
                  </div>
                )}
              </div>

              {/* Event Tags */}
              {selectedEvent.tags.length > 0 && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {selectedEvent.tags.map((tag) => {
                    const matched = selectedEvent.matchedTags.includes(tag);
                    return (
                      <span
                        key={tag}
                        className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-semibold ${
                          matched
                            ? "border-orbit-gold bg-orbit-gold-light text-orbit-brown"
                            : "border-orbit-border bg-orbit-paper/60 text-orbit-muted"
                        }`}
                      >
                        {matched && <Sparkles className="h-2.5 w-2.5 text-orbit-gold-dark" />}
                        <span>{tag}</span>
                      </span>
                    );
                  })}
                </div>
              )}

              <div className="pt-3 border-t border-orbit-border flex items-center gap-3">
                <Link
                  href={`/opportunities/${selectedEvent.slug}`}
                  className="rounded-xl border border-orbit-border bg-orbit-paper px-4 py-2 text-xs font-semibold text-orbit-brown hover:bg-orbit-paper-dark transition"
                >
                  Details
                </Link>
                {!selectedEvent.registrationClosed && (
                  <a
                    href={selectedEvent.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-orbit-brown px-4 py-2 text-xs font-semibold text-orbit-ivory hover:bg-black transition"
                  >
                    <span>Apply</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </div>
          )}

          {/* Tap-friendly Upcoming Planets List (great on mobile) */}
          <div className="rounded-2xl border border-orbit-border bg-orbit-card p-4 shadow-xs space-y-2.5">
            <p className="text-[11px] font-bold uppercase tracking-wider text-orbit-muted px-1">
              Upcoming Events ({orderedEvents.length})
            </p>
            <div className="max-h-72 overflow-y-auto space-y-1.5 pr-1">
              {orderedEvents.map((ev) => {
                const isSelected = selectedEvent?.id === ev.id;
                return (
                  <button
                    key={ev.id}
                    type="button"
                    onClick={() => setSelectedId(ev.id)}
                    className={`w-full flex items-center justify-between gap-2 rounded-xl border px-3 py-2 text-left text-xs transition ${
                      isSelected
                        ? "border-orbit-gold bg-orbit-gold-light/30 text-orbit-brown font-semibold"
                        : "border-orbit-border/70 bg-orbit-paper/40 text-orbit-subtle hover:bg-orbit-paper"
                    }`}
                  >
                    <span className="truncate">{ev.title}</span>
                    <span className="shrink-0 text-[10px] text-orbit-muted">
                      {ev.registrationClosed
                        ? "Registration closed"
                        : ev.matchCount > 0
                        ? `${ev.matchCount} match${ev.matchCount === 1 ? "" : "es"}`
                        : formatEventDate(ev.deadline)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

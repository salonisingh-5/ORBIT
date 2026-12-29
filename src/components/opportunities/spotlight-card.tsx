"use client";

import { useState } from "react";
import Link from "next/link";
import type { SerializedOpportunity } from "@/components/opportunities/opportunity-card";

interface SpotlightCardProps {
  events: SerializedOpportunity[];
}

const CATEGORY_LABELS: Record<string, string> = {
  HACKATHON: "HACKATHON",
  CTF: "CTF & SECURITY",
  CODING_CONTEST: "CODING CONTEST",
  WORKSHOP: "WORKSHOP",
  INTERNSHIP: "INTERNSHIP",
  COMPETITION: "COMPETITION",
  OTHER: "CAMPUS EVENT",
};

function formatSpotlightDate(opp: SerializedOpportunity): string {
  const raw = opp.startDate || opp.deadline;
  const d = new Date(raw);
  if (isNaN(d.getTime())) return "UPCOMING";
  return d
    .toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    })
    .toUpperCase();
}

export function SpotlightCard({ events }: SpotlightCardProps) {
  const items = events.slice(0, 3);
  const [activeIndex, setActiveIndex] = useState(0);

  if (items.length === 0) {
    return null;
  }

  const safeIndex = activeIndex < items.length ? activeIndex : 0;
  const current = items[safeIndex];
  const categoryLabel =
    CATEGORY_LABELS[current.category] ||
    current.category.replace("_", " ").toUpperCase();
  const dateLabel = formatSpotlightDate(current);

  return (
    <section aria-label="Spotlight" className="mb-14">
      <div className="mb-4 flex items-center justify-between">
        <span className="text-[11px] font-bold uppercase tracking-widest text-orbit-gold">
          SPOTLIGHT —
        </span>
      </div>

      <div className="overflow-hidden rounded-2xl border border-orbit-gold/60 bg-orbit-ivory shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-12">
          {/* Left Navy Art Panel with Gold Planet & Fine Orbit Lines */}
          <div className="relative flex min-h-[210px] items-center justify-center overflow-hidden bg-orbit-navy p-8 md:col-span-5 md:min-h-[270px]">
            <svg
              className="h-full w-full max-w-[260px]"
              viewBox="0 0 260 200"
              fill="none"
              aria-hidden="true"
            >
              {/* Fine concentric & tilted orbit lines */}
              <ellipse
                cx="130"
                cy="100"
                rx="112"
                ry="44"
                stroke="#C5A869"
                strokeOpacity="0.32"
                strokeWidth="0.9"
                transform="rotate(-16 130 100)"
              />
              <ellipse
                cx="130"
                cy="100"
                rx="86"
                ry="30"
                stroke="#C5A869"
                strokeOpacity="0.55"
                strokeWidth="1"
                transform="rotate(14 130 100)"
              />
              <circle
                cx="130"
                cy="100"
                r="66"
                stroke="#C5A869"
                strokeOpacity="0.2"
                strokeWidth="0.8"
                strokeDasharray="3 4"
              />

              {/* Gold Planet */}
              <defs>
                <radialGradient id="orbitSpotlightPlanet" cx="38%" cy="35%" r="65%">
                  <stop offset="0%" stopColor="#E6D2A2" />
                  <stop offset="55%" stopColor="#C5A869" />
                  <stop offset="100%" stopColor="#9A7A3E" />
                </radialGradient>
              </defs>
              <circle cx="130" cy="100" r="24" fill="url(#orbitSpotlightPlanet)" />

              {/* Tilted planetary ring */}
              <ellipse
                cx="130"
                cy="100"
                rx="40"
                ry="11"
                stroke="#E6D2A2"
                strokeOpacity="0.85"
                strokeWidth="1.2"
                transform="rotate(-16 130 100)"
              />

              {/* Orbiting stars / moons */}
              <circle cx="206" cy="76" r="3" fill="#C5A869" />
              <circle cx="56" cy="124" r="2" fill="#E6D2A2" fillOpacity="0.8" />
              <path
                d="M196 134L197.6 138.4L202 140L197.6 141.6L196 146L194.4 141.6L190 140L194.4 138.4Z"
                fill="#C5A869"
              />
            </svg>
          </div>

          {/* Right Content Panel */}
          <div className="flex flex-col justify-center p-7 sm:p-9 md:col-span-7">
            <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-orbit-gold-dark">
              <span>{categoryLabel}</span>
              <span aria-hidden="true">•</span>
              <span>{dateLabel}</span>
            </div>

            <h2 className="mt-3 font-serif text-2xl font-bold leading-tight tracking-tight text-orbit-navy sm:text-3xl">
              {current.title}
            </h2>

            <div className="my-4 h-[2px] w-12 bg-orbit-gold" aria-hidden="true" />

            <p className="truncate font-serif text-sm italic text-orbit-subtle sm:text-base">
              {current.description}
            </p>

            <div className="mt-6">
              <Link
                href={`/opportunities/${current.slug}`}
                className="inline-flex items-center gap-2 rounded-full bg-orbit-navy px-6 py-2.5 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-orbit-navy-light"
              >
                <span>View details</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Slim clickable line indicators (no auto-play) */}
      {items.length > 1 && (
        <div
          className="mt-4 flex items-center justify-center gap-2.5"
          role="tablist"
          aria-label="Spotlight events"
        >
          {items.map((item, idx) => {
            const isSelected = idx === safeIndex;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-label={`Spotlight ${idx + 1}: ${item.title}`}
                onClick={() => setActiveIndex(idx)}
                className={`h-1 rounded-full transition-all ${
                  isSelected
                    ? "w-8 bg-orbit-navy"
                    : "w-4 bg-orbit-border-strong hover:bg-orbit-gold"
                }`}
              />
            );
          })}
        </div>
      )}
    </section>
  );
}

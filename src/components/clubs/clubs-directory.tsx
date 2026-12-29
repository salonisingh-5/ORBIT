"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Search,
  ExternalLink,
  Calendar,
  Building2,
  ArrowRight,
  X,
} from "lucide-react";
import { CLUB_CATEGORIES, type ClubCategory } from "@/lib/club-directory";
import { formatEventDate } from "@/lib/date-utils";

export interface ClubUpcomingEvent {
  id: string;
  title: string;
  slug: string;
  startDate: string | null;
  deadline: string;
}

export interface ClubDirectoryItem {
  id: string;
  name: string;
  slug: string;
  category: ClubCategory;
  description: string | null;
  websiteUrl: string | null;
  upcomingEvents: ClubUpcomingEvent[];
}

interface ClubsDirectoryProps {
  clubs: ClubDirectoryItem[];
}

const CATEGORY_BADGE_STYLES: Record<ClubCategory, string> = {
  Technical: "border-orbit-border bg-orbit-paper text-orbit-brown",
  Entrepreneurship: "border-orbit-gold/50 bg-orbit-gold-light/60 text-orbit-gold-dark",
  Cultural: "border-amber-200 bg-amber-50 text-amber-900",
  Service: "border-emerald-200 bg-emerald-50 text-emerald-900",
};

export function ClubsDirectory({ clubs }: ClubsDirectoryProps) {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<"ALL" | ClubCategory>("ALL");

  const categoryCounts = useMemo(() => {
    const counts: Record<ClubCategory, number> = {
      Technical: 0,
      Entrepreneurship: 0,
      Cultural: 0,
      Service: 0,
    };
    for (const club of clubs) {
      counts[club.category]++;
    }
    return counts;
  }, [clubs]);

  const filteredClubs = useMemo(() => {
    const q = search.trim().toLowerCase();
    return clubs.filter((club) => {
      if (selectedCategory !== "ALL" && club.category !== selectedCategory) {
        return false;
      }
      if (!q) return true;
      const haystack = `${club.name} ${club.description ?? ""} ${club.category}`.toLowerCase();
      return haystack.includes(q);
    });
  }, [clubs, search, selectedCategory]);

  return (
    <div className="space-y-8">
      {/* Search & Category Filter Bar */}
      <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
        {/* Search Input */}
        <div className="relative flex-1 max-w-md">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-orbit-muted" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search clubs or teams..."
            className="w-full rounded-xl border border-orbit-border bg-orbit-card py-2.5 pl-10 pr-9 text-sm text-orbit-brown placeholder:text-orbit-muted focus:border-orbit-gold focus:outline-none focus:ring-2 focus:ring-orbit-gold/20"
          />
          {search && (
            <button
              type="button"
              onClick={() => setSearch("")}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded p-0.5 text-orbit-muted hover:text-orbit-brown"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        {/* Category Filter Chips */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setSelectedCategory("ALL")}
            className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition border ${
              selectedCategory === "ALL"
                ? "bg-orbit-brown text-orbit-ivory border-orbit-brown shadow-xs"
                : "bg-orbit-card text-orbit-subtle border-orbit-border hover:bg-orbit-paper hover:text-orbit-brown"
            }`}
          >
            All ({clubs.length})
          </button>

          {CLUB_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition border ${
                selectedCategory === category
                  ? "bg-orbit-brown text-orbit-ivory border-orbit-brown shadow-xs"
                  : "bg-orbit-card text-orbit-subtle border-orbit-border hover:bg-orbit-paper hover:text-orbit-brown"
              }`}
            >
              {category} ({categoryCounts[category]})
            </button>
          ))}
        </div>
      </div>

      {/* Results Grid */}
      {filteredClubs.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-orbit-border bg-orbit-paper/40 p-12 text-center">
          <Building2 className="mx-auto h-8 w-8 text-orbit-muted mb-3" />
          <h3 className="font-serif text-lg font-bold text-orbit-brown">
            No matching clubs found
          </h3>
          <p className="mt-1 text-xs text-orbit-subtle">
            Try clearing your search or selecting a different category.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredClubs.map((club) => (
            <article
              key={club.id}
              className="flex flex-col justify-between rounded-2xl border border-orbit-border bg-orbit-card p-6 shadow-xs transition hover:border-orbit-gold/60 hover:shadow-sm"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <h2 className="font-serif text-lg font-bold text-orbit-brown leading-snug">
                    {club.name}
                  </h2>
                  <span
                    className={`shrink-0 rounded-full border px-2.5 py-0.5 text-[10px] font-semibold ${CATEGORY_BADGE_STYLES[club.category]}`}
                  >
                    {club.category}
                  </span>
                </div>

                <p className="text-xs text-orbit-subtle leading-relaxed">
                  {club.description || `${club.category} club at RV College of Engineering.`}
                </p>

                {club.upcomingEvents.length > 0 && (
                  <div className="pt-2 border-t border-orbit-border/60 space-y-2">
                    <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-orbit-gold-dark">
                      <Calendar className="h-3 w-3" />
                      <span>Upcoming Events ({club.upcomingEvents.length})</span>
                    </span>
                    <ul className="space-y-1.5">
                      {club.upcomingEvents.slice(0, 3).map((ev) => (
                        <li key={ev.id}>
                          <Link
                            href={`/opportunities/${ev.slug}`}
                            className="group flex items-center justify-between gap-2 rounded-lg bg-orbit-paper/60 px-2.5 py-1.5 text-xs text-orbit-brown hover:bg-orbit-paper transition"
                          >
                            <span className="truncate font-medium group-hover:text-orbit-gold-dark">
                              {ev.title}
                            </span>
                            <span className="shrink-0 text-[10px] text-orbit-muted flex items-center gap-1">
                              {ev.startDate ? formatEventDate(ev.startDate) : formatEventDate(ev.deadline)}
                              <ArrowRight className="h-3 w-3" />
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <div className="mt-5 pt-3 border-t border-orbit-border/60 flex items-center justify-between">
                {club.websiteUrl ? (
                  <a
                    href={club.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-orbit-brown hover:text-orbit-gold-dark transition"
                  >
                    <span>Visit Club Website</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <span className="text-xs text-orbit-muted">RVCE Campus</span>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

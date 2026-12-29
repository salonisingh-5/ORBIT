"use client";

import { useState } from "react";
import Link from "next/link";
import { useSession } from "next-auth/react";
import { Check, Sparkles, Orbit, Save } from "lucide-react";
import {
  EVENT_TYPE_INTERESTS,
  TOPIC_INTERESTS,
  type SpaceAvatarId,
} from "@/lib/orbit";
import {
  SpaceAvatar,
  SPACE_AVATAR_OPTIONS,
} from "@/components/orbit/space-avatar";

interface ProfilePreferencesProps {
  initialInterests: string[];
  initialAvatarId: string | null;
  userName: string;
  userEmail: string;
  initials: string;
}

export function ProfilePreferences({
  initialInterests,
  initialAvatarId,
  userName,
  userEmail,
  initials,
}: ProfilePreferencesProps) {
  const { update } = useSession();
  const [interests, setInterests] = useState<string[]>(initialInterests);
  const [avatarId, setAvatarId] = useState<SpaceAvatarId>(
    (initialAvatarId as SpaceAvatarId) || "default"
  );
  const [saving, setSaving] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const toggleInterest = (chip: string) => {
    setStatusMessage(null);
    setInterests((prev) =>
      prev.includes(chip) ? prev.filter((item) => item !== chip) : [...prev, chip]
    );
  };

  const handleSave = async () => {
    setSaving(true);
    setStatusMessage(null);
    try {
      const res = await fetch("/api/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          interests,
          avatarId: avatarId === "default" ? null : avatarId,
        }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Failed to save preferences.");
      }

      const saved = await res.json();
      setInterests(saved.interests);
      setAvatarId(saved.avatarId || "default");

      await update({
        avatarId: saved.avatarId === "default" ? null : saved.avatarId,
      });

      setStatusMessage({
        type: "success",
        text: "Saved your interests and avatar.",
      });
    } catch (err) {
      setStatusMessage({
        type: "error",
        text: err instanceof Error ? err.message : "Could not save preferences.",
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Profile Summary Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-orbit-border bg-orbit-card p-6 shadow-xs">
        <div className="flex items-center gap-4">
          <SpaceAvatar avatarId={avatarId} initials={initials} size="xl" />
          <div>
            <h2 className="font-serif text-xl font-bold text-orbit-brown">
              {userName}
            </h2>
            <p className="text-xs font-mono text-orbit-muted mt-0.5">
              {userEmail}
            </p>
            <p className="text-xs text-orbit-subtle mt-1">
              {interests.length === 0
                ? "Select interests below to highlight matching planets in Orbit View."
                : `${interests.length} interest${interests.length === 1 ? "" : "s"} selected`}
            </p>
          </div>
        </div>

        <Link
          href="/orbit"
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-orbit-border bg-orbit-paper px-4 py-2.5 text-xs font-semibold text-orbit-brown hover:bg-orbit-paper-dark transition"
        >
          <Orbit className="h-4 w-4 text-orbit-gold-dark" />
          <span>Open Orbit View</span>
        </Link>
      </div>

      {/* Choose Avatar */}
      <section className="rounded-2xl border border-orbit-border bg-orbit-card p-6 shadow-xs space-y-4">
        <div>
          <h3 className="font-serif text-lg font-bold text-orbit-brown">
            Choose Avatar
          </h3>
          <p className="text-xs text-orbit-subtle mt-0.5">
            Appears in the top bar, on your profile, and at the centre of your Orbit View.
          </p>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-9 gap-3">
          {SPACE_AVATAR_OPTIONS.map((option) => {
            const isSelected = avatarId === option.id;
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => {
                  setAvatarId(option.id);
                  setStatusMessage(null);
                }}
                className={`flex flex-col items-center gap-2 rounded-xl border p-3 text-center transition ${
                  isSelected
                    ? "border-orbit-gold bg-orbit-gold-light/30 ring-2 ring-orbit-gold/30"
                    : "border-orbit-border bg-orbit-paper/40 hover:bg-orbit-paper"
                }`}
              >
                <SpaceAvatar
                  avatarId={option.id}
                  initials={initials}
                  size="lg"
                />
                <span className="text-[11px] font-medium text-orbit-brown leading-tight">
                  {option.label}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* My Interests */}
      <section className="rounded-2xl border border-orbit-border bg-orbit-card p-6 shadow-xs space-y-6">
        <div>
          <h3 className="font-serif text-lg font-bold text-orbit-brown">
            My Interests
          </h3>
          <p className="text-xs text-orbit-subtle mt-0.5">
            Matching events appear larger and brighter in Orbit View.
          </p>
        </div>

        <div className="space-y-2.5">
          <p className="text-[11px] font-bold uppercase tracking-wider text-orbit-muted">
            Event Types
          </p>
          <div className="flex flex-wrap gap-2">
            {EVENT_TYPE_INTERESTS.map((chip) => {
              const selected = interests.includes(chip);
              return (
                <button
                  key={chip}
                  type="button"
                  onClick={() => toggleInterest(chip)}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                    selected
                      ? "border-orbit-brown bg-orbit-brown text-orbit-ivory shadow-xs"
                      : "border-orbit-border bg-orbit-paper/50 text-orbit-brown hover:bg-orbit-paper"
                  }`}
                >
                  {selected && <Check className="h-3.5 w-3.5 text-orbit-gold" />}
                  <span>{chip}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-2.5">
          <p className="text-[11px] font-bold uppercase tracking-wider text-orbit-muted">
            Topics
          </p>
          <div className="flex flex-wrap gap-2">
            {TOPIC_INTERESTS.map((chip) => {
              const selected = interests.includes(chip);
              return (
                <button
                  key={chip}
                  type="button"
                  onClick={() => toggleInterest(chip)}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                    selected
                      ? "border-orbit-gold-dark bg-orbit-gold-light text-orbit-brown shadow-xs"
                      : "border-orbit-border bg-orbit-paper/50 text-orbit-brown hover:bg-orbit-paper"
                  }`}
                >
                  {selected && <Sparkles className="h-3.5 w-3.5 text-orbit-gold-dark" />}
                  <span>{chip}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="pt-4 border-t border-orbit-border flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            {statusMessage && (
              <p
                className={`text-xs font-medium ${
                  statusMessage.type === "success"
                    ? "text-emerald-700"
                    : "text-red-700"
                }`}
              >
                {statusMessage.text}
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={handleSave}
            disabled={saving}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-orbit-brown px-5 py-2.5 text-xs font-semibold text-orbit-ivory shadow-sm transition hover:bg-black disabled:opacity-60"
          >
            <Save className="h-4 w-4 text-orbit-gold" />
            <span>{saving ? "Saving..." : "Save Preferences"}</span>
          </button>
        </div>
      </section>
    </div>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import {
  Sparkles,
  Calendar,
  Bookmark,
  Bell,
  ShieldCheck,
  GraduationCap,
  Building2,
  UserCog,
  Compass,
} from "lucide-react";

export const metadata: Metadata = {
  title: "About ORBIT | RVCE",
  description:
    "How ORBIT centralizes RV College of Engineering hackathons, workshops, competitions, and club announcements.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-10 sm:px-6 lg:px-8 space-y-12">
      {/* Header */}
      <section className="border-b border-orbit-border pb-8 space-y-3">
        <div className="inline-flex items-center gap-2 rounded-full border border-orbit-border bg-orbit-card px-3 py-1 text-xs font-semibold text-orbit-gold-dark">
          <Sparkles className="h-3.5 w-3.5 text-orbit-gold" />
          <span>About ORBIT</span>
        </div>

        <h1 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-orbit-brown">
          One Campus Hub for RVCE Opportunities
        </h1>

        <p className="text-sm sm:text-base text-orbit-subtle max-w-3xl leading-relaxed">
          ORBIT is a centralized platform built for RV College of Engineering students and clubs to publish, discover, and track hackathons, CTFs, coding contests, workshops, and campus competitions in one place.
        </p>
      </section>

      {/* The Problem It Solves */}
      <section className="rounded-2xl border border-orbit-border bg-orbit-card p-6 sm:p-8 shadow-xs space-y-3">
        <h2 className="font-serif text-2xl font-bold text-orbit-brown">
          The Problem ORBIT Solves
        </h2>
        <p className="text-sm text-orbit-subtle leading-relaxed">
          Campus event announcements at RVCE are spread across WhatsApp groups, Instagram posts, department notice boards, and separate Google Forms. Students regularly miss registration deadlines or overlap events because there is no single searchable schedule across clubs.
        </p>
        <p className="text-sm text-orbit-subtle leading-relaxed">
          ORBIT brings approved opportunities from campus clubs into a single feed and IST calendar with direct links to each club&apos;s official registration portal.
        </p>
      </section>

      {/* Features That Work */}
      <section className="space-y-5">
        <h2 className="font-serif text-2xl font-bold text-orbit-brown">
          Core Features
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="rounded-2xl border border-orbit-border bg-orbit-card p-5 space-y-2">
            <div className="flex items-center gap-2 text-orbit-brown font-semibold text-sm">
              <Compass className="h-4 w-4 text-orbit-gold-dark" />
              <span>Opportunity Feed</span>
            </div>
            <p className="text-xs text-orbit-subtle leading-relaxed">
              Browse approved hackathons, CTFs, coding contests, workshops, and competitions with live keyword search, category filters, and sorting by deadline or newest.
            </p>
          </div>

          <div className="rounded-2xl border border-orbit-border bg-orbit-card p-5 space-y-2">
            <div className="flex items-center gap-2 text-orbit-brown font-semibold text-sm">
              <Calendar className="h-4 w-4 text-orbit-gold-dark" />
              <span>IST Campus Calendar</span>
            </div>
            <p className="text-xs text-orbit-subtle leading-relaxed">
              Month grid and agenda views in Asia/Kolkata (IST) showing each event on its start date, with a date inspector for quick Apply and Details links.
            </p>
          </div>

          <div className="rounded-2xl border border-orbit-border bg-orbit-card p-5 space-y-2">
            <div className="flex items-center gap-2 text-orbit-brown font-semibold text-sm">
              <Bookmark className="h-4 w-4 text-orbit-gold-dark" />
              <span>Saved Bookmarks</span>
            </div>
            <p className="text-xs text-orbit-subtle leading-relaxed">
              Signed-in students can bookmark opportunities to track them in their personal Saved list and filter the calendar to &ldquo;My Saved Only&rdquo;.
            </p>
          </div>

          <div className="rounded-2xl border border-orbit-border bg-orbit-card p-5 space-y-2">
            <div className="flex items-center gap-2 text-orbit-brown font-semibold text-sm">
              <Bell className="h-4 w-4 text-orbit-gold-dark" />
              <span>In-App &amp; Email Reminders</span>
            </div>
            <p className="text-xs text-orbit-subtle leading-relaxed">
              Automated deadline notifications appear in the navbar bell and send email reminders for bookmarked opportunities before registration closes.
            </p>
          </div>
        </div>
      </section>

      {/* Roles */}
      <section className="space-y-5">
        <h2 className="font-serif text-2xl font-bold text-orbit-brown">
          User Roles
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="rounded-2xl border border-orbit-border bg-orbit-paper/60 p-5 space-y-2">
            <div className="flex items-center gap-2 font-semibold text-sm text-orbit-brown">
              <GraduationCap className="h-4 w-4 text-orbit-gold-dark" />
              <span>Student</span>
            </div>
            <p className="text-xs text-orbit-subtle leading-relaxed">
              Default role for signed-in <span className="font-mono">@rvce.edu.in</span> accounts. Can browse the feed, use the calendar, bookmark events, and receive deadline notifications.
            </p>
          </div>

          <div className="rounded-2xl border border-orbit-border bg-orbit-paper/60 p-5 space-y-2">
            <div className="flex items-center gap-2 font-semibold text-sm text-orbit-brown">
              <Building2 className="h-4 w-4 text-amber-700" />
              <span>Club Owner</span>
            </div>
            <p className="text-xs text-orbit-subtle leading-relaxed">
              Assigned to verified club representatives. Grants access to the Club Portal to create, edit, and manage opportunities for their assigned club.
            </p>
          </div>

          <div className="rounded-2xl border border-orbit-border bg-orbit-paper/60 p-5 space-y-2">
            <div className="flex items-center gap-2 font-semibold text-sm text-orbit-brown">
              <UserCog className="h-4 w-4 text-red-700" />
              <span>Admin</span>
            </div>
            <p className="text-xs text-orbit-subtle leading-relaxed">
              Campus administrators who review and approve submitted opportunities, manage the club directory, and assign Club Owner or Admin roles in the Admin Console.
            </p>
          </div>
        </div>
      </section>

      {/* RVCE Google Sign-In */}
      <section className="rounded-2xl border border-orbit-border bg-orbit-card p-6 sm:p-8 shadow-xs space-y-4">
        <div className="flex items-center gap-2.5">
          <ShieldCheck className="h-5 w-5 text-emerald-700" />
          <h2 className="font-serif text-2xl font-bold text-orbit-brown">
            RVCE Google Sign-In &amp; How It Works
          </h2>
        </div>

        <p className="text-sm text-orbit-subtle leading-relaxed">
          ORBIT uses NextAuth with Google OAuth restricted to verified <span className="font-mono font-medium text-orbit-brown">@rvce.edu.in</span> Google Workspace accounts (<code className="rounded bg-orbit-paper px-1.5 py-0.5 text-xs">hd: &quot;rvce.edu.in&quot;</code>).
        </p>

        <ol className="list-decimal list-inside space-y-2 text-xs sm:text-sm text-orbit-subtle leading-relaxed">
          <li>Click <strong className="text-orbit-brown">Sign In</strong> in the navbar and choose your <span className="font-mono">@rvce.edu.in</span> Google account.</li>
          <li>NextAuth verifies that your Google account email is verified and ends with <span className="font-mono">@rvce.edu.in</span>; personal Gmail accounts are rejected.</li>
          <li>On first sign-in, your account is stored with the <strong className="text-orbit-brown">Student</strong> role (or elevated automatically if configured as an admin or assigned a club by an administrator).</li>
        </ol>

        <div className="pt-2 flex flex-wrap gap-3">
          <Link
            href="/"
            className="rounded-xl bg-orbit-brown px-4 py-2 text-xs font-semibold text-orbit-ivory hover:bg-black transition"
          >
            Explore Opportunity Feed
          </Link>
          <Link
            href="/clubs"
            className="rounded-xl border border-orbit-border bg-orbit-paper px-4 py-2 text-xs font-semibold text-orbit-brown hover:bg-orbit-paper-dark transition"
          >
            Browse RVCE Clubs
          </Link>
          <Link
            href="/calendar"
            className="rounded-xl border border-orbit-border bg-orbit-paper px-4 py-2 text-xs font-semibold text-orbit-brown hover:bg-orbit-paper-dark transition"
          >
            Open Campus Calendar
          </Link>
        </div>
      </section>
    </div>
  );
}

import type { SerializedOpportunity } from "@/components/opportunities/opportunity-card";

export interface CalendarDay {
  date: Date;
  dateKey: string; // YYYY-MM-DD
  dayNumber: number;
  isCurrentMonth: boolean;
  isToday: boolean;
  isPast: boolean;
}

export interface DaySchedule {
  date: Date;
  dateKey: string;
  deadlines: SerializedOpportunity[];
  events: SerializedOpportunity[];
  totalCount: number;
}

export const IST_TIME_ZONE = "Asia/Kolkata";

const istFormatter = new Intl.DateTimeFormat("en-US", {
  timeZone: IST_TIME_ZONE,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

/**
 * Extracts year, 0-indexed month, day, and YYYY-MM-DD key in IST (Asia/Kolkata).
 */
export function getISTDateParts(input: Date | string = new Date()): {
  year: number;
  month: number;
  day: number;
  dateKey: string;
} {
  const d = typeof input === "string" ? new Date(input) : input;
  const parts = istFormatter.formatToParts(d);
  const yearStr = parts.find((p) => p.type === "year")?.value ?? "1970";
  const monthStr = parts.find((p) => p.type === "month")?.value ?? "01";
  const dayStr = parts.find((p) => p.type === "day")?.value ?? "01";

  return {
    year: Number(yearStr),
    month: Number(monthStr) - 1,
    day: Number(dayStr),
    dateKey: `${yearStr}-${monthStr}-${dayStr}`,
  };
}

/**
 * Converts a Date or ISO string into an IST 'YYYY-MM-DD' key for reliable day comparisons.
 */
export function formatDateKey(input: Date | string): string {
  return getISTDateParts(input).dateKey;
}

/**
 * Checks if two dates represent the same calendar day.
 */
export function isSameDay(d1: Date | string, d2: Date | string): boolean {
  return formatDateKey(d1) === formatDateKey(d2);
}

function makeCalendarDay(
  targetYear: number,
  targetMonth: number,
  targetDay: number,
  isCurrentMonth: boolean,
  todayKey: string
): CalendarDay {
  const utcDate = new Date(Date.UTC(targetYear, targetMonth, targetDay));
  const y = utcDate.getUTCFullYear();
  const m = utcDate.getUTCMonth();
  const d = utcDate.getUTCDate();
  const dateKey = `${y}-${String(m + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;

  return {
    date: new Date(`${dateKey}T12:00:00+05:30`),
    dateKey,
    dayNumber: d,
    isCurrentMonth,
    isToday: dateKey === todayKey,
    isPast: dateKey < todayKey,
  };
}

/**
 * Generates the 35 or 42 grid cells for displaying a standard month view.
 * @param year e.g. 2026
 * @param month 0-indexed month (0 = Jan, 9 = Oct)
 * @param todayKey Optional IST 'YYYY-MM-DD' key to keep SSR and client hydration identical
 */
export function getCalendarDays(
  year: number,
  month: number,
  todayKey?: string
): CalendarDay[] {
  const firstDayOfMonth = new Date(Date.UTC(year, month, 1));
  const lastDayOfMonth = new Date(Date.UTC(year, month + 1, 0));

  const startDayOfWeek = firstDayOfMonth.getUTCDay(); // 0 = Sunday
  const daysInMonth = lastDayOfMonth.getUTCDate();

  const days: CalendarDay[] = [];
  const resolvedTodayKey = todayKey ?? formatDateKey(new Date());

  // 1. Previous month padding days
  const prevMonthLastDay = new Date(Date.UTC(year, month, 0)).getUTCDate();
  for (let i = startDayOfWeek - 1; i >= 0; i--) {
    const dayNum = prevMonthLastDay - i;
    days.push(makeCalendarDay(year, month - 1, dayNum, false, resolvedTodayKey));
  }

  // 2. Current month days
  for (let dayNum = 1; dayNum <= daysInMonth; dayNum++) {
    days.push(makeCalendarDay(year, month, dayNum, true, resolvedTodayKey));
  }

  // 3. Next month padding days to complete full 7-day rows (up to 35 or 42 cells)
  const remainingCells = (7 - (days.length % 7)) % 7;
  // If we only have 28 or 35 days and need another row for visual consistency, standard is 35 or 42
  const targetTotal = days.length + remainingCells < 35 ? 35 : days.length + remainingCells;
  const trailingNeeded = targetTotal - days.length;

  for (let dayNum = 1; dayNum <= trailingNeeded; dayNum++) {
    days.push(makeCalendarDay(year, month + 1, dayNum, false, resolvedTodayKey));
  }

  return days;
}

/**
 * Returns opportunities that start on this IST date.
 */
export function getOpportunitiesForDate(
  dateKey: string,
  opportunities: SerializedOpportunity[]
): DaySchedule {
  const deadlines: SerializedOpportunity[] = [];
  const events: SerializedOpportunity[] = [];

  for (const opp of opportunities) {
    if (opp.startDate && formatDateKey(opp.startDate) === dateKey) {
      events.push(opp);
    }
  }

  const date = new Date(`${dateKey}T12:00:00+05:30`);

  return {
    date,
    dateKey,
    deadlines,
    events,
    totalCount: events.length,
  };
}

/**
 * Groups opportunities by their start dates chronologically for the Agenda view.
 */
export function getAgendaItems(
  opportunities: SerializedOpportunity[]
): Array<{
  dateKey: string;
  date: Date;
  deadlines: SerializedOpportunity[];
  events: SerializedOpportunity[];
}> {
  const map = new Map<
    string,
    { date: Date; deadlines: SerializedOpportunity[]; events: SerializedOpportunity[] }
  >();

  for (const opp of opportunities) {
    if (!opp.startDate) continue;
    const sKey = formatDateKey(opp.startDate);
    if (!map.has(sKey)) {
      map.set(sKey, { date: new Date(opp.startDate), deadlines: [], events: [] });
    }
    map.get(sKey)!.events.push(opp);
  }

  // Convert to sorted array by date
  return Array.from(map.entries())
    .map(([dateKey, val]) => ({
      dateKey,
      date: val.date,
      deadlines: val.deadlines,
      events: val.events,
    }))
    .sort((a, b) => a.date.getTime() - b.date.getTime());
}

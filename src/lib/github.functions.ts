import { createServerFn } from "@tanstack/react-start";

import { calendarStart, contributionLevels, contributionTotal } from "@/data/contributions";
import { profile } from "@/data/profile";

export type Contributions = { start: string; levels: string; total: number };

const fallback: Contributions = {
  start: calendarStart,
  levels: contributionLevels,
  total: contributionTotal,
};

/** Reads GitHub's public contributions page; the shape the profile graph is built from. */
export function parseContributions(html: string): Contributions | undefined {
  const days: { date: string; level: string; id: string }[] = [];
  for (const [tag] of html.matchAll(/<td\b[^>]*ContributionCalendar-day[^>]*>/g)) {
    const date = /data-date="([\d-]+)"/.exec(tag)?.[1];
    const level = /data-level="(\d)"/.exec(tag)?.[1];
    const id = /\bid="([^"]+)"/.exec(tag)?.[1];
    if (date && level && id) days.push({ date, level, id });
  }
  if (days.length < 300) return undefined;
  days.sort((a, b) => a.date.localeCompare(b.date));

  const counts = new Map<string, number>();
  for (const [, id, count] of html.matchAll(/for="([^"]+)"[^>]*>([\d,]+) contributions? on/g)) {
    counts.set(id!, Number(count!.replace(/,/g, "")));
  }
  return {
    start: days[0]!.date,
    levels: days.map((day) => day.level).join(""),
    total: days.reduce((sum, day) => sum + (counts.get(day.id) ?? 0), 0),
  };
}

// ponytail: per-process cache; fine for one container.
let cached: { at: number; data: Contributions } | undefined;
const ttlMs = 60 * 60 * 1000;

export const getContributions = createServerFn({ method: "GET" }).handler(async () => {
  if (cached && Date.now() - cached.at < ttlMs) return cached.data;
  try {
    const res = await fetch(`https://github.com/users/${profile.github.user}/contributions`, {
      signal: AbortSignal.timeout(5000),
    });
    const data = res.ok ? parseContributions(await res.text()) : undefined;
    if (!data) return cached?.data ?? fallback;
    cached = { at: Date.now(), data };
    return data;
  } catch {
    return cached?.data ?? fallback;
  }
});

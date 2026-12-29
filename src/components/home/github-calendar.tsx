import { useState, type PointerEvent } from "react";

import { profile } from "@/data/profile";
import type { Contributions } from "@/lib/github.functions";
import { cn } from "@/lib/utils";

import { BrandIcon } from "./brand-icon";
import { MoreLink, SectionHeading } from "./section-heading";

const levelColors = [
  "bg-foreground/8",
  "bg-foreground/25",
  "bg-foreground/45",
  "bg-foreground/70",
  "bg-foreground",
];
const levelNames = ["No", "Light", "Steady", "High", "Very high"];

type Tip = { text: string; x: number; y: number; right: boolean };

export function GithubCalendar({ contributions }: { contributions: Contributions }) {
  const dayMs = 86_400_000;
  const start = Date.parse(`${contributions.start}T00:00:00Z`);
  const days = Array.from(contributions.levels, (level, index) => ({
    level: Number(level),
    date: new Date(start + index * dayMs),
  }));
  const weekCount = Math.ceil(days.length / 7);
  const mobileFrom = Math.ceil(weekCount / 2);

  const monthLabels = days.flatMap(({ date }, index) =>
    date.getUTCDate() === 1
      ? [
          {
            week: Math.floor(index / 7),
            label: date.toLocaleDateString("en-US", { month: "short", timeZone: "UTC" }),
          },
        ]
      : [],
  );

  /** Two halves side by side; phones show only the recent one. */
  const halves = [
    { from: 0, to: mobileFrom, className: "max-sm:hidden" },
    { from: mobileFrom, to: weekCount, className: "" },
  ];

  const [tip, setTip] = useState<Tip | null>(null);

  const track = (event: PointerEvent<HTMLDivElement>) => {
    const cell = event.target instanceof HTMLElement ? event.target.dataset["day"] : undefined;
    const day = cell === undefined ? undefined : days[Number(cell)];
    if (!day || !(event.target instanceof HTMLElement)) return setTip(null);
    const box = event.currentTarget.getBoundingClientRect();
    const target = event.target.getBoundingClientRect();
    const x = target.left - box.left + target.width / 2;
    const date = day.date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      timeZone: "UTC",
    });
    setTip({
      text: `${levelNames[day.level] ?? "No"} activity · ${date}`,
      x,
      y: target.top - box.top,
      right: x > box.width / 2,
    });
  };

  return (
    <section id="github" className="scroll-mt-8 pt-16">
      <SectionHeading title="GitHub">
        <MoreLink href={profile.github.href} arrow="out">
          <BrandIcon name="github" className="size-3.5" />
          {profile.github.user}
        </MoreLink>
      </SectionHeading>
      <div className="rounded-2xl bg-card p-5 shadow-surface sm:p-6">
        <p className="text-sm text-muted-foreground">
          <span className="font-medium text-foreground tabular-nums">
            {contributions.total.toLocaleString("en-US")}
          </span>{" "}
          contributions in the last year
        </p>
        <div
          role="img"
          aria-label="GitHub contributions for each day of the last year"
          className="relative mt-4 flex gap-2 text-[10px] leading-none text-muted-foreground"
          onPointerMove={track}
          onPointerLeave={() => setTip(null)}
        >
          <div className="grid shrink-0 grid-rows-[1rem_repeat(7,minmax(0,1fr))] items-center">
            {["", "", "Mon", "", "Wed", "", "Fri", ""].map((label, index) => (
              <span key={index}>{label}</span>
            ))}
          </div>
          <div className="flex min-w-0 flex-1">
            {halves.map(({ from, to, className }) => (
              <div
                key={from}
                className={cn("min-w-0 basis-0", className)}
                style={{ flexGrow: to - from }}
              >
                <div className="relative h-4">
                  {monthLabels
                    .filter(({ week }) => week >= from && week < to)
                    .map(({ week, label }, index) => (
                      <span
                        key={index}
                        className="absolute bottom-1 whitespace-nowrap"
                        style={{ left: `calc(${((week - from) / (to - from)) * 100}% + 1.5px)` }}
                      >
                        {label}
                      </span>
                    ))}
                </div>
                <div
                  className="grid grid-flow-col grid-rows-[repeat(7,auto)]"
                  style={{ gridTemplateColumns: `repeat(${to - from}, minmax(0, 1fr))` }}
                >
                  {days.slice(from * 7, to * 7).map(({ level }, index) => (
                    <span
                      key={index}
                      data-day={from * 7 + index}
                      data-level={level}
                      className={cn(
                        "aspect-square rounded-[3.5px] border-[1.5px] border-transparent bg-clip-padding",
                        levelColors[level],
                      )}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
          {tip && (
            <span
              className={cn(
                "pointer-events-none absolute z-10 rounded-md bg-popover px-2 py-1.5 text-xs whitespace-nowrap text-popover-foreground shadow-surface-hover",
                tip.right ? "-translate-x-full" : "",
              )}
              style={{ left: tip.x, top: tip.y - 32 }}
            >
              {tip.text}
            </span>
          )}
        </div>
        <div
          aria-hidden="true"
          className="mt-3 flex items-center justify-end gap-1.5 text-[11px] text-muted-foreground"
        >
          Less
          {levelColors.map((color, level) => (
            <span key={color} data-level={level} className={cn("size-2.5 rounded-[2px]", color)} />
          ))}
          More
        </div>
      </div>
    </section>
  );
}

import { ArrowUpRight } from "lucide-react";

import { revenueSeries } from "@/data/revenue";
import { startups, type Startup } from "@/data/startups";
import { formatDollars } from "@/lib/revenue";

import { SectionHeading } from "./section-heading";
import { Sparkline } from "./sparkline";

function StartupCard({ startup, mrr }: { startup: Startup; mrr: number }) {
  const values = revenueSeries.find((item) => item.slug === startup.slug)?.values;
  return (
    <article className="relative flex h-full flex-col rounded-2xl bg-card p-5 shadow-surface transition-shadow duration-150 has-[a:hover]:shadow-surface-hover has-focus-visible:ring-3 has-focus-visible:ring-ring/50">
      <div className="flex items-center gap-3">
        {startup.icon && (
          <img
            src={startup.icon}
            alt=""
            width={28}
            height={28}
            loading="lazy"
            className="size-7 shrink-0 rounded-md object-contain"
          />
        )}
        <h3 className="min-w-0 flex-1 font-semibold tracking-tight">
          <a
            href={startup.href}
            target="_blank"
            rel="noopener"
            className="group/link flex items-center gap-1 after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-hidden"
          >
            <span className="truncate decoration-foreground/30 underline-offset-4 group-hover/link:underline">
              {startup.name}
            </span>
            <span className="sr-only"> (opens in a new tab)</span>
            <ArrowUpRight
              aria-hidden="true"
              className="size-4 shrink-0 opacity-0 transition-[opacity,translate] duration-150 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 group-hover/link:opacity-100"
            />
          </a>
        </h3>
        <span className="shrink-0 rounded-full bg-muted px-2 py-0.5 text-xs font-medium tabular-nums">
          {formatDollars(mrr)}/mo<span className="sr-only"> in the last 30 days</span>
        </span>
      </div>
      <p className="mt-2 line-clamp-2 text-sm text-pretty text-muted-foreground">
        {startup.tagline}
      </p>
      {values && (
        <div className="relative z-10 mt-auto pt-5">
          <Sparkline values={values} />
        </div>
      )}
    </article>
  );
}

function StartupRow({ startup }: { startup: Startup }) {
  return (
    <article className="relative -mx-3 flex items-start gap-3 rounded-xl p-3 transition-colors duration-150 hover:bg-muted/60">
      {startup.icon ? (
        <img
          src={startup.icon}
          alt=""
          width={24}
          height={24}
          loading="lazy"
          className="mt-0.5 size-6 shrink-0 rounded-md object-contain"
        />
      ) : (
        <span aria-hidden="true" className="mt-0.5 size-6 shrink-0 rounded-md bg-muted" />
      )}
      <div className="min-w-0">
        <h3 className="flex items-center gap-2 font-medium tracking-tight">
          {startup.href ? (
            <a
              href={startup.href}
              target="_blank"
              rel="noopener"
              className="truncate after:absolute after:inset-0 after:rounded-xl"
            >
              {startup.name}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          ) : (
            <span className="truncate">{startup.name}</span>
          )}
          {startup.badge && (
            <span className="shrink-0 rounded-full bg-muted px-2 py-0.5 text-[11px] font-medium text-muted-foreground">
              {startup.badge}
            </span>
          )}
        </h3>
        <p className="mt-0.5 line-clamp-2 text-sm text-pretty text-muted-foreground">
          {startup.tagline}
        </p>
      </div>
    </article>
  );
}

export function StartupList() {
  return (
    <div>
      <SectionHeading title="Projects">
        <span className="text-sm text-muted-foreground tabular-nums">{startups.length}</span>
      </SectionHeading>
      <ul className="grid gap-4 sm:grid-cols-2">
        {startups.map(
          (startup) =>
            startup.mrr !== undefined && (
              <li key={startup.slug} className="min-w-0">
                <StartupCard startup={startup} mrr={startup.mrr} />
              </li>
            ),
        )}
      </ul>
      <ul className="grid gap-x-8 sm:grid-cols-2 xl:grid-cols-3">
        {startups
          .filter((startup) => startup.mrr === undefined)
          .map((startup) => (
            <li key={startup.slug} className="min-w-0">
              <StartupRow startup={startup} />
            </li>
          ))}
      </ul>
    </div>
  );
}

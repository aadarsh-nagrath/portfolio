import { Check } from "lucide-react";
import { useState } from "react";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { currentMonth, months, revenueSeries } from "@/data/revenue";
import { startups } from "@/data/startups";
import { assetUrl } from "@/lib/assets";
import { formatAxis, formatDollars, getRevenueView, getScale } from "@/lib/revenue";
import { cn } from "@/lib/utils";

const motion = "transition-[height,bottom,opacity] duration-300 ease-[cubic-bezier(0.2,0,0,1)]";
const hatch = "hatched bg-foreground/5 text-foreground/50";

export function RevenueChart() {
  const [selected, setSelected] = useState("all");
  const [showInvestments, setShowInvestments] = useState(true);
  const [active, setActive] = useState<number | null>(null);

  const view = getRevenueView(selected, showInvestments);
  const { max, min } = getScale(view);
  const percent = (value: number) => (value / (max - min)) * 100;
  const zero = percent(-min);
  const ticks = [max, max / 2, 0, ...(min < 0 ? [min] : [])];
  const allLabel = `${startups.length} startups`;
  const selectedName = revenueSeries.find((item) => item.slug === selected)?.name ?? allLabel;

  return (
    <div className="rounded-2xl bg-card p-4 shadow-surface sm:p-5">
      <div className="mb-4 flex items-start justify-between gap-4">
        <p className="min-w-0 text-sm text-muted-foreground tabular-nums">
          <span className="text-xl font-semibold tracking-tight text-foreground max-sm:block">
            {formatDollars(view.total)}
          </span>{" "}
          in 12 months
        </p>
        <Select value={selected} onValueChange={setSelected}>
          <SelectTrigger
            size="sm"
            aria-label="Startup"
            className="w-36 shrink-0 rounded-lg bg-input/20 px-2.5 shadow-none data-[size=sm]:h-7"
          >
            <SelectValue>{selectedName}</SelectValue>
          </SelectTrigger>
          <SelectContent align="end" className="rounded-lg">
            <SelectItem value="all">{allLabel}</SelectItem>
            {revenueSeries.map((item) => (
              <SelectItem key={item.slug} value={item.slug}>
                <span className="flex items-center gap-2">
                  <img
                    src={assetUrl(`startups/${item.slug}`)}
                    alt=""
                    width={16}
                    height={16}
                    className="size-4 rounded-[4px] object-contain"
                  />
                  {item.name}
                </span>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-[auto_1fr] gap-x-2 text-[10px] text-muted-foreground tabular-nums sm:gap-x-3 sm:text-[11px]">
        <div aria-hidden="true" className="relative">
          <span className="invisible">
            {ticks.map(formatAxis).reduce((a, b) => (b.length > a.length ? b : a))}
          </span>
          {ticks.map((tick) => (
            <span
              key={tick}
              className="absolute right-0 -translate-y-1/2 leading-none whitespace-nowrap"
              style={{ top: `${100 - zero - percent(tick)}%` }}
            >
              {formatAxis(tick)}
            </span>
          ))}
        </div>
        <div className="relative h-28 sm:h-36" onPointerLeave={() => setActive(null)}>
          {ticks.map((tick) => (
            <span
              key={tick}
              aria-hidden="true"
              className="absolute inset-x-0 border-t border-dashed border-border"
              style={{ top: `${100 - zero - percent(tick)}%` }}
            />
          ))}
          <ul aria-label={`Revenue by month, ${selectedName}`} className="absolute inset-0 flex">
            {months.map((month, index) => {
              const revenue = view.revenue[index] ?? 0;
              const investment = view.investments?.[index] ?? 0;
              const height = `max(${percent(revenue)}%, 2px)`;
              const extra = `max(${percent(Math.abs(investment))}%, 2px)`;
              const stacked = investment > 0;
              return (
                <li
                  key={month}
                  tabIndex={0}
                  onPointerEnter={() => setActive(index)}
                  onFocus={() => setActive(index)}
                  onBlur={() => setActive(null)}
                  className={cn(
                    "relative h-full flex-1 rounded-sm outline-hidden transition-opacity duration-150 focus-visible:ring-2 focus-visible:ring-ring",
                    index === currentMonth && "*:opacity-35",
                    active !== null && active !== index && "opacity-50",
                  )}
                >
                  <span className="sr-only">
                    {month}: {formatDollars(revenue)}
                    {view.investments ? `, investments ${formatDollars(investment)}` : ""}
                  </span>
                  <span
                    data-bar="revenue"
                    className={cn(
                      "absolute left-1/5 w-3/5 bg-foreground",
                      motion,
                      !stacked && "rounded-t-[3px]",
                    )}
                    style={{ bottom: `${zero}%`, height }}
                  />
                  {investment !== 0 && (
                    <span
                      data-bar="investments"
                      className={cn(
                        "absolute left-1/5 w-3/5",
                        hatch,
                        motion,
                        stacked ? "rounded-t-[3px]" : "rounded-b-[3px]",
                      )}
                      style={{
                        height: extra,
                        bottom: stacked
                          ? `calc(${zero}% + ${height} + 2px)`
                          : `calc(${zero}% - ${extra} - 2px)`,
                      }}
                    />
                  )}
                </li>
              );
            })}
          </ul>
          {active !== null && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-2 z-10 rounded-lg bg-popover px-2.5 py-2 text-xs whitespace-nowrap text-popover-foreground shadow-surface-hover"
              style={
                active < months.length / 2
                  ? { left: `calc(${((active + 1) / months.length) * 100}% + 4px)` }
                  : { right: `calc(${(1 - active / months.length) * 100}% + 4px)` }
              }
            >
              <p className="mb-1 font-medium">{months[active]}</p>
              <p className="flex justify-between gap-4 text-muted-foreground">
                Revenue
                <span className="text-foreground">{formatDollars(view.revenue[active] ?? 0)}</span>
              </p>
              {view.investments && (
                <p className="flex justify-between gap-4 text-muted-foreground">
                  Investments
                  <span className="text-foreground">
                    {formatDollars(view.investments[active] ?? 0)}
                  </span>
                </p>
              )}
            </div>
          )}
        </div>
        <div aria-hidden="true" className="col-start-2 mt-3 flex leading-none">
          {months.map((month, index) => (
            <span
              key={month}
              className={cn("flex-1 text-center", index % 2 === 0 && "max-sm:invisible")}
            >
              {month}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-4 flex min-h-4 flex-wrap items-center justify-between gap-x-3 gap-y-2 text-[11px] text-muted-foreground">
        <p className="flex gap-4">
          <span className="flex items-center gap-1.5">
            <span data-bar="revenue" className="size-2 rounded-[2px] bg-foreground" />
            Revenue
          </span>
          {view.investments && (
            <span className="flex items-center gap-1.5">
              <span data-bar="investments" className={cn("size-2 rounded-[2px]", hatch)} />
              Investments
            </span>
          )}
        </p>
        {selected === "all" && (
          <label className="group relative flex cursor-pointer items-center gap-1.5 transition-colors select-none after:absolute after:-inset-x-2 after:-inset-y-2.5 hover:text-foreground">
            <span className="relative z-1 grid place-items-center *:[grid-area:1/1]">
              <input
                type="checkbox"
                checked={showInvestments}
                onChange={(event) => setShowInvestments(event.target.checked)}
                className="peer size-3 cursor-pointer appearance-none rounded-[3px] border border-foreground/20 outline-hidden transition-colors group-hover:border-foreground/35 checked:border-transparent checked:bg-foreground/40 focus-visible:ring-3 focus-visible:ring-ring/50"
              />
              <Check
                aria-hidden="true"
                strokeWidth={3.5}
                className="pointer-events-none size-2 text-background opacity-0 peer-checked:opacity-100 dark:text-foreground"
              />
            </span>
            Show investments
          </label>
        )}
      </div>
    </div>
  );
}

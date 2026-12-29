import { useState, type PointerEvent } from "react";

import { currentMonth, months } from "@/data/revenue";
import { formatDollars } from "@/lib/revenue";

const width = 300;
const height = 56;

export function Sparkline({ values }: { values: number[] }) {
  const [active, setActive] = useState<number | null>(null);
  const top = Math.max(...values, 1) * 1.15;
  const last = values.length - 1;
  const points = values.map(
    (value, index) =>
      `${((index / last) * width).toFixed(1)},${(height * (1 - value / top)).toFixed(1)}`,
  );
  const line = `M${points.slice(0, currentMonth).join("L")}`;
  const activeValue = active === null ? undefined : values[active];

  const track = (event: PointerEvent<HTMLDivElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    const share = (event.clientX - box.left) / box.width;
    setActive(Math.min(last, Math.max(0, Math.round(share * last))));
  };

  return (
    <div
      aria-hidden="true"
      className="relative h-14 touch-pan-y"
      onPointerMove={track}
      onPointerLeave={() => setActive(null)}
    >
      <svg
        viewBox={`0 0 ${width} ${height}`}
        preserveAspectRatio="none"
        className="absolute inset-0 size-full overflow-visible"
      >
        <path
          d={`M${points.join("L")}L${width},${height}L0,${height}Z`}
          className="fill-foreground/5"
        />
        <path
          data-line
          d={line}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
          className="text-foreground/75"
        />
        <path
          d={`M${points.slice(currentMonth - 1).join("L")}`}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeDasharray="3 3"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          className="text-foreground/40"
        />
      </svg>
      {active !== null && activeValue !== undefined && (
        <div
          className="pointer-events-none absolute inset-y-0"
          style={{ left: `${(active / last) * 100}%` }}
        >
          <span
            className="absolute size-2 -translate-1/2 rounded-full bg-foreground ring-2 ring-card"
            style={{ top: `${(1 - activeValue / top) * 100}%` }}
          />
          <span
            className="absolute bottom-full z-10 mb-1 rounded-md bg-popover px-2 py-1 text-xs whitespace-nowrap text-muted-foreground tabular-nums shadow-surface-hover"
            style={{ translate: `${(-active / last) * 100}%` }}
          >
            {months[active]}{" "}
            <span className="font-medium text-foreground">{formatDollars(activeValue)}</span>
          </span>
        </div>
      )}
    </div>
  );
}

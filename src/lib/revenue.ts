import { investments, revenueSeries, totalRevenue, yearTotals } from "@/data/revenue";

export type RevenueView = {
  total: number;
  revenue: number[];
  investments: number[] | null;
};

/** What the chart shows for one startup, or for all of them when slug is "all". */
export function getRevenueView(slug: string, showInvestments: boolean): RevenueView {
  const series = revenueSeries.find((item) => item.slug === slug);
  if (series) return { total: series.last365, revenue: series.values, investments: null };
  return {
    total: yearTotals.revenue + (showInvestments ? yearTotals.investments : 0),
    revenue: totalRevenue,
    investments: showInvestments ? investments : null,
  };
}

function roundUp(value: number, steps: number[]): number {
  if (value <= 0) return 0;
  const power = 10 ** Math.floor(Math.log10(value));
  const step = steps.find((candidate) => candidate * power >= value) ?? 10;
  return step * power;
}

/** Round axis limits around the bars, such as 250,000 down to -80,000. */
export function getScale({ revenue, investments: extra }: RevenueView) {
  const highest = Math.max(...revenue.map((value, i) => value + Math.max(extra?.[i] ?? 0, 0)));
  const lowest = Math.min(0, ...(extra ?? []));
  return {
    max: roundUp(highest, [1, 2, 2.5, 5]) || 100,
    min: -roundUp(-lowest, [1, 2, 3, 4, 5, 6, 7, 8, 9]),
  };
}

export function formatDollars(value: number): string {
  return `${value < 0 ? "−" : ""}$${Math.abs(value).toLocaleString("en-US")}`;
}

export function formatAxis(value: number): string {
  const size = Math.abs(value);
  const text = size >= 1000 ? `${Number((size / 1000).toFixed(1))}K` : String(Math.round(size));
  return `${value < 0 ? "−" : ""}$${text}`;
}

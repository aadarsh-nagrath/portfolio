import { describe, expect, it } from "vitest";

import { parseContributions } from "@/lib/github.functions";

const day = (i: number, date: string, level: number, label: string) =>
  `<td data-date="${date}" id="d-${i}" data-level="${level}" class="ContributionCalendar-day"></td>` +
  `<tool-tip for="d-${i}" class="sr-only">${label}</tool-tip>`;

describe("parseContributions", () => {
  it("orders days by date and sums the counts", () => {
    const start = Date.parse("2025-01-05T00:00:00Z");
    const cells = Array.from({ length: 364 }, (_, i) => {
      const date = new Date(start + i * 86_400_000).toISOString().slice(0, 10);
      return i === 0
        ? day(i, date, 2, "1,204 contributions on January 5th.")
        : i === 1
          ? day(i, date, 1, "1 contribution on January 6th.")
          : day(i, date, 0, `No contributions on day ${i}.`);
    });
    const result = parseContributions(cells.reverse().join(""));
    expect(result?.start).toBe("2025-01-05");
    expect(result?.levels.slice(0, 3)).toBe("210");
    expect(result?.levels).toHaveLength(364);
    expect(result?.total).toBe(1205);
  });

  it("gives up on a page without a calendar", () => {
    expect(parseContributions("<html>rate limited</html>")).toBeUndefined();
  });
});

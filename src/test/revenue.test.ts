import { describe, expect, it } from "vitest";

import { getRevenueView, getScale } from "@/lib/revenue";

describe("Revenue chart", () => {
  it("adds investments to the yearly total only while they are shown", () => {
    expect(getRevenueView("all", true).total).toBe(1_308_477);
    expect(getRevenueView("all", false).total).toBe(1_211_355);
  });

  it("fits the axis around the bars, losses included", () => {
    expect(getScale(getRevenueView("all", true))).toEqual({ max: 250_000, min: -80_000 });
  });
});

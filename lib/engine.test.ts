
import { describe, expect, it } from "vitest";
import { monthlyCost } from "./engine";

describe("monthlyCost", () => {
  it("calculates monthly cost without optimizations", () => {
    expect(monthlyCost(1000, 1000, 1000, 10, 30)).toBe(40);
  });

  it("calculates cost with caching", () => {
    expect(
      monthlyCost(10, 1000, 1000, 10, 30, {
        repeatedPrefixShare: 0.5,
        cacheReadPrice: 1,
        cacheWritePrice: 12.5,
      })
    ).toBeCloseTo(0.3605);
  });

  it("does not double-count cached input tokens", () => {
    expect(
      monthlyCost(10, 1000, 1000, 10, 30, {
        repeatedPrefixShare: 1,
        cacheReadPrice: 1,
        cacheWritePrice: 12.5,
      })
    ).toBeCloseTo(0.3215);
  });

  it("keeps the original cost when repeated prefix share is zero", () => {
    expect(
      monthlyCost(10, 1000, 1000, 10, 30, {
        repeatedPrefixShare: 0,
        cacheReadPrice: 1,
        cacheWritePrice: 12.5,
      })
    ).toBeCloseTo(0.4);
  });

  it("rejects an invalid cache share", () => {
    expect(() =>
      monthlyCost(10, 1000, 1000, 10, 30, {
        repeatedPrefixShare: 1.5,
        cacheReadPrice: 1,
        cacheWritePrice: 12.5,
      })
    ).toThrow("Repeated prefix share must be between 0 and 1.");
  });

  it("applies batch discount to the eligible request share", () => {
    expect(
      monthlyCost(
        10,
        1000,
        1000,
        10,
        30,
        undefined,
        { batchShare: 0.4, batchDiscount: 0.5 }
      )
    ).toBeCloseTo(0.32);
  });

  it("keeps the original cost when batch share is zero", () => {
    expect(
      monthlyCost(
        10,
        1000,
        1000,
        10,
        30,
        undefined,
        { batchShare: 0, batchDiscount: 0.5 }
      )
    ).toBeCloseTo(0.4);
  });

  it("rejects an invalid batch discount", () => {
    expect(() =>
      monthlyCost(
        10,
        1000,
        1000,
        10,
        30,
        undefined,
        { batchShare: 0.5, batchDiscount: 1.5 }
      )
    ).toThrow("Batch share and discount must be between 0 and 1.");
  });

  it("calculates cost with model downgrade", () => {
    expect(
      monthlyCost(
        10,
        1000,
        1000,
        10,
        30,
        undefined,
        undefined,
        {
          downgradeShare: 0.5,
          cheaperInputPrice: 5,
          cheaperOutputPrice: 15,
        }
      )
    ).toBeCloseTo(0.3);
  });

  it("calculates cost when all requests use the cheaper model", () => {
    expect(
      monthlyCost(
        10,
        1000,
        1000,
        10,
        30,
        undefined,
        undefined,
        {
          downgradeShare: 1,
          cheaperInputPrice: 5,
          cheaperOutputPrice: 15,
        }
      )
    ).toBeCloseTo(0.2);
  });

  it("keeps the original cost when downgrade share is zero", () => {
    expect(
      monthlyCost(
        10,
        1000,
        1000,
        10,
        30,
        undefined,
        undefined,
        {
          downgradeShare: 0,
          cheaperInputPrice: 5,
          cheaperOutputPrice: 15,
        }
      )
    ).toBeCloseTo(0.4);
  });

  it("rejects an invalid downgrade share", () => {
    expect(() =>
      monthlyCost(
        10,
        1000,
        1000,
        10,
        30,
        undefined,
        undefined,
        {
          downgradeShare: 1.5,
          cheaperInputPrice: 5,
          cheaperOutputPrice: 15,
        }
      )
    ).toThrow("Downgrade share must be between 0 and 1.");
  });

  it("calculates cost with model routing", () => {
    expect(
      monthlyCost(
        10,
        1000,
        1000,
        10,
        30,
        undefined,
        undefined,
        undefined,
        {
          routeShare: 0.5,
          routedInputPrice: 5,
          routedOutputPrice: 15,
        }
      )
    ).toBeCloseTo(0.3);
  });

  it("calculates cost when all requests are routed to the cheaper model", () => {
    expect(
      monthlyCost(
        10,
        1000,
        1000,
        10,
        30,
        undefined,
        undefined,
        undefined,
        {
          routeShare: 1,
          routedInputPrice: 5,
          routedOutputPrice: 15,
        }
      )
    ).toBeCloseTo(0.2);
  });

  it("rejects an invalid route share", () => {
    expect(() =>
      monthlyCost(
        10,
        1000,
        1000,
        10,
        30,
        undefined,
        undefined,
        undefined,
        {
          routeShare: 1.5,
          routedInputPrice: 5,
          routedOutputPrice: 15,
        }
      )
    ).toThrow("Route share must be between 0 and 1.");
  });

  it("prevents routing and downgrade from overlapping", () => {
    expect(
      monthlyCost(
        10,
        1000,
        1000,
        10,
        30,
        undefined,
        undefined,
        {
          downgradeShare: 0.5,
          cheaperInputPrice: 5,
          cheaperOutputPrice: 15,
        },
        {
          routeShare: 0.5,
          routedInputPrice: 5,
          routedOutputPrice: 15,
        }
      )
    ).toBeCloseTo(0.25);
  });

  it("applies a 20 percent overall discount", () => {
    expect(
      monthlyCost(
        10,
        1000,
        1000,
        10,
        30,
        undefined,
        undefined,
        undefined,
        undefined,
        { discountRate: 0.2 }
      )
    ).toBeCloseTo(0.32);
  });

  it("keeps the original cost when discount rate is zero", () => {
    expect(
      monthlyCost(
        10,
        1000,
        1000,
        10,
        30,
        undefined,
        undefined,
        undefined,
        undefined,
        { discountRate: 0 }
      )
    ).toBeCloseTo(0.4);
  });

  it("rejects an invalid discount rate", () => {
    expect(() =>
      monthlyCost(
        10,
        1000,
        1000,
        10,
        30,
        undefined,
        undefined,
        undefined,
        undefined,
        { discountRate: 1.5 }
      )
    ).toThrow("Discount rate must be between 0 and 1.");
  });

  it("combines batch and overall discounts without losing either", () => {
    expect(
      monthlyCost(
        10,
        1000,
        1000,
        10,
        30,
        undefined,
        { batchShare: 0.4, batchDiscount: 0.5 },
        undefined,
        undefined,
        { discountRate: 0.2 }
      )
    ).toBeCloseTo(0.256);
  });
});

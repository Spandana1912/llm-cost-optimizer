import { describe, it, expect } from "vitest";
import { monthlyCost } from "./engine";

describe("monthlyCost",() =>
{
    it("Calculates a simple case", () =>
    {
        expect(
            monthlyCost(1000,1000,1000,10,30)
        ).toBeCloseTo(40);
    });
});
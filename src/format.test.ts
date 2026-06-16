import { describe, it, expect } from "vitest";
import { fmtNumber } from "./format";

describe("fmtNumber", () => {
    it("adds thousands separators and 2 decimals", () => {
        expect(fmtNumber(1234567.5)).toBe("1,234,567.50");
    });

    it("formats zero", () => {
        expect(fmtNumber(0)).toBe("0.00");
    });

    it("formats negative numbers", () => {
        expect(fmtNumber(-1234.5)).toBe("-1,234.50");
    });

    it("rounds to 2 decimals", () => {
        expect(fmtNumber(1234.567)).toBe("1,234.57");
    });

    it("throws on invalid input (NaN)", () => {
        expect(() => fmtNumber(NaN)).toThrow();
    });
});

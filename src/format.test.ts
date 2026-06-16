import { describe, it, expect } from "vitest";
import { fmtNumber, fmtMoney, fmtCurrency } from "./format";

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

    it("formats a million with separators", () => {
        expect(fmtNumber(1000000)).toBe("1,000,000.00");
    });

    it("throws on invalid input (NaN)", () => {
        expect(() => fmtNumber(NaN)).toThrow();
    });
});

describe("fmtMoney", () => {
    it("adds the peso symbol", () => {
        expect(fmtMoney(1234.5)).toBe("₱1,234.50");
    });

    it("formats zero", () => {
        expect(fmtMoney(0)).toBe("₱0.00");
    });

    it("puts the minus sign before the symbol", () => {
        expect(fmtMoney(-1234.5)).toBe("-₱1,234.50");
    });
});

describe("fmtCurrency", () => {
    it("defaults to a PHP currency code", () => {
        expect(fmtCurrency(1234.5)).toBe("PHP 1,234.50");
    });

    it("accepts other currency codes", () => {
        expect(fmtCurrency(1234.5, "USD")).toBe("USD 1,234.50");
    });

    it("handles negative amounts", () => {
        expect(fmtCurrency(-50)).toBe("-PHP 50.00");
    });
});

import { describe, it, expect } from "vitest";
import { validateMobile, validateTIN } from "./validate";

describe("validateMobile", () => {
    it("accepts a valid 09XXXXXXXXX number", () => {
        expect(validateMobile("09171234567").valid).toBe(true);
    });

    it("accepts a valid +639XXXXXXXXX number", () => {
        expect(validateMobile("+639171234567").valid).toBe(true);
    });

    it("trims surrounding spaces", () => {
        expect(validateMobile("  09171234567  ").valid).toBe(true);
    });

    it("rejects an empty string with a reason", () => {
        const result = validateMobile("");
        expect(result.valid).toBe(false);
        expect(result.reason).toContain("required");
    });

    it("rejects a too-short number", () => {
        expect(validateMobile("0917123").valid).toBe(false);
    });

    it("rejects letters", () => {
        expect(validateMobile("0917abc4567").valid).toBe(false);
    });

    it("rejects a wrong prefix (not 09)", () => {
        expect(validateMobile("08171234567").valid).toBe(false);
    });

    it("rejects a too-long mobile number", () => {
        const result = validateMobile("091712345678");
        expect(result.valid).toBe(false);
    });
});

describe("validateTIN", () => {
    it("accepts a valid XXX-XXX-XXX-XXX TIN", () => {
        expect(validateTIN("123-456-789-000").valid).toBe(true);
    });

    it("rejects an empty string with a reason", () => {
        const result = validateTIN("");
        expect(result.valid).toBe(false);
        expect(result.reason).toContain("required");
    });

    it("rejects a TIN with no dashes", () => {
        expect(validateTIN("123456789000").valid).toBe(false);
    });

    it("rejects wrong group lengths", () => {
        expect(validateTIN("12-456-789-000").valid).toBe(false);
    });

    it("rejects letters", () => {
        expect(validateTIN("12a-456-789-000").valid).toBe(false);
    });

    it("rejects too few groups", () => {
        expect(validateTIN("123-456-789").valid).toBe(false);
    });
});

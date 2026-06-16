/**
 * Format a number with comma thousands separators and exactly 2 decimals.
 * Example: fmtNumber(1234567.5) -> "1,234,567.50"
 */
export function fmtNumber(value: number): string {
    if (!Number.isFinite(value)) {
        throw new Error("fmtNumber expects a finite number");
    }
    return value.toLocaleString("en-PH", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    });
}

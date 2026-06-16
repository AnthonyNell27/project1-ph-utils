import { fmtNumber, fmtMoney, fmtCurrency } from "./src/format.ts";

console.log("fmtNumber(1234567.5)   =", fmtNumber(1234567.5));
console.log("fmtMoney(1234.5)       =", fmtMoney(1234.5));
console.log("fmtMoney(-1234.5)      =", fmtMoney(-1234.5));
console.log("fmtCurrency(1234.5)    =", fmtCurrency(1234.5));
console.log("fmtCurrency(50, 'USD') =", fmtCurrency(50, "USD"));

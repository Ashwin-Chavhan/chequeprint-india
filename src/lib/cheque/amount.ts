/** Indian currency formatting and number-to-words (thousand / lakh / crore). */

const ONES = [
  "",
  "One",
  "Two",
  "Three",
  "Four",
  "Five",
  "Six",
  "Seven",
  "Eight",
  "Nine",
  "Ten",
  "Eleven",
  "Twelve",
  "Thirteen",
  "Fourteen",
  "Fifteen",
  "Sixteen",
  "Seventeen",
  "Eighteen",
  "Nineteen",
];

const TENS = ["", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"];

export const MAX_AMOUNT = 99_99_99_999.99;

function twoDigits(n: number): string {
  if (n < 20) return ONES[n] ?? "";
  const t = Math.floor(n / 10);
  const o = n % 10;
  return o ? `${TENS[t] ?? ""} ${ONES[o] ?? ""}` : (TENS[t] ?? "");
}

function threeDigits(n: number): string {
  const h = Math.floor(n / 100);
  const rest = n % 100;
  const parts: string[] = [];
  if (h) parts.push(`${ONES[h] ?? ""} Hundred`);
  if (rest) parts.push(twoDigits(rest));
  return parts.join(" ");
}

/** 1234567 -> "Twelve Lakh Thirty Four Thousand Five Hundred Sixty Seven" */
export function integerToIndianWords(value: number): string {
  if (value === 0) return "Zero";
  const crore = Math.floor(value / 1_00_00_000);
  const lakh = Math.floor((value % 1_00_00_000) / 1_00_000);
  const thousand = Math.floor((value % 1_00_000) / 1_000);
  const rest = value % 1_000;

  const parts: string[] = [];
  if (crore) parts.push(`${integerToIndianWords(crore)} Crore`);
  if (lakh) parts.push(`${twoDigits(lakh)} Lakh`);
  if (thousand) parts.push(`${twoDigits(thousand)} Thousand`);
  if (rest) parts.push(threeDigits(rest));
  return parts.join(" ").replace(/\s+/g, " ").trim();
}

/** Parses the raw user string into paise (integer) to avoid float drift. */
export function parseAmountToPaise(raw: string): number | null {
  const cleaned = raw.replace(/[,\s₹]/g, "");
  if (!cleaned) return null;
  if (!/^\d*(\.\d{0,2})?$/.test(cleaned)) return null;
  const value = Number(cleaned);
  if (!Number.isFinite(value)) return null;
  return Math.round(value * 100);
}

export function amountToWords(raw: string): string {
  const paise = parseAmountToPaise(raw);
  if (paise === null || paise <= 0) return "";
  const rupees = Math.floor(paise / 100);
  const remainder = paise % 100;
  const rupeeWords = rupees > 0 ? `${integerToIndianWords(rupees)} Rupees` : "";
  if (remainder > 0) {
    const paiseWords = `${twoDigits(remainder)} Paise`;
    return rupees > 0 ? `${rupeeWords} and ${paiseWords} Only` : `${paiseWords} Only`;
  }
  return `${rupeeWords} Only`;
}

/** 2500000 paise -> "₹25,000.00" using the Indian digit grouping. */
export function formatINR(raw: string): string {
  const paise = parseAmountToPaise(raw);
  if (paise === null) return "";
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 2,
  }).format(paise / 100);
}

export function formatFiguresForCheque(raw: string): string {
  const paise = parseAmountToPaise(raw);
  if (paise === null) return "";
  const n = new Intl.NumberFormat("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(paise / 100);
  return `${n}/-`;
}

export interface AmountValidation {
  valid: boolean;
  message?: string;
}

export function validateAmount(raw: string): AmountValidation {
  if (!raw.trim()) return { valid: false, message: "Enter the amount." };
  const paise = parseAmountToPaise(raw);
  if (paise === null) return { valid: false, message: "Use digits only, for example 25000.50." };
  if (paise <= 0) return { valid: false, message: "The amount must be more than zero." };
  if (paise > Math.round(MAX_AMOUNT * 100))
    return { valid: false, message: "That amount is larger than this app supports." };
  return { valid: true };
}

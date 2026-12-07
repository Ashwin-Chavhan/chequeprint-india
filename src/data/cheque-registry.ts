import type { Bank, ChequeTemplate, FieldGeometry, TemplateMeasurement } from "@/lib/cheque/types";

/**
 * Bank catalogue. Adding a bank here, or loading the same shape from a database
 * later, requires no component changes — screens only read from the selectors
 * at the bottom of this file.
 */
export const BANKS: Bank[] = [
  {
    id: "sbi",
    name: "State Bank of India",
    shortName: "SBI",
    aliases: ["sbi", "state bank", "state bank of india"],
    sector: "public",
    popular: true,
  },
  {
    id: "hdfc",
    name: "HDFC Bank",
    shortName: "HDFC",
    aliases: ["hdfc", "hdfc bank"],
    sector: "private",
    popular: true,
  },
  {
    id: "icici",
    name: "ICICI Bank",
    shortName: "ICICI",
    aliases: ["icici"],
    sector: "private",
    popular: true,
  },
  {
    id: "axis",
    name: "Axis Bank",
    shortName: "Axis",
    aliases: ["axis", "uti bank"],
    sector: "private",
    popular: true,
  },
  {
    id: "bob",
    name: "Bank of Baroda",
    shortName: "BoB",
    aliases: ["bob", "baroda", "bank of baroda"],
    sector: "public",
    popular: true,
  },
  {
    id: "pnb",
    name: "Punjab National Bank",
    shortName: "PNB",
    aliases: ["pnb", "punjab national"],
    sector: "public",
    popular: true,
  },
  {
    id: "kotak",
    name: "Kotak Mahindra Bank",
    shortName: "Kotak",
    aliases: ["kotak", "kotak mahindra"],
    sector: "private",
  },
  { id: "canara", name: "Canara Bank", shortName: "Canara", aliases: ["canara"], sector: "public" },
  {
    id: "union",
    name: "Union Bank of India",
    shortName: "Union",
    aliases: ["union bank", "ubi"],
    sector: "public",
  },
  {
    id: "indian",
    name: "Indian Bank",
    shortName: "Indian Bank",
    aliases: ["indian bank"],
    sector: "public",
  },
  {
    id: "boi",
    name: "Bank of India",
    shortName: "BoI",
    aliases: ["boi", "bank of india"],
    sector: "public",
  },
  {
    id: "cbi",
    name: "Central Bank of India",
    shortName: "Central Bank",
    aliases: ["central bank"],
    sector: "public",
  },
  { id: "uco", name: "UCO Bank", shortName: "UCO", aliases: ["uco"], sector: "public" },
  {
    id: "mahabank",
    name: "Bank of Maharashtra",
    shortName: "Mahabank",
    aliases: ["bank of maharashtra", "mahabank"],
    sector: "public",
  },
  {
    id: "iob",
    name: "Indian Overseas Bank",
    shortName: "IOB",
    aliases: ["iob", "indian overseas"],
    sector: "public",
  },
  {
    id: "indusind",
    name: "IndusInd Bank",
    shortName: "IndusInd",
    aliases: ["indusind"],
    sector: "private",
  },
  {
    id: "idfc",
    name: "IDFC FIRST Bank",
    shortName: "IDFC FIRST",
    aliases: ["idfc", "idfc first"],
    sector: "private",
  },
  {
    id: "federal",
    name: "Federal Bank",
    shortName: "Federal",
    aliases: ["federal bank"],
    sector: "private",
  },
  {
    id: "rbl",
    name: "RBL Bank",
    shortName: "RBL",
    aliases: ["rbl", "ratnakar"],
    sector: "private",
  },
  { id: "yes", name: "Yes Bank", shortName: "Yes", aliases: ["yes bank"], sector: "private" },
];

/**
 * RBI's CTS-2010 standard cheque form: 8 in × 3 2/3 in. This is the regulatory
 * reference baseline, NOT a measured bank-specific leaf. Bank-specific layouts
 * must be physically measured before a template can claim production status.
 */
export const CTS_WIDTH_MM = 203.2;
export const CTS_HEIGHT_MM = 93.13;

const REFERENCE_MEASUREMENT: TemplateMeasurement = {
  source: "regulatory_reference",
  sourceReference:
    "RBI CTS-2010 standard cheque form, 8 in × 3 2/3 in. Field placement derived from the standard layout, not from a measured specimen of this bank.",
  measurementDate: null,
  measuredBy: null,
};

/** Field geometry for the CTS-2010 reference layout, in millimetres. */
const CTS_REFERENCE_FIELDS: FieldGeometry[] = [
  {
    key: "crossing",
    label: "A/C Payee crossing",
    x: 8,
    y: 6,
    widthMm: 34,
    heightMm: 8,
    fontSizePt: 7,
    align: "left",
    uppercase: true,
    optional: true,
  },
  {
    key: "date",
    label: "Date",
    x: 150,
    y: 7,
    widthMm: 46,
    heightMm: 7,
    fontSizePt: 11,
    align: "left",
    charBoxes: true,
  },
  {
    key: "payee",
    label: "Pay to",
    x: 22,
    y: 25,
    widthMm: 150,
    heightMm: 8,
    fontSizePt: 11,
    minFontSizePt: 8,
    align: "left",
    autoFit: true,
    maxCharacters: 60,
  },
  {
    key: "amountWords",
    label: "Amount in words (line 1)",
    x: 36,
    y: 38,
    widthMm: 152,
    heightMm: 7,
    fontSizePt: 10,
    minFontSizePt: 8,
    align: "left",
    autoFit: true,
  },
  {
    key: "amountWordsLine2",
    label: "Amount in words (line 2)",
    x: 14,
    y: 47,
    widthMm: 130,
    heightMm: 7,
    fontSizePt: 10,
    minFontSizePt: 8,
    align: "left",
    autoFit: true,
  },
  {
    key: "amountFigures",
    label: "Amount in figures",
    x: 150,
    y: 46,
    widthMm: 44,
    heightMm: 9,
    fontSizePt: 12,
    align: "left",
  },
];

function referenceTemplate(
  bankId: string,
  familyId: string,
  familyName: string,
  name: string,
  version: number,
): ChequeTemplate {
  return {
    id: `${bankId.toUpperCase()}-${familyId.toUpperCase()}-V${version}`,
    bankId,
    familyId,
    familyName,
    name,
    version,
    status: "calibration_required",
    widthMm: CTS_WIDTH_MM,
    heightMm: CTS_HEIGHT_MM,
    orientation: "landscape",
    measurement: REFERENCE_MEASUREMENT,
    productionVerified: false,
    lastVerifiedAt: null,
    supportedChequeTypes: ["self", "bearer", "order", "ac_payee"],
    fields: CTS_REFERENCE_FIELDS,
    notes:
      "Built on the CTS-2010 regulatory reference. Run a test print on plain paper and align before using a real leaf.",
    active: true,
  };
}

export const TEMPLATES: ChequeTemplate[] = BANKS.flatMap((bank) => {
  const templates = [
    referenceTemplate(
      bank.id,
      "cts-savings",
      "CTS savings",
      `${bank.shortName} CTS savings leaf`,
      1,
    ),
    referenceTemplate(
      bank.id,
      "cts-current",
      "CTS current",
      `${bank.shortName} CTS current leaf`,
      1,
    ),
  ];
  return templates;
});

// ---- Selectors (the only API screens use) ----

export function searchBanks(query: string): Bank[] {
  const q = query.trim().toLowerCase();
  if (!q) return BANKS;
  return BANKS.filter(
    (b) =>
      b.name.toLowerCase().includes(q) ||
      b.shortName.toLowerCase().includes(q) ||
      b.aliases.some((a) => a.includes(q) || q.includes(a)),
  );
}

export function getBank(id: string | null | undefined): Bank | undefined {
  return BANKS.find((b) => b.id === id);
}

export function popularBanks(): Bank[] {
  return BANKS.filter((b) => b.popular);
}

export function templatesForBank(bankId: string): ChequeTemplate[] {
  return TEMPLATES.filter((t) => t.bankId === bankId && t.active);
}

export function getTemplate(id: string | null | undefined): ChequeTemplate | undefined {
  return TEMPLATES.find((t) => t.id === id);
}

export function statusLabel(template: ChequeTemplate): {
  label: string;
  tone: "verified" | "caution";
} {
  if (template.productionVerified && template.status === "published")
    return { label: "Verified", tone: "verified" };
  return { label: "Needs a test print", tone: "caution" };
}

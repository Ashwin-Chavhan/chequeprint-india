import { formatFiguresForCheque } from "./amount";
import type { ChequeData, ChequeTemplate, FieldGeometry, FieldKey } from "./types";
import { ptToMm, round } from "./units";

/** Rough monospace-agnostic estimate of average glyph width for fitting. */
function avgCharWidthMm(fontSizePt: number): number {
  return ptToMm(fontSizePt) * 0.52;
}

export function charsThatFit(field: FieldGeometry, fontSizePt: number): number {
  return Math.floor(field.widthMm / avgCharWidthMm(fontSizePt));
}

/** Shrinks font size until the text fits, down to the field's minimum. */
export function fitFontSizePt(field: FieldGeometry, text: string): number {
  if (!field.autoFit || !text) return field.fontSizePt;
  const min = field.minFontSizePt ?? field.fontSizePt;
  let size = field.fontSizePt;
  while (size > min && text.length > charsThatFit(field, size)) {
    size = round(size - 0.25, 2);
  }
  return size;
}

export function overflows(field: FieldGeometry, text: string): boolean {
  const size = fitFontSizePt(field, text);
  return text.length > charsThatFit(field, size);
}

/** Splits amount-in-words across the two ruled lines of a CTS leaf. */
export function splitWords(
  words: string,
  line1: FieldGeometry,
  line2: FieldGeometry | undefined,
): [string, string] {
  if (!words) return ["", ""];
  if (!line2) return [words, ""];
  const limit = charsThatFit(line1, line1.fontSizePt);
  if (words.length <= limit) return [words, ""];
  const cut = words.lastIndexOf(" ", limit);
  const at = cut > 0 ? cut : limit;
  return [words.slice(0, at), words.slice(at).trim()];
}

export function formatChequeDate(dateISO: string): string {
  if (!dateISO) return "";
  const [y, m, d] = dateISO.split("-");
  if (!y || !m || !d) return "";
  return `${d}${m}${y}`;
}

export const CHEQUE_TYPE_MARK: Record<ChequeData["chequeType"], string> = {
  self: "SELF",
  bearer: "",
  order: "ORDER",
  ac_payee: "A/C PAYEE",
};

export function buildFieldValues(
  template: ChequeTemplate,
  data: ChequeData,
): Record<FieldKey, string> {
  const wordsField = template.fields.find((f) => f.key === "amountWords")!;
  const wordsField2 = template.fields.find((f) => f.key === "amountWordsLine2");
  const [w1, w2] = splitWords(data.amountWords, wordsField, wordsField2);

  return {
    date: formatChequeDate(data.dateISO),
    payee: data.chequeType === "self" ? "SELF" : data.payee,
    amountWords: w1,
    amountWordsLine2: w2,
    amountFigures: formatFiguresForCheque(data.amount),
    crossing: CHEQUE_TYPE_MARK[data.chequeType],
  };
}

export interface PreflightIssue {
  level: "error" | "warning" | "ok";
  message: string;
}

export function preflight(
  template: ChequeTemplate,
  data: ChequeData,
  wordsMatchFigures: boolean,
  testPrintDone: boolean,
): PreflightIssue[] {
  const issues: PreflightIssue[] = [];
  const values = buildFieldValues(template, data);

  issues.push(
    wordsMatchFigures
      ? { level: "ok", message: "Amount in words matches the amount in figures." }
      : {
          level: "error",
          message:
            "The amount in words does not match the amount in figures. Fix this before printing.",
        },
  );

  const payeeField = template.fields.find((f) => f.key === "payee")!;
  if (data.chequeType !== "self" && overflows(payeeField, values.payee)) {
    issues.push({
      level: "error",
      message: "The payee name is too long for this cheque field. Please shorten it.",
    });
  } else {
    issues.push({ level: "ok", message: "The payee name fits the cheque field." });
  }

  if (
    values.amountWordsLine2 &&
    overflows(
      template.fields.find((f) => f.key === "amountWordsLine2")!,
      values.amountWordsLine2,
    )
  ) {
    issues.push({
      level: "warning",
      message: "The amount in words is very long and may crowd the second line.",
    });
  }

  issues.push(
    testPrintDone
      ? { level: "ok", message: "A test print on plain paper has been confirmed." }
      : {
          level: "warning",
          message:
            "No test print recorded for this printer and cheque format. Print on plain paper first.",
        },
  );

  issues.push({
    level: "ok",
    message: "Only your details are printed. No bank security features are reproduced.",
  });

  return issues;
}

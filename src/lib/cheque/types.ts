/**
 * Domain model: BANK -> TEMPLATE FAMILY -> TEMPLATE VERSION -> FIELD GEOMETRY.
 * Geometry is stored in physical millimetres, never in CSS pixels, so the same
 * template can be rendered on screen and driven to a printer at 100% scale.
 */

export type BankSector = "public" | "private" | "cooperative" | "other";

export interface Bank {
  id: string;
  name: string;
  shortName: string;
  aliases: string[];
  sector: BankSector;
  popular?: boolean;
}

export type TemplateStatus =
  | "draft"
  | "research"
  | "measured"
  | "calibration_required"
  | "testing"
  | "verified"
  | "published"
  | "deprecated";

export type MeasurementSource =
  "regulatory_reference" | "bank_documentation" | "physical_specimen" | "internal_test";

export type FieldKey =
  "date" | "payee" | "amountWords" | "amountWordsLine2" | "amountFigures" | "crossing";

export type FieldAlign = "left" | "center" | "right";

export interface FieldGeometry {
  key: FieldKey;
  label: string;
  /** Millimetres from the left edge of the leaf. */
  x: number;
  /** Millimetres from the top edge of the leaf. */
  y: number;
  widthMm: number;
  heightMm: number;
  fontSizePt: number;
  minFontSizePt?: number;
  letterSpacingMm?: number;
  align: FieldAlign;
  uppercase?: boolean;
  autoFit?: boolean;
  maxCharacters?: number;
  /** Date templates split the date across boxes. */
  charBoxes?: boolean;
  optional?: boolean;
}

export interface TemplateMeasurement {
  source: MeasurementSource;
  sourceReference: string;
  measurementDate: string | null;
  measuredBy: string | null;
}

export interface ChequeTemplate {
  id: string;
  bankId: string;
  familyId: string;
  familyName: string;
  name: string;
  version: number;
  status: TemplateStatus;
  widthMm: number;
  heightMm: number;
  orientation: "landscape";
  measurement: TemplateMeasurement;
  /** True only when a physical leaf has been measured and test-printed. */
  productionVerified: boolean;
  lastVerifiedAt: string | null;
  supportedChequeTypes: ChequeType[];
  fields: FieldGeometry[];
  notes?: string;
  active: boolean;
}

export type ChequeType = "self" | "bearer" | "order" | "ac_payee";

export interface ChequeData {
  dateISO: string;
  payee: string;
  amount: string; // raw numeric string the user typed
  amountWords: string;
  amountWordsEdited: boolean;
  chequeType: ChequeType;
}

/** Calibration is per device + printer + template, not per printer alone. */
export interface CalibrationProfile {
  id: string;
  templateId: string;
  printerLabel: string;
  offsetXMm: number;
  offsetYMm: number;
  scaleX: number;
  scaleY: number;
  rotationDeg: number;
  testPrintDone: boolean;
  updatedAt: string;
}

export const emptyCalibration = (templateId: string, printerLabel: string): CalibrationProfile => ({
  id: `${templateId}::${printerLabel}`,
  templateId,
  printerLabel,
  offsetXMm: 0,
  offsetYMm: 0,
  scaleX: 1,
  scaleY: 1,
  rotationDeg: 0,
  testPrintDone: false,
  updatedAt: new Date().toISOString(),
});

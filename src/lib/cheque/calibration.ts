import { type CalibrationProfile, emptyCalibration } from "./types";
import { round } from "./units";

const KEY = "chequeprint.calibration.v1";
const PRINTER_KEY = "chequeprint.printer.v1";

/** Browser-only. Callers must read inside useEffect / event handlers. */
export function loadProfiles(): CalibrationProfile[] {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as CalibrationProfile[]) : [];
  } catch {
    return [];
  }
}

export function saveProfile(profile: CalibrationProfile) {
  const all = loadProfiles().filter((p) => p.id !== profile.id);
  all.push({ ...profile, updatedAt: new Date().toISOString() });
  try {
    localStorage.setItem(KEY, JSON.stringify(all));
  } catch {
    /* storage unavailable — calibration stays in memory for this session */
  }
}

export function findProfile(templateId: string, printerLabel: string): CalibrationProfile {
  return (
    loadProfiles().find((p) => p.id === `${templateId}::${printerLabel}`) ??
    emptyCalibration(templateId, printerLabel)
  );
}

export function clearProfiles() {
  try {
    localStorage.removeItem(KEY);
  } catch {
    /* ignore */
  }
}

export function loadPrinterLabel(): string {
  try {
    return localStorage.getItem(PRINTER_KEY) ?? "";
  } catch {
    return "";
  }
}

export function savePrinterLabel(label: string) {
  try {
    localStorage.setItem(PRINTER_KEY, label);
  } catch {
    /* ignore */
  }
}

export function nudge(
  profile: CalibrationProfile,
  axis: "x" | "y",
  deltaMm: number,
): CalibrationProfile {
  const clamp = (v: number) => round(Math.max(-15, Math.min(15, v)), 2);
  return axis === "x"
    ? { ...profile, offsetXMm: clamp(profile.offsetXMm + deltaMm) }
    : { ...profile, offsetYMm: clamp(profile.offsetYMm + deltaMm) };
}

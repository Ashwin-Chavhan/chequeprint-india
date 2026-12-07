/**
 * Centralised unit conversion. Every physical measurement in the app passes
 * through here so rounding behaviour stays identical on screen and in print.
 */

export const MM_PER_INCH = 25.4;
export const PT_PER_INCH = 72;

/** Fixed-precision rounding to avoid cumulative float drift in layout maths. */
export function round(value: number, decimals = 4): number {
  const factor = 10 ** decimals;
  return Math.round((value + Number.EPSILON) * factor) / factor;
}

export function mmToIn(mm: number): number {
  return round(mm / MM_PER_INCH);
}

export function inToMm(inches: number): number {
  return round(inches * MM_PER_INCH);
}

export function ptToMm(pt: number): number {
  return round((pt / PT_PER_INCH) * MM_PER_INCH);
}

export function mmToPt(mm: number): number {
  return round((mm / MM_PER_INCH) * PT_PER_INCH);
}

/** Screen pixels for a given millimetre length at a chosen zoom factor. */
export function mmToScreenPx(mm: number, pxPerMm: number): number {
  return round(mm * pxPerMm, 3);
}

export function formatMm(mm: number): string {
  const sign = mm > 0 ? "+" : mm < 0 ? "−" : "";
  return `${sign}${Math.abs(round(mm, 2)).toFixed(1)} mm`;
}

export function formatSizeLabel(widthMm: number, heightMm: number): string {
  return `${round(widthMm, 1)} × ${round(heightMm, 1)} mm · ${mmToIn(widthMm).toFixed(2)} × ${mmToIn(
    heightMm,
  ).toFixed(2)} in`;
}

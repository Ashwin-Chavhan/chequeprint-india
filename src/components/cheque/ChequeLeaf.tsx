import type { CalibrationProfile, ChequeData, ChequeTemplate } from "@/lib/cheque/types";
import { buildFieldValues, fitFontSizePt } from "@/lib/cheque/render";
import { mmToPt } from "@/lib/cheque/units";

interface Props {
  template: ChequeTemplate;
  data: ChequeData;
  /** Screen pixels per millimetre — controls the zoom of the proof. */
  pxPerMm: number;
  calibration?: CalibrationProfile | undefined;
  /** The reference layer is for the screen only; it is never printed. */
  showReference?: boolean;
}

/**
 * Layer 1 = reference layout of the selected cheque format (screen only).
 * Layer 2 = the printable data layer, positioned from template geometry in mm.
 */
export function ChequeLeaf({ template, data, pxPerMm, calibration, showReference = true }: Props) {
  const values = buildFieldValues(template, data);
  const offsetX = (calibration?.offsetXMm ?? 0) * pxPerMm;
  const offsetY = (calibration?.offsetYMm ?? 0) * pxPerMm;

  return (
    <div
      className="relative shrink-0 overflow-hidden rounded-[6px] bg-surface ring-1 ring-line clay-sm"
      style={{
        width: template.widthMm * pxPerMm,
        height: template.heightMm * pxPerMm,
      }}
      role="img"
      aria-label={`Proof of a ${template.name} with your entered details`}
    >
      {showReference && <ReferenceLayer template={template} pxPerMm={pxPerMm} />}

      <div
        className="absolute inset-0"
        style={{
          transform: `translate(${offsetX}px, ${offsetY}px) rotate(${calibration?.rotationDeg ?? 0}deg)`,
          transformOrigin: "top left",
        }}
      >
        {template.fields.map((field) => {
          const text = values[field.key];
          if (!text) return null;
          const sizePt = fitFontSizePt(field, text);
          const fontPx = (sizePt / mmToPt(1)) * pxPerMm;

          if (field.charBoxes) {
            const charWidth = (field.widthMm / 8) * pxPerMm;
            return (
              <div
                key={field.key}
                className="absolute flex items-center"
                style={{
                  left: field.x * pxPerMm,
                  top: field.y * pxPerMm,
                  width: field.widthMm * pxPerMm,
                  height: field.heightMm * pxPerMm,
                }}
              >
                {text.split("").map((char, i) => (
                  <span
                    key={i}
                    className="text-center font-body font-semibold text-ink"
                    style={{ width: charWidth, fontSize: fontPx, lineHeight: 1 }}
                  >
                    {char}
                  </span>
                ))}
              </div>
            );
          }

          return (
            <div
              key={field.key}
              className="absolute flex items-center font-body font-medium text-ink"
              style={{
                left: field.x * pxPerMm,
                top: field.y * pxPerMm,
                width: field.widthMm * pxPerMm,
                height: field.heightMm * pxPerMm,
                fontSize: fontPx,
                lineHeight: 1.1,
                justifyContent:
                  field.align === "right"
                    ? "flex-end"
                    : field.align === "center"
                      ? "center"
                      : "flex-start",
                textTransform: field.uppercase ? "uppercase" : "none",
                whiteSpace: "nowrap",
                overflow: "hidden",
              }}
            >
              {text}
            </div>
          );
        })}
      </div>
    </div>
  );
}

/** Printed ruling and labels of the blank leaf — a guide, not a reproduction. */
function ReferenceLayer({ template, pxPerMm }: { template: ChequeTemplate; pxPerMm: number }) {
  const label = (x: number, y: number, text: string) => (
    <span
      key={text}
      className="absolute font-body text-inksoft"
      style={{ left: x * pxPerMm, top: y * pxPerMm, fontSize: Math.max(5, 2.2 * pxPerMm) }}
    >
      {text}
    </span>
  );

  const rule = (x: number, y: number, w: number) => (
    <span
      key={`${x}-${y}`}
      className="absolute border-b border-dashed border-line"
      style={{ left: x * pxPerMm, top: y * pxPerMm, width: w * pxPerMm }}
    />
  );

  return (
    <div className="pointer-events-none absolute inset-0 select-none">
      <span className="absolute inset-[2mm] rounded-[3px] border border-line/70" />
      {label(10, 3, "Bank-issued leaf — reference guide only")}
      {label(150, 3.2, "DATE  D D M M Y Y Y Y")}
      {label(8, 21, "PAY")}
      {rule(22, 32.5, 170)}
      {label(8, 34, "RUPEES")}
      {rule(36, 44.5, 155)}
      {rule(14, 53.5, 130)}
      {label(148, 42.5, "₹")}
      <span
        className="absolute rounded-[2px] border border-line"
        style={{
          left: 148 * pxPerMm,
          top: 45 * pxPerMm,
          width: 48 * pxPerMm,
          height: 11 * pxPerMm,
        }}
      />
      {label(140, 72, "Authorised signatory")}
      {rule(138, 71.5, 56)}
      {label(10, 80, "Account number and bank details are pre-printed on your leaf")}
      <span
        className="absolute bg-clay"
        style={{
          left: 8 * pxPerMm,
          top: (template.heightMm - 11) * pxPerMm,
          width: (template.widthMm - 16) * pxPerMm,
          height: 6 * pxPerMm,
        }}
      />
      {label(10, template.heightMm - 10.2, "Bank security band — never printed by this app")}
    </div>
  );
}

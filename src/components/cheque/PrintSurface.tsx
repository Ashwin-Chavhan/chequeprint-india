import type { CalibrationProfile, ChequeData, ChequeTemplate } from "@/lib/cheque/types";
import { buildFieldValues, fitFontSizePt } from "@/lib/cheque/render";

interface Props {
  template: ChequeTemplate;
  data: ChequeData;
  calibration: CalibrationProfile;
  /** A test print adds alignment marks so the user can measure the shift. */
  testPattern?: boolean;
}

/**
 * Printed at exact physical size using CSS millimetre units. Only user-entered
 * fields are emitted — never the reference layer, never any bank security mark.
 */
export function PrintSurface({ template, data, calibration, testPattern }: Props) {
  const values = buildFieldValues(template, data);

  return (
    <div
      id="print-surface"
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 hidden print:block"
      style={{ width: `${template.widthMm}mm`, height: `${template.heightMm}mm` }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `translate(${calibration.offsetXMm}mm, ${calibration.offsetYMm}mm) scale(${calibration.scaleX}, ${calibration.scaleY}) rotate(${calibration.rotationDeg}deg)`,
          transformOrigin: "top left",
        }}
      >
        {testPattern && <TestPattern template={template} />}

        {template.fields.map((field) => {
          const text = values[field.key];
          if (!text) return null;
          const sizePt = fitFontSizePt(field, text);

          if (field.charBoxes) {
            return (
              <div
                key={field.key}
                style={{
                  position: "absolute",
                  left: `${field.x}mm`,
                  top: `${field.y}mm`,
                  width: `${field.widthMm}mm`,
                  height: `${field.heightMm}mm`,
                  display: "flex",
                  alignItems: "center",
                  color: "#000",
                }}
              >
                {text.split("").map((char, i) => (
                  <span
                    key={i}
                    style={{
                      width: `${field.widthMm / 8}mm`,
                      textAlign: "center",
                      fontSize: `${sizePt}pt`,
                      fontWeight: 600,
                    }}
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
              style={{
                position: "absolute",
                left: `${field.x}mm`,
                top: `${field.y}mm`,
                width: `${field.widthMm}mm`,
                height: `${field.heightMm}mm`,
                display: "flex",
                alignItems: "center",
                justifyContent:
                  field.align === "right"
                    ? "flex-end"
                    : field.align === "center"
                      ? "center"
                      : "flex-start",
                fontSize: `${sizePt}pt`,
                fontWeight: 500,
                textTransform: field.uppercase ? "uppercase" : "none",
                whiteSpace: "nowrap",
                overflow: "hidden",
                color: "#000",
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

/** Corner crosses + a measuring ruler printed only on plain-paper test sheets. */
function TestPattern({ template }: { template: ChequeTemplate }) {
  const marks = [
    { left: 0, top: 0 },
    { left: template.widthMm - 10, top: 0 },
    { left: 0, top: template.heightMm - 10 },
    { left: template.widthMm - 10, top: template.heightMm - 10 },
  ];
  return (
    <>
      {marks.map((m, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: `${m.left}mm`,
            top: `${m.top}mm`,
            width: "10mm",
            height: "10mm",
            border: "0.3mm solid #000",
          }}
        />
      ))}
      {Array.from({ length: 21 }).map((_, i) => (
        <div
          key={`t${i}`}
          style={{
            position: "absolute",
            left: `${i * 10}mm`,
            top: `${template.heightMm / 2}mm`,
            width: "0.2mm",
            height: i % 5 === 0 ? "6mm" : "3mm",
            background: "#000",
          }}
        />
      ))}
      <div
        style={{
          position: "absolute",
          left: "12mm",
          top: `${template.heightMm / 2 + 7}mm`,
          fontSize: "8pt",
          color: "#000",
        }}
      >
        Test sheet · each long mark is 50 mm from the left edge of the cheque area
      </div>
    </>
  );
}

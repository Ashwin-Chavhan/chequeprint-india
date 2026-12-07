import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import { ChequeLeaf } from "@/components/cheque/ChequeLeaf";
import { PrintSurface } from "@/components/cheque/PrintSurface";
import {
  getBank,
  getTemplate,
  popularBanks,
  searchBanks,
  statusLabel,
  templatesForBank,
} from "@/data/cheque-registry";
import { amountToWords, formatINR, validateAmount } from "@/lib/cheque/amount";
import {
  findProfile,
  loadPrinterLabel,
  nudge,
  saveProfile,
  savePrinterLabel,
} from "@/lib/cheque/calibration";
import { preflight } from "@/lib/cheque/render";
import {
  emptyCalibration,
  type CalibrationProfile,
  type ChequeData,
  type ChequeType,
} from "@/lib/cheque/types";
import { formatMm, formatSizeLabel } from "@/lib/cheque/units";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ChequePrint India — Print cheques precisely at home" },
      {
        name: "description",
        content:
          "Fill and print Indian bank cheques on your own printer with live preview, amount in words and millimetre-accurate alignment.",
      },
      { property: "og:title", content: "ChequePrint India — Print cheques precisely" },
      {
        property: "og:description",
        content:
          "Live cheque preview, lakh/crore amount in words and printer alignment for Indian banks.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: App,
});

const STEPS = ["Bank", "Cheque format", "Details", "Align printer", "Print"] as const;

const TYPE_LABELS: Record<ChequeType, string> = {
  ac_payee: "A/C Payee",
  order: "Order",
  bearer: "Bearer",
  self: "Self",
};

const todayISO = () => new Date().toISOString().slice(0, 10);

function App() {
  const [step, setStep] = useState(0);
  const [bankId, setBankId] = useState<string | null>(null);
  const [templateId, setTemplateId] = useState<string | null>(null);
  const [data, setData] = useState<ChequeData>({
    dateISO: todayISO(),
    payee: "",
    amount: "",
    amountWords: "",
    amountWordsEdited: false,
    chequeType: "ac_payee",
  });
  const [printer, setPrinter] = useState("");
  const [calibration, setCalibration] = useState<CalibrationProfile | null>(null);
  const [testMode, setTestMode] = useState(false);
  const [confirmLoaded, setConfirmLoaded] = useState(false);

  const bank = getBank(bankId);
  const template = getTemplate(templateId);

  useEffect(() => setPrinter(loadPrinterLabel() || "My printer"), []);

  useEffect(() => {
    if (template && printer) setCalibration(findProfile(template.id, printer));
  }, [template, printer]);

  const calib = calibration ?? emptyCalibration(template?.id ?? "", printer);
  const autoWords = amountToWords(data.amount);
  const wordsMatch = !data.amountWordsEdited || data.amountWords.trim() === autoWords;
  const amountCheck = validateAmount(data.amount);
  const payeeOk = data.chequeType === "self" || data.payee.trim().length > 1;
  const detailsOk = amountCheck.valid && payeeOk && !!data.dateISO;

  const updateCalib = (next: CalibrationProfile) => {
    setCalibration(next);
    saveProfile(next);
  };

  const doPrint = (test: boolean) => {
    setTestMode(test);
    setTimeout(() => {
      window.print();
      if (test && calibration) updateCalib({ ...calib, testPrintDone: true });
    }, 50);
  };

  const canAdvance = [!!bank, !!template, detailsOk, true, false][step];

  return (
    <>
      <div className="min-h-screen bg-background text-foreground print:hidden">
        <header className="border-b border-line">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
            <div className="flex items-center gap-3">
              <img src="/favicon.png" alt="ChequePrint India" className="h-7 w-7 object-contain" />

              <div>
                <p className="font-display text-lg font-semibold leading-none">ChequePrint India</p>
                <p className="text-xs text-muted-foreground">
                  Fill. Align. Print — on your own printer.
                </p>
              </div>
            </div>

            <p className="hidden text-xs text-muted-foreground md:block">
              Nothing leaves your device. No account needed.
            </p>
          </div>
        </header>

        <main className="mx-auto max-w-6xl px-6 py-8">
          <ol className="mb-8 flex flex-wrap gap-2">
            {STEPS.map((s, i) => (
              <li key={s}>
                <button
                  type="button"
                  disabled={i > step}
                  onClick={() => setStep(i)}
                  className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                    i === step
                      ? "bg-brand text-primary-foreground"
                      : i < step
                        ? "bg-brandsoft text-ink"
                        : "bg-clay text-muted-foreground"
                  }`}
                >
                  {i + 1}. {s}
                </button>
              </li>
            ))}
          </ol>

          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)]">
            <section className="rounded-xl bg-surface p-6 clay">
              {step === 0 && (
                <BankStep
                  selected={bankId}
                  onPick={(id) => {
                    setBankId(id);
                    setTemplateId(null);
                  }}
                />
              )}
              {step === 1 && bank && (
                <FormatStep bankId={bank.id} selected={templateId} onPick={setTemplateId} />
              )}
              {step === 2 && template && (
                <DetailsStep
                  data={data}
                  setData={setData}
                  supported={template.supportedChequeTypes}
                  autoWords={autoWords}
                  amountError={data.amount ? amountCheck.message : undefined}
                  wordsMatch={wordsMatch}
                />
              )}
              {step === 3 && template && (
                <AlignStep
                  printer={printer}
                  setPrinter={(p) => {
                    setPrinter(p);
                    savePrinterLabel(p);
                  }}
                  calib={calib}
                  update={updateCalib}
                  onTestPrint={() => doPrint(true)}
                />
              )}
              {step === 4 && template && (
                <PrintStep
                  issues={preflight(template, data, wordsMatch, calib.testPrintDone)}
                  confirmLoaded={confirmLoaded}
                  setConfirmLoaded={setConfirmLoaded}
                  onPrint={() => doPrint(false)}
                />
              )}

              <div className="mt-8 flex justify-between border-t border-line pt-5">
                <button
                  type="button"
                  onClick={() => setStep((s) => Math.max(0, s - 1))}
                  disabled={step === 0}
                  className="rounded-md px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground disabled:opacity-40"
                >
                  Back
                </button>
                {step < 4 && (
                  <button
                    type="button"
                    disabled={!canAdvance}
                    onClick={() => setStep((s) => s + 1)}
                    className="rounded-md bg-brand px-5 py-2 text-sm font-semibold text-primary-foreground disabled:opacity-40"
                  >
                    Continue
                  </button>
                )}
              </div>
            </section>

            <section className="space-y-3">
              <div className="flex items-baseline justify-between">
                <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                  Live proof
                </h2>
                {template && (
                  <span className="text-xs text-muted-foreground">
                    {formatSizeLabel(template.widthMm, template.heightMm)}
                  </span>
                )}
              </div>
              {template ? (
                <>
                  <ProofFrame>
                    {(px) => (
                      <ChequeLeaf
                        template={template}
                        data={data}
                        pxPerMm={px}
                        calibration={step >= 3 ? calib : undefined}
                      />
                    )}
                  </ProofFrame>
                  <TemplateBadge templateId={template.id} />
                  {data.amount && amountCheck.valid && (
                    <p className="text-sm text-muted-foreground">
                      Amount:{" "}
                      <span className="font-semibold text-foreground">
                        {formatINR(data.amount)}
                      </span>
                    </p>
                  )}
                </>
              ) : (
                <div className="grid aspect-[203/93] place-items-center rounded-lg border border-dashed border-line bg-paper text-sm text-muted-foreground">
                  Choose your bank and cheque format to see the proof.
                </div>
              )}
            </section>
          </div>
        </main>
      </div>

      {template && (
        <PrintSurface template={template} data={data} calibration={calib} testPattern={testMode} />
      )}
    </>
  );
}

function ProofFrame({ children }: { children: (pxPerMm: number) => React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [w, setW] = useState(600);
  useEffect(() => {
    if (!ref.current) return;
    const ro = new ResizeObserver(([e]) => e && setW(e.contentRect.width));
    ro.observe(ref.current);
    return () => ro.disconnect();
  }, []);
  return (
    <div ref={ref} className="w-full overflow-hidden rounded-lg bg-clay p-3 clay-inset">
      {children(Math.max(1, (w - 24) / 203.2))}
    </div>
  );
}

function TemplateBadge({ templateId }: { templateId: string }) {
  const t = getTemplate(templateId)!;
  const s = statusLabel(t);
  return (
    <p
      className={`rounded-md px-3 py-2 text-xs ${
        s.tone === "verified" ? "bg-brandsoft text-ink" : "bg-brasssoft text-ink"
      }`}
    >
      <strong>{s.label}.</strong> {t.measurement.sourceReference}
    </p>
  );
}

function BankStep({ selected, onPick }: { selected: string | null; onPick: (id: string) => void }) {
  const [q, setQ] = useState("");
  const list = useMemo(() => (q.trim() ? searchBanks(q) : popularBanks()), [q]);
  return (
    <div>
      <h1 className="font-display text-2xl font-semibold">Which bank is your cheque from?</h1>
      <input
        autoFocus
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Search, e.g. SBI, HDFC, Canara"
        className="mt-5 w-full rounded-md border border-input bg-background px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-ring"
      />
      <p className="mt-4 text-xs font-medium uppercase tracking-wider text-muted-foreground">
        {q.trim() ? `${list.length} result${list.length === 1 ? "" : "s"}` : "Popular banks"}
      </p>
      <div className="mt-2 grid grid-cols-2 gap-2">
        {list.map((b) => (
          <button
            key={b.id}
            type="button"
            onClick={() => onPick(b.id)}
            className={`rounded-md border px-3 py-3 text-left text-sm transition-colors ${
              selected === b.id
                ? "border-brand bg-brandsoft"
                : "border-line bg-background hover:border-brand"
            }`}
          >
            <span className="block font-semibold">{b.shortName}</span>
            <span className="block truncate text-xs text-muted-foreground">{b.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

function FormatStep({
  bankId,
  selected,
  onPick,
}: {
  bankId: string;
  selected: string | null;
  onPick: (id: string) => void;
}) {
  const list = templatesForBank(bankId);
  return (
    <div>
      <h1 className="font-display text-2xl font-semibold">Pick your cheque book format</h1>
      <p className="mt-2 text-sm text-muted-foreground">Compare with the cheque in your hand.</p>
      <div className="mt-5 space-y-2">
        {list.map((t) => {
          const s = statusLabel(t);
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => onPick(t.id)}
              className={`w-full rounded-md border px-4 py-3 text-left transition-colors ${
                selected === t.id
                  ? "border-brand bg-brandsoft"
                  : "border-line bg-background hover:border-brand"
              }`}
            >
              <span className="flex items-center justify-between">
                <span className="font-semibold">{t.name}</span>
                <span className="text-xs text-muted-foreground">{s.label}</span>
              </span>
              <span className="mt-1 block text-xs text-muted-foreground">
                {formatSizeLabel(t.widthMm, t.heightMm)}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function DetailsStep({
  data,
  setData,
  supported,
  autoWords,
  amountError,
  wordsMatch,
}: {
  data: ChequeData;
  setData: React.Dispatch<React.SetStateAction<ChequeData>>;
  supported: ChequeType[];
  autoWords: string;
  amountError?: string | undefined;
  wordsMatch: boolean;
}) {
  const set = (patch: Partial<ChequeData>) => setData((d) => ({ ...d, ...patch }));
  const words = data.amountWordsEdited ? data.amountWords : autoWords;

  // Keep the stored words in sync with the auto value unless the user edited it.
  useEffect(() => {
    if (!data.amountWordsEdited && data.amountWords !== autoWords) set({ amountWords: autoWords });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoWords, data.amountWordsEdited]);

  const field =
    "mt-1.5 w-full rounded-md border border-input bg-background px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-ring";
  return (
    <div className="space-y-5">
      <h1 className="font-display text-2xl font-semibold">Cheque details</h1>

      <div>
        <span className="text-sm font-medium">Cheque type</span>
        <div className="mt-1.5 flex flex-wrap gap-2">
          {supported.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => set({ chequeType: t })}
              className={`rounded-md border px-3 py-1.5 text-sm ${
                data.chequeType === t ? "border-brand bg-brandsoft font-semibold" : "border-line"
              }`}
            >
              {TYPE_LABELS[t]}
            </button>
          ))}
        </div>
      </div>

      <label className="block">
        <span className="text-sm font-medium">Date</span>
        <input
          type="date"
          value={data.dateISO}
          onChange={(e) => set({ dateISO: e.target.value })}
          className={field}
        />
      </label>

      {data.chequeType !== "self" && (
        <label className="block">
          <span className="text-sm font-medium">Pay to</span>
          <input
            value={data.payee}
            maxLength={70}
            onChange={(e) => set({ payee: e.target.value })}
            placeholder="Name as on their bank account"
            className={field}
          />
        </label>
      )}

      <label className="block">
        <span className="text-sm font-medium">Amount (₹)</span>
        <input
          inputMode="decimal"
          value={data.amount}
          onChange={(e) => set({ amount: e.target.value })}
          placeholder="25000"
          className={field}
        />
        {amountError && <span className="mt-1 block text-xs text-danger">{amountError}</span>}
      </label>

      <label className="block">
        <span className="flex items-center justify-between text-sm font-medium">
          Amount in words
          {data.amountWordsEdited && (
            <button
              type="button"
              className="text-xs font-normal text-brand underline"
              onClick={() => set({ amountWordsEdited: false, amountWords: autoWords })}
            >
              Reset to automatic
            </button>
          )}
        </span>
        <textarea
          rows={2}
          value={words}
          onChange={(e) => set({ amountWords: e.target.value, amountWordsEdited: true })}
          className={field}
        />
        {!wordsMatch && (
          <span className="mt-1 block text-xs text-danger">
            These words don't match the amount in figures.
          </span>
        )}
      </label>
    </div>
  );
}

function AlignStep({
  printer,
  setPrinter,
  calib,
  update,
  onTestPrint,
}: {
  printer: string;
  setPrinter: (p: string) => void;
  calib: CalibrationProfile;
  update: (c: CalibrationProfile) => void;
  onTestPrint: () => void;
}) {
  const btn =
    "rounded-md border border-line bg-background px-3 py-2 text-sm font-medium hover:border-brand";
  return (
    <div className="space-y-5">
      <h1 className="font-display text-2xl font-semibold">Align your printer</h1>
      <ol className="list-decimal space-y-1 pl-5 text-sm text-muted-foreground">
        <li>Print a test sheet on plain A4 paper at 100% scale ("Actual size").</li>
        <li>Place your cheque on top and hold it up to the light.</li>
        <li>Move the print until the text sits on the cheque lines.</li>
      </ol>

      <label className="block">
        <span className="text-sm font-medium">Printer name</span>
        <input
          value={printer}
          onChange={(e) => setPrinter(e.target.value)}
          className="mt-1.5 w-full rounded-md border border-input bg-background px-3 py-2.5 text-sm"
        />
        <span className="mt-1 block text-xs text-muted-foreground">
          Alignment is remembered separately for each printer and cheque format.
        </span>
      </label>

      <div className="grid grid-cols-2 gap-4">
        {(["x", "y"] as const).map((axis) => (
          <div key={axis} className="rounded-md bg-clay p-3 clay-inset">
            <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              {axis === "x" ? "Left / right" : "Up / down"}
            </p>
            <p className="my-2 font-display text-xl font-semibold">
              {formatMm(axis === "x" ? calib.offsetXMm : calib.offsetYMm)}
            </p>
            <div className="flex gap-2">
              <button
                type="button"
                className={btn}
                onClick={() => update(nudge(calib, axis, -0.5))}
              >
                {axis === "x" ? "← 0.5" : "↑ 0.5"}
              </button>
              <button type="button" className={btn} onClick={() => update(nudge(calib, axis, 0.5))}>
                {axis === "x" ? "0.5 →" : "0.5 ↓"}
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={onTestPrint}
          className="rounded-md bg-ink px-4 py-2 text-sm font-semibold text-paper"
        >
          Print test sheet
        </button>
        <button
          type="button"
          className={btn}
          onClick={() => update({ ...calib, offsetXMm: 0, offsetYMm: 0 })}
        >
          Reset
        </button>
      </div>
      {calib.testPrintDone && (
        <p className="text-xs text-muted-foreground">Test sheet printed for this printer.</p>
      )}
    </div>
  );
}

function PrintStep({
  issues,
  confirmLoaded,
  setConfirmLoaded,
  onPrint,
}: {
  issues: ReturnType<typeof preflight>;
  confirmLoaded: boolean;
  setConfirmLoaded: (v: boolean) => void;
  onPrint: () => void;
}) {
  const blocked = issues.some((i) => i.level === "error");
  const tone = { ok: "text-brand", warning: "text-brass", error: "text-danger" } as const;
  const icon = { ok: "✓", warning: "!", error: "✕" } as const;
  return (
    <div className="space-y-5">
      <h1 className="font-display text-2xl font-semibold">Final check</h1>
      <ul className="space-y-2">
        {issues.map((i) => (
          <li key={i.message} className="flex gap-3 text-sm">
            <span className={`font-bold ${tone[i.level]}`}>{icon[i.level]}</span>
            <span>{i.message}</span>
          </li>
        ))}
      </ul>
      <label className="flex items-start gap-3 rounded-md bg-clay p-3 text-sm clay-inset">
        <input
          type="checkbox"
          checked={confirmLoaded}
          onChange={(e) => setConfirmLoaded(e.target.checked)}
          className="mt-0.5"
        />
        The cheque is loaded face-up in the printer tray, and print scale is set to 100% (no "fit to
        page").
      </label>
      <button
        type="button"
        disabled={blocked || !confirmLoaded}
        onClick={onPrint}
        className="w-full rounded-md bg-brand px-5 py-3 text-sm font-semibold text-primary-foreground disabled:opacity-40"
      >
        Print cheque
      </button>
    </div>
  );
}

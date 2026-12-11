// Instant quote demo at /demo/quote: a concreting estimate.
// Every rate here is a made-up SAMPLE so the demo has something to calculate with. They are not
// Wise AI prices, not any real business's prices and not market advice. A real build uses the
// business's own rates, minimums and rules.

export type JobType = "driveway" | "shed" | "patio" | "path";
export type Finish = "broom" | "coloured" | "exposed" | "honed";
export type Access = "easy" | "barrow" | "pump";

export const JOB_TYPES: { id: JobType; label: string; line: string; thickness: number; l: number; w: number }[] = [
  { id: "driveway", label: "Driveway", line: "Cars on it every day", thickness: 125, l: 12, w: 4 },
  { id: "shed", label: "Shed slab", line: "Garage or garden shed", thickness: 100, l: 6, w: 6 },
  { id: "patio", label: "Patio", line: "Outdoor living area", thickness: 100, l: 6, w: 4 },
  { id: "path", label: "Path", line: "Side or garden path", thickness: 75, l: 15, w: 1.2 },
];

export const THICKNESSES = [75, 100, 125, 150] as const;

export const FINISHES: { id: Finish; label: string; line: string; perM2: number }[] = [
  { id: "broom", label: "Broom", line: "Plain, non-slip", perM2: 0 },
  { id: "coloured", label: "Coloured", line: "Oxide through the mix", perM2: 14 },
  { id: "exposed", label: "Exposed aggregate", line: "Stones showing", perM2: 28 },
  { id: "honed", label: "Honed", line: "Ground smooth", perM2: 42 },
];

export const ACCESS: { id: Access; label: string; line: string }[] = [
  { id: "easy", label: "Truck to the edge", line: "Chute straight in" },
  { id: "barrow", label: "Tight access", line: "Wheelbarrow in" },
  { id: "pump", label: "Pump needed", line: "Over a house or fence" },
];

/** Sample rates for the demo. Change these to a real business's numbers in a real build. */
export const SAMPLE_RATES = {
  concretePerM3: 290, // supplied concrete, per cubic metre
  wastage: 0.07, // extra concrete ordered on top of the measured volume
  prepPerM2: 22, // excavation, base and boxing
  meshPerM2: 9, // reinforcing mesh
  labourPerM2: 38, // place and finish
  removalPerM2: 28, // break out and remove old concrete
  barrowLoading: 0.15, // tight access: extra on labour
  pumpHire: 680, // concrete pump, flat
  minimumJob: 1500,
  spread: 0.12, // shown as a range, plus or minus
} as const;

export type QuoteInput = {
  job: JobType;
  length: number; // metres
  width: number; // metres
  thickness: number; // mm
  finish: Finish;
  access: Access;
  removal: boolean;
  mesh: boolean;
};

export type QuoteLine = { label: string; detail: string; amount: number };
export type Quote = {
  area: number;
  volume: number;
  lines: QuoteLine[];
  subtotal: number;
  minimumApplied: boolean;
  total: number;
  low: number;
  high: number;
  days: number;
};

const round = (n: number, step = 1) => Math.round(n / step) * step;

export function estimate(q: QuoteInput, r = SAMPLE_RATES): Quote {
  const length = Math.max(0, q.length || 0);
  const width = Math.max(0, q.width || 0);
  const area = length * width;
  const volume = area * (q.thickness / 1000) * (1 + r.wastage);
  const finish = FINISHES.find((f) => f.id === q.finish) ?? FINISHES[0];

  const lines: QuoteLine[] = [];
  const add = (label: string, detail: string, amount: number) => {
    if (amount > 0) lines.push({ label, detail, amount: round(amount) });
  };

  add("Concrete supply", `${volume.toFixed(2)} m³ at $${r.concretePerM3}/m³, incl. ${Math.round(r.wastage * 100)}% extra`, volume * r.concretePerM3);
  add("Prep and boxing", `${area.toFixed(1)} m² at $${r.prepPerM2}/m²`, area * r.prepPerM2);
  if (q.mesh) add("Reinforcing mesh", `${area.toFixed(1)} m² at $${r.meshPerM2}/m²`, area * r.meshPerM2);
  const labour = area * r.labourPerM2 * (q.access === "barrow" ? 1 + r.barrowLoading : 1);
  add("Place and finish", `${area.toFixed(1)} m² at $${r.labourPerM2}/m²${q.access === "barrow" ? `, +${Math.round(r.barrowLoading * 100)}% tight access` : ""}`, labour);
  if (finish.perM2) add(`${finish.label} finish`, `${area.toFixed(1)} m² at $${finish.perM2}/m²`, area * finish.perM2);
  if (q.removal) add("Remove old concrete", `${area.toFixed(1)} m² at $${r.removalPerM2}/m²`, area * r.removalPerM2);
  if (q.access === "pump") add("Concrete pump", "Flat hire", r.pumpHire);

  const subtotal = lines.reduce((s, l) => s + l.amount, 0);
  const minimumApplied = area > 0 && subtotal < r.minimumJob;
  const total = area > 0 ? Math.max(subtotal, r.minimumJob) : 0;
  const low = minimumApplied ? r.minimumJob : Math.max(r.minimumJob, round(total * (1 - r.spread), 50));
  const high = round(total * (1 + r.spread), 50);
  const days = area === 0 ? 0 : Math.max(1, Math.ceil(area / 45) + (q.removal ? 1 : 0) + (q.finish === "honed" ? 1 : 0));

  return { area, volume, lines, subtotal, minimumApplied, total, low, high, days };
}

export const money = (n: number) => "$" + Math.round(n).toLocaleString("en-AU");

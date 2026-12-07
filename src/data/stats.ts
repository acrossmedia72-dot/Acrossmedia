/**
 * THE single source for every number shown on the site.
 * Never hard-code a stat in a component — import it from here so numbers can't conflict.
 * A stat with [BRACKETS] is hidden in production until you fill it in.
 */
export const statsContext = {
  activeAccounts: "[X]",
  period: "[Apr 2025 – Mar 2026]",
};

export const statsFootnote = `Across ${statsContext.activeAccounts} active accounts, ${statsContext.period}`;

export type Stat = {
  id: "leads" | "brands" | "reach" | "roas" | "retention";
  value: string;
  label: string;
  /** Short context shown under the number. */
  note?: string;
};

export const stats: Stat[] = [
  { id: "leads", value: "1000+", label: "Qualified leads", note: "Generated for clients through Meta ads" },
  { id: "brands", value: "[N]+", label: "Brands scaled" },
  { id: "reach", value: "[N]M+", label: "Monthly reach" },
  { id: "roas", value: "[N.N]x", label: "Avg. ROAS" },
  { id: "retention", value: "[N]%", label: "Client retention" },
];

export function getStat(id: Stat["id"]) {
  return stats.find((s) => s.id === id)!;
}

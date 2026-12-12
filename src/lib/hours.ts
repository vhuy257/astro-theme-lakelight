import type { HoursRow } from "../types";

const CODES = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

/** schema.org openingHours text, e.g. "Mo-Fr 07:00-17:00" or "Sa,Su 08:00-15:00". */
export function schemaHours(rows: HoursRow[]): string[] {
  return rows.map((row) => {
    const days = [...row.days].sort((a, b) => a - b);
    const run = days.every((d, i) => i === 0 || d === days[i - 1] + 1);
    const span = days.length > 2 && run ? `${CODES[days[0]]}-${CODES[days[days.length - 1]]}` : days.map((d) => CODES[d]).join(",");
    return `${span} ${row.open}-${row.close}`;
  });
}

/** "07:00" -> "7 am", "17:30" -> "5:30 pm". */
export function clock(hhmm: string): string {
  const [h, m] = hhmm.split(":").map(Number);
  const suffix = h >= 12 ? "pm" : "am";
  const hour = h % 12 || 12;
  return m ? `${hour}:${String(m).padStart(2, "0")} ${suffix}` : `${hour} ${suffix}`;
}

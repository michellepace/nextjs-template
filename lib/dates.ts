/** The local calendar date as "YYYY-MM-DD". `toISOString` would give UTC's. */
export function toIsoDate(date: Date): string {
  const year = String(date.getFullYear());
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

/** Names a day relative to `today`: "Today", "Tomorrow" or "Friday 2 January". */
export function formatDay(isoDate: string, today: Date): string {
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);
  if (isoDate === toIsoDate(today)) return "Today";
  if (isoDate === toIsoDate(tomorrow)) return "Tomorrow";
  const date = new Date(`${isoDate}T00:00`);
  return new Intl.DateTimeFormat("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: date.getFullYear() === today.getFullYear() ? undefined : "numeric",
  }).format(date);
}

const millisecondsPerDay = 86_400_000;

function toUtcDate(isoDate: string): Date {
  return new Date(`${isoDate}T00:00:00Z`);
}

export function isoDateOf(date: Date): string {
  const year = String(date.getFullYear()).padStart(4, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function addDays(isoDate: string, days: number): string {
  const moved = new Date(
    toUtcDate(isoDate).getTime() + days * millisecondsPerDay,
  );
  return moved.toISOString().slice(0, 10);
}

export function daysBetween(from: string, to: string): number {
  return (
    (toUtcDate(to).getTime() - toUtcDate(from).getTime()) / millisecondsPerDay
  );
}

export function startOfWeek(isoDate: string): string {
  const daysSinceMonday = (toUtcDate(isoDate).getUTCDay() + 6) % 7;
  return addDays(isoDate, -daysSinceMonday);
}

export function daysFrom(isoDate: string, count: number): string[] {
  return Array.from({ length: count }, (_, index) => addDays(isoDate, index));
}

const dateFormats = {
  weekday: { weekday: "short" },
  weekdayLong: { weekday: "long" },
  dayOfMonth: { day: "numeric" },
  short: { weekday: "short", day: "numeric", month: "short" },
  long: { weekday: "long", day: "numeric", month: "long" },
  dayAndMonth: { day: "numeric", month: "short" },
} satisfies Record<string, Intl.DateTimeFormatOptions>;

export function formatDate(
  isoDate: string,
  format: keyof typeof dateFormats,
): string {
  return new Intl.DateTimeFormat("en-GB", {
    ...dateFormats[format],
    timeZone: "UTC",
  }).format(toUtcDate(isoDate));
}

export function formatRange(from: string, to: string): string {
  const sameMonth = from.slice(0, 7) === to.slice(0, 7);
  const start = formatDate(from, sameMonth ? "dayOfMonth" : "dayAndMonth");
  return `${start} – ${formatDate(to, "dayAndMonth")}`;
}

export function formatRelativeDay(isoDate: string, today: string): string {
  const days = daysBetween(today, isoDate);
  if (Math.abs(days) < 7) {
    return new Intl.RelativeTimeFormat("en-GB", { numeric: "auto" }).format(
      days,
      "day",
    );
  }
  return formatDate(isoDate, "dayAndMonth");
}

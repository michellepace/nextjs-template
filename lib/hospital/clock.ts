const shiftStart = 22 * 60;
export const shiftLength = 8 * 60;
export const tonight = "2026-10-31";

export function clockTime(minutesIntoShift: number): string {
  const minutes = (shiftStart + minutesIntoShift) % (24 * 60);
  const hour = String(Math.floor(minutes / 60)).padStart(2, "0");
  const minute = String(minutes % 60).padStart(2, "0");
  return `${hour}:${minute}`;
}

const dayFormat = new Intl.DateTimeFormat("en-GB", {
  weekday: "short",
  day: "numeric",
  month: "short",
  timeZone: "UTC",
});

const longDayFormat = new Intl.DateTimeFormat("en-GB", {
  dateStyle: "full",
  timeZone: "UTC",
});

export function formatDay(isoDate: string): string {
  return dayFormat.format(new Date(`${isoDate}T00:00:00Z`));
}

export function formatLongDay(isoDate: string): string {
  return longDayFormat.format(new Date(`${isoDate}T00:00:00Z`));
}

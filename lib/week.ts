import {
  addDays,
  daysBetween,
  formatDate,
  startOfWeek,
} from "@ui-sdk/core/date";

export type Day = string;
export type Week = readonly [Day, Day, Day, Day, Day, Day, Day];

const LOCALE = "en-GB";
const MONDAY = 1;
const DAYS_IN_WEEK = 7;

export function weekContaining(day: Day): Week {
  const monday = startOfWeek(day, MONDAY);
  return [
    monday,
    addDays(monday, 1),
    addDays(monday, 2),
    addDays(monday, 3),
    addDays(monday, 4),
    addDays(monday, 5),
    addDays(monday, 6),
  ];
}

export function shiftWeeks(day: Day, weeks: number): Day {
  return addDays(day, weeks * DAYS_IN_WEEK);
}

export function weekTitle(day: Day, today: Day): string {
  const weeksFromNow =
    daysBetween(startOfWeek(today, MONDAY), startOfWeek(day, MONDAY)) /
    DAYS_IN_WEEK;
  if (weeksFromNow === 0) return "This week";
  if (weeksFromNow === 1) return "Next week";
  if (weeksFromNow === -1) return "Last week";
  return weeksFromNow > 0
    ? `In ${String(weeksFromNow)} weeks`
    : `${String(-weeksFromNow)} weeks ago`;
}

export function formatDayRange(first: Day, last: Day): string {
  const isOneMonth = first.slice(0, 7) === last.slice(0, 7);
  const start = isOneMonth ? dayOfMonth(first) : dayAndMonth(first);
  return `${start} – ${dayAndMonth(last)}`;
}

function dayAndMonth(day: Day): string {
  return formatDate(day, LOCALE, { day: "numeric", month: "short" });
}

export function weekdayInitial(day: Day): string {
  return formatDate(day, LOCALE, { weekday: "narrow" });
}

export function weekdayName(day: Day): string {
  return formatDate(day, LOCALE, { weekday: "long" });
}

export function nearbyDayName(day: Day, today: Day): string {
  if (day === today) return "today";
  const isThisWeek = weekContaining(today).includes(day);
  return isThisWeek ? weekdayName(day) : dayAndMonth(day);
}

export function dayOfMonth(day: Day): string {
  return formatDate(day, LOCALE, { day: "numeric" });
}

export function dayTitle(day: Day, today: Day): string {
  return day === today ? "Today" : weekdayName(day);
}

export function fullDayName(day: Day): string {
  return formatDate(day, LOCALE, {
    weekday: "long",
    day: "numeric",
    month: "long",
  });
}

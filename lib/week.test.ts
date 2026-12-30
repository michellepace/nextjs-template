import { expect, test } from "vitest";
import {
  nearbyDayName,
  dayTitle,
  formatDayRange,
  weekContaining,
  weekTitle,
} from "./week";

const WEDNESDAY = "2026-12-30";

test("weeks run from Monday to Sunday, across a new year", () => {
  const week = weekContaining(WEDNESDAY);
  expect(week[0]).toBe("2026-12-28");
  expect(week[6]).toBe("2027-01-03");
  expect(weekContaining("2027-01-03")).toEqual(week);
  expect(formatDayRange(week[0], week[6])).toBe("28 Dec – 3 Jan");
  expect(formatDayRange("2027-01-04", "2027-01-10")).toBe("4 – 10 Jan");
});

test.each([
  ["2027-01-03", "This week"],
  ["2027-01-04", "Next week"],
  ["2026-12-27", "Last week"],
  ["2027-01-11", "In 2 weeks"],
  ["2026-12-14", "2 weeks ago"],
])("the week of %s is titled %s", (day, title) => {
  expect(weekTitle(day, WEDNESDAY)).toBe(title);
});

test("days are named by weekday, except today", () => {
  expect(dayTitle(WEDNESDAY, WEDNESDAY)).toBe("Today");
  expect(dayTitle("2026-12-31", WEDNESDAY)).toBe("Thursday");
});

test.each([
  [WEDNESDAY, "today"],
  ["2027-01-01", "Friday"],
  ["2027-01-08", "8 Jan"],
])("%s is called %s in passing", (day, name) => {
  expect(nearbyDayName(day, WEDNESDAY)).toBe(name);
});

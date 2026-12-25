import { expect, test } from "vitest";
import { formatDay, toIsoDate } from "./dates";

const today = new Date(2026, 11, 30, 23, 30);

test("toIsoDate uses the local date", () => {
  expect(toIsoDate(today)).toBe("2026-12-30");
  expect(toIsoDate(new Date(2026, 0, 5))).toBe("2026-01-05");
});

test.each([
  ["2026-12-30", "Today"],
  ["2026-12-31", "Tomorrow"],
  ["2027-01-02", "Saturday, 2 January 2027"],
  ["2026-12-28", "Monday 28 December"],
])("formatDay names %s as %s", (date, expected) => {
  expect(formatDay(date, today)).toBe(expected);
});

import { fc, test } from "@fast-check/vitest";
import { expect } from "vitest";
import {
  addDays,
  daysBetween,
  formatRange,
  formatRelativeDay,
  isoDateOf,
  startOfWeek,
} from "@/lib/dates";

const isoDate = fc
  .integer({ min: 0, max: 40_000 })
  .map((days) => addDays("2000-01-01", days));

test("weeks start on Monday", () => {
  expect(startOfWeek("2026-12-28")).toBe("2026-12-28");
  expect(startOfWeek("2027-01-03")).toBe("2026-12-28");
});

test.prop([isoDate])("any day is within its own week", (date) => {
  const offset = daysBetween(startOfWeek(date), date);
  expect(offset).toBeGreaterThanOrEqual(0);
  expect(offset).toBeLessThan(7);
});

test.prop([isoDate, fc.integer({ min: -500, max: 500 })])(
  "adding days can be measured and undone",
  (date, days) => {
    const moved = addDays(date, days);
    expect(daysBetween(date, moved)).toBe(days);
    expect(addDays(moved, -days)).toBe(date);
  },
);

test("today is the calendar day on the device", () => {
  expect(isoDateOf(new Date(2026, 0, 5, 23, 59))).toBe("2026-01-05");
});

test("a range names each month once", () => {
  expect(formatRange("2026-12-07", "2026-12-13")).toBe("7 – 13 Dec");
  expect(formatRange("2026-12-28", "2027-01-03")).toBe("28 Dec – 3 Jan");
});

test("nearby days are relative and distant ones are dates", () => {
  expect(formatRelativeDay("2026-12-28", "2026-12-28")).toBe("today");
  expect(formatRelativeDay("2026-12-27", "2026-12-28")).toBe("yesterday");
  expect(formatRelativeDay("2026-12-01", "2026-12-28")).toBe("1 Dec");
});

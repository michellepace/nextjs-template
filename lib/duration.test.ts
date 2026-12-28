import { expect, test } from "vitest";
import { formatClock, formatMinutes } from "@/lib/duration";

test("video lengths read like YouTube's", () => {
  expect(formatClock(65)).toBe("1:05");
  expect(formatClock(3725)).toBe("1:02:05");
});

test("totals read in hours and minutes", () => {
  expect(formatMinutes(45)).toBe("45 min");
  expect(formatMinutes(60)).toBe("1 h");
  expect(formatMinutes(135)).toBe("2 h 15 min");
});

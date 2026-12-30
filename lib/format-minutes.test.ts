import { expect, test } from "vitest";
import { formatMinutes } from "./format-minutes";

test.each([
  [0, "0 min"],
  [306, "5 min"],
  [2097, "35 min"],
  [3571, "1 h"],
  [4236, "1 h 11 min"],
])("%i seconds reads as %s", (seconds, text) => {
  expect(formatMinutes(seconds)).toBe(text);
});

import { expect, test } from "vitest";
import { formatDuration } from "./format-duration";

test.each([
  [0, "0:00"],
  [306, "5:06"],
  [2097, "34:57"],
  [3600, "1:00:00"],
  [4236, "1:10:36"],
])("%i seconds reads as %s, like YouTube", (seconds, text) => {
  expect(formatDuration(seconds)).toBe(text);
});

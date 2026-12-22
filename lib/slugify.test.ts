import { fc, test } from "@fast-check/vitest";
import { expect } from "vitest";
import { slugify } from "@/lib/slugify";

test("turns a title into a URL slug", () => {
  expect(slugify("  Héllo, World! ")).toBe("hello-world");
});

test.prop([fc.string({ unit: "grapheme" })])(
  "any title gives a URL-safe slug",
  (title) => {
    expect(slugify(title)).toMatch(/^([a-z0-9]+(-[a-z0-9]+)*)?$/);
  },
);

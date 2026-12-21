import { expect, test } from "vitest";
import { slugify } from "@/lib/slugify";

test("turns a title into a URL slug", () => {
  expect(slugify("  Héllo, World! ")).toBe("hello-world");
});

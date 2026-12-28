import { expect, test } from "vitest";
import {
  emptyDraft,
  toAdmission,
  yearsSince,
  type Draft,
} from "@/components/admit/draft";

const complete: Draft = {
  ...emptyDraft,
  name: "Gerald",
  species: "vampire",
  origin: "1702-02-01",
  bedId: "crypt-2",
};

test.each([
  ["2025-10-31", 1],
  ["2025-11-01", 0],
  ["1702-02-01", 324],
])("someone from %s is %i tonight", (origin, years) => {
  expect(yearsSince(origin)).toBe(years);
});

test("a complete draft becomes an admission", () => {
  expect(toAdmission(complete)).toMatchObject({
    name: "Gerald",
    age: 324,
    bedId: "crypt-2",
  });
});

test.each<[string, Partial<Draft>]>([
  ["no species", { species: null }],
  ["no date", { origin: null }],
  ["no bed", { bedId: null }],
  ["a bed that would harm them", { bedId: "sunroom-1" }],
])("a draft with %s isn't ready", (_, change) => {
  expect(toAdmission({ ...complete, ...change })).toBeUndefined();
});

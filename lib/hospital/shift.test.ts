import { fc, test } from "@fast-check/vitest";
import { expect } from "vitest";
import { medicines } from "@/lib/hospital/medicines";
import {
  findPatient,
  openingShift,
  placementOf,
  shiftReducer,
  type Admission,
  type Shift,
  type ShiftAction,
} from "@/lib/hospital/shift";
import { bedRefusal, beds } from "@/lib/hospital/ward";

const gerald: Admission = {
  name: "Gerald Ooze",
  species: "vampire",
  age: 324,
  complaint: "Leaking",
  bedId: "crypt-2",
  aura: "#9f1d35",
  allergies: ["Silver"],
  menace: 85,
};

function run(shift: Shift, ...actions: ShiftAction[]): Shift {
  return actions.reduce(shiftReducer, shift);
}

test("admitting a dangerous patient makes them critical and restrained", () => {
  const next = run(openingShift, {
    type: "patientAdmitted",
    admission: gerald,
  });
  expect(findPatient(next, "gerald-ooze")).toMatchObject({
    bedId: "crypt-2",
    condition: "critical",
    restraints: true,
    events: [{ title: "Admitted", detail: "Leaking", at: openingShift.now }],
  });
});

test("a bed that is taken or harmful refuses an admission", () => {
  for (const bedId of ["crypt-1", "sunroom-1"]) {
    const admission = { ...gerald, bedId };
    expect(run(openingShift, { type: "patientAdmitted", admission })).toBe(
      openingShift,
    );
  }
});

test("two patients with the same name get their own charts", () => {
  const admitted = { type: "patientAdmitted", admission: gerald } as const;
  const twin = {
    ...admitted,
    admission: { ...gerald, bedId: "crypt-4" },
  };
  const ids = run(openingShift, admitted, twin).patients.map(({ id }) => id);
  expect(new Set(ids).size).toBe(openingShift.patients.length + 2);
});

test("time raises each alarm once and stops at dawn", () => {
  const skip = { type: "timePassed", minutes: 120 } as const;
  const later = run(openingShift, skip);
  expect(later.now).toBe(210);
  expect(later.alarms.map(({ at }) => at)).toEqual([210, 150, 120]);

  const dawn = run(later, skip, skip, skip, skip);
  expect(dawn.now).toBe(480);
  expect(dawn.alarms).toHaveLength(4);
});

test("a discharged patient takes their alarms with them", () => {
  const next = run(
    openingShift,
    { type: "timePassed", minutes: 30 },
    { type: "patientDischarged", patientId: "maud-harrow" },
    { type: "timePassed", minutes: 390 },
  );
  expect(findPatient(next, "maud-harrow")).toBeUndefined();
  expect(next.alarms.map(({ patientId }) => patientId)).not.toContain(
    "maud-harrow",
  );
});

test("a prescription uses up stock but never goes below zero", () => {
  const prescribed = {
    type: "prescribed",
    patientId: "blip",
    prescription: {
      medicineId: "wolfsbane",
      dose: 20,
      route: "sip",
      firstDose: "23:30",
      until: "2026-11-01",
    },
  } as const;
  const once = run(openingShift, prescribed);
  expect(once.stock.wolfsbane).toBe(12);
  expect(run(once, prescribed).stock.wolfsbane).toBe(0);
  expect(findPatient(once, "blip")?.prescriptions).toHaveLength(1);
});

const anyBed = fc.constantFrom(...beds.map(({ id }) => id));
const anyPatient = fc.constantFrom(
  ...openingShift.patients.map(({ id }) => id),
);

test.prop([fc.array(fc.tuple(anyPatient, anyBed), { maxLength: 30 })])(
  "no run of moves loses a patient or puts one in a harmful bed",
  (moves) => {
    const end = moves.reduce((shift, [patientId, bedId]) => {
      const others = Object.entries(placementOf(shift.patients)).filter(
        ([bed, occupant]) => occupant !== patientId && bed !== bedId,
      );
      return shiftReducer(shift, {
        type: "placementChanged",
        placement: Object.fromEntries([...others, [bedId, patientId]]),
      });
    }, openingShift);

    const occupied = end.patients.map(({ bedId }) => bedId);
    expect(new Set(occupied).size).toBe(openingShift.patients.length);
    for (const { species, bedId } of end.patients) {
      expect(bedRefusal(species, bedId)).toBeUndefined();
    }
  },
);

test("every medicine opens the night with stock", () => {
  for (const { id } of medicines) {
    expect(openingShift.stock[id]).toBeGreaterThan(0);
  }
});

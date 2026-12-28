import { shiftLength, tonight } from "@/lib/hospital/clock";
import {
  findMedicine,
  medicines,
  shelves,
  type ShelfId,
} from "@/lib/hospital/medicines";
import {
  conditionForMenace,
  openingPatients,
  type Allergen,
  type ChartEvent,
  type Condition,
  type Patient,
  type Prescription,
} from "@/lib/hospital/patients";
import { bedRefusal, findBed, type Species } from "@/lib/hospital/ward";
import { slugify } from "@/lib/slugify";

interface Alarm extends Omit<Incident, "condition"> {
  seen: boolean;
}

export interface Shift {
  now: number;
  patients: readonly Patient[];
  alarms: readonly Alarm[];
  stock: Readonly<Record<string, number>>;
  safeOpen: boolean;
  onCall: Readonly<Record<string, string>>;
  nextId: number;
}

export interface Admission {
  name: string;
  species: Species;
  age: number;
  complaint: string;
  bedId: string;
  aura: string;
  allergies: readonly Allergen[];
  menace: number;
}

export type PatientSettings = Pick<
  Patient,
  "moonlight" | "scream" | "restraints" | "curtains"
>;

export type ShiftAction =
  | { type: "placementChanged"; placement: Placement }
  | { type: "patientAdmitted"; admission: Admission }
  | { type: "patientDischarged"; patientId: string }
  | {
      type: "settingsChanged";
      patientId: string;
      settings: Partial<PatientSettings>;
    }
  | { type: "taskToggled"; patientId: string; taskId: string; done: boolean }
  | {
      type: "prescribed";
      patientId: string;
      prescription: Omit<Prescription, "id">;
    }
  | { type: "noteAdded"; patientId: string; note: string }
  | { type: "timePassed"; minutes: number }
  | { type: "alarmsSeen" }
  | { type: "restocked"; medicineId: string; amount: number }
  | { type: "safeUnlocked" }
  | { type: "onCallAssigned"; date: string; staffId: string };

export type Placement = Readonly<Record<string, string>>;

interface Incident {
  at: number;
  patientId: string;
  condition: Condition;
  title: string;
  detail: string;
}

const incidents: readonly Incident[] = [
  {
    at: 120,
    patientId: "maud-harrow",
    condition: "critical",
    title: "Maud Harrow is chewing the bed",
    detail: "Restraints holding. Bed frame less so.",
  },
  {
    at: 150,
    patientId: "wisp-ellery",
    condition: "watch",
    title: "Wisp Ellery is fading",
    detail: "Glow down to a flicker. Consider liquid moonlight.",
  },
  {
    at: 210,
    patientId: "blip",
    condition: "watch",
    title: "Blip has absorbed a nurse's shoe",
    detail: "The nurse is fine. The shoe is not coming back.",
  },
  {
    at: 300,
    patientId: "count-aurelio",
    condition: "critical",
    title: "Count Aurelio can smell the dawn",
    detail: "Curtains, now.",
  },
];

export const openingShift: Shift = {
  now: 90,
  patients: openingPatients,
  alarms: [],
  stock: Object.fromEntries(
    medicines.map((medicine, index) => [
      medicine.id,
      Math.round(medicine.par * ([0.8, 0.25, 0.6][index % 3] ?? 1)),
    ]),
  ),
  safeOpen: false,
  onCall: {
    [tonight]: "mortlock",
    "2026-11-01": "fenwick",
    "2026-11-02": "brume",
    "2026-11-05": "mortlock",
    "2026-11-13": "fenwick",
  },
  nextId: 1,
};

export function placementOf(patients: readonly Patient[]): Placement {
  return Object.fromEntries(patients.map(({ bedId, id }) => [bedId, id]));
}

export function isLocked(shift: Shift, shelfId: ShelfId): boolean {
  return (
    !shift.safeOpen &&
    shelves.some(({ id, locked }) => locked && id === shelfId)
  );
}

export function findPatient(
  shift: Shift,
  patientId: string | null | undefined,
): Patient | undefined {
  return shift.patients.find((patient) => patient.id === patientId);
}

function updatePatient(
  shift: Shift,
  patientId: string,
  update: (patient: Patient) => Patient,
): Shift {
  return {
    ...shift,
    patients: shift.patients.map((patient) =>
      patient.id === patientId ? update(patient) : patient,
    ),
  };
}

function logged(
  shift: Shift,
  patientId: string,
  entry: Pick<ChartEvent, "title" | "detail">,
): Shift {
  const event = {
    ...entry,
    id: `event-${String(shift.nextId)}`,
    at: shift.now,
  };
  return {
    ...updatePatient(shift, patientId, (patient) => ({
      ...patient,
      events: [event, ...patient.events],
    })),
    nextId: shift.nextId + 1,
  };
}

function movePatients(shift: Shift, placement: Placement): Shift {
  const bedOf = new Map(
    Object.entries(placement).map(([bedId, patientId]) => [patientId, bedId]),
  );
  const moved = shift.patients.filter(
    (patient) => bedOf.get(patient.id) !== patient.bedId,
  );
  const allowed = moved.every((patient) => {
    const bedId = bedOf.get(patient.id);
    return bedId !== undefined && !bedRefusal(patient.species, bedId);
  });
  if (!allowed) return shift;
  return moved.reduce((current, { id, bedId: from }) => {
    const bedId = bedOf.get(id) ?? from;
    const relocated = updatePatient(current, id, (patient) => ({
      ...patient,
      bedId,
    }));
    return logged(relocated, id, {
      title: "Moved bed",
      detail: `Now in ${findBed(bedId)?.name ?? bedId}.`,
    });
  }, shift);
}

function uniquePatientId(shift: Shift, name: string): string {
  const base = slugify(name) || "patient";
  return findPatient(shift, base) ? `${base}-${String(shift.nextId)}` : base;
}

function admit(shift: Shift, admission: Admission): Shift {
  const taken = shift.patients.some(({ bedId }) => bedId === admission.bedId);
  if (taken || bedRefusal(admission.species, admission.bedId)) return shift;
  const { menace, ...details } = admission;
  const condition = conditionForMenace(menace);
  const id = uniquePatientId(shift, admission.name);
  const patient: Patient = {
    ...details,
    id,
    condition,
    vitals: { pulse: 60, glow: 50, menace },
    moonlight: 40,
    scream: 1,
    restraints: condition === "critical",
    curtains: true,
    tasks: [
      { id: "obs", label: "Take observations", done: false },
      { id: "wards", label: "Check protective wards", done: false },
    ],
    prescriptions: [],
    events: [],
  };
  return logged({ ...shift, patients: [...shift.patients, patient] }, id, {
    title: "Admitted",
    detail: admission.complaint,
  });
}

function passTime(shift: Shift, minutes: number): Shift {
  const now = Math.min(shift.now + minutes, shiftLength);
  const due = incidents.filter(
    (incident) =>
      incident.at > shift.now &&
      incident.at <= now &&
      findPatient(shift, incident.patientId),
  );
  return due.reduce<Shift>(
    (current, { at, patientId, condition, title, detail }) => {
      const worsened = updatePatient(current, patientId, (patient) => ({
        ...patient,
        condition,
      }));
      return {
        ...logged(worsened, patientId, { title, detail }),
        alarms: [
          {
            at,
            patientId,
            title,
            detail,
            seen: false,
          },
          ...current.alarms,
        ],
      };
    },
    { ...shift, now },
  );
}

function prescribe(
  shift: Shift,
  patientId: string,
  prescription: Omit<Prescription, "id">,
): Shift {
  const medicine = findMedicine(prescription.medicineId);
  if (!medicine) return shift;
  const id = `rx-${String(shift.nextId)}`;
  const written = updatePatient(shift, patientId, (patient) => ({
    ...patient,
    prescriptions: [...patient.prescriptions, { ...prescription, id }],
  }));
  const stock = {
    ...written.stock,
    [medicine.id]: Math.max(
      0,
      (written.stock[medicine.id] ?? 0) - prescription.dose,
    ),
  };
  return logged({ ...written, stock }, patientId, {
    title: "Prescription written",
    detail: `${medicine.name}, ${String(prescription.dose)} ${medicine.unit}.`,
  });
}

export function shiftReducer(shift: Shift, action: ShiftAction): Shift {
  switch (action.type) {
    case "placementChanged":
      return movePatients(shift, action.placement);
    case "patientAdmitted":
      return admit(shift, action.admission);
    case "patientDischarged":
      return {
        ...shift,
        patients: shift.patients.filter(({ id }) => id !== action.patientId),
        alarms: shift.alarms.filter(
          ({ patientId }) => patientId !== action.patientId,
        ),
      };
    case "settingsChanged":
      return updatePatient(shift, action.patientId, (patient) => ({
        ...patient,
        ...action.settings,
      }));
    case "taskToggled":
      return updatePatient(shift, action.patientId, (patient) => ({
        ...patient,
        tasks: patient.tasks.map((task) =>
          task.id === action.taskId ? { ...task, done: action.done } : task,
        ),
      }));
    case "prescribed":
      return prescribe(shift, action.patientId, action.prescription);
    case "noteAdded":
      return logged(shift, action.patientId, {
        title: "Note",
        detail: action.note,
      });
    case "timePassed":
      return passTime(shift, action.minutes);
    case "alarmsSeen":
      return {
        ...shift,
        alarms: shift.alarms.map((alarm) => ({ ...alarm, seen: true })),
      };
    case "restocked":
      return {
        ...shift,
        stock: {
          ...shift.stock,
          [action.medicineId]:
            (shift.stock[action.medicineId] ?? 0) + action.amount,
        },
      };
    case "safeUnlocked":
      return { ...shift, safeOpen: true };
    case "onCallAssigned":
      return {
        ...shift,
        onCall: { ...shift.onCall, [action.date]: action.staffId },
      };
  }
}

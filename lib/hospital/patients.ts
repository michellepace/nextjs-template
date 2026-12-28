import { findBed, speciesNames, type Species } from "@/lib/hospital/ward";

export type Condition = "stable" | "watch" | "critical";

export const conditionNames: Record<Condition, string> = {
  stable: "Stable",
  watch: "Keep watch",
  critical: "Critical",
};

export function conditionForMenace(menace: number): Condition {
  if (menace >= 80) return "critical";
  return menace >= 50 ? "watch" : "stable";
}

export interface ChartEvent {
  id: string;
  at: number;
  title: string;
  detail: string;
}

interface Task {
  id: string;
  label: string;
  done: boolean;
}

export interface Prescription {
  id: string;
  medicineId: string;
  dose: number;
  route: string;
  firstDose: string;
  until: string;
}

export interface Vitals {
  pulse: number;
  glow: number;
  menace: number;
}

export interface Patient {
  id: string;
  name: string;
  species: Species;
  age: number;
  complaint: string;
  condition: Condition;
  bedId: string;
  aura: string;
  allergies: readonly Allergen[];
  vitals: Vitals;
  moonlight: number;
  scream: number;
  restraints: boolean;
  curtains: boolean;
  tasks: readonly Task[];
  prescriptions: readonly Prescription[];
  events: readonly ChartEvent[];
}

export function patientSummary(patient: Patient): string {
  return `${speciesNames[patient.species]}, ${String(patient.age)} years, ${findBed(patient.bedId)?.name ?? ""}`;
}

export const allergens = [
  "Garlic",
  "Silver",
  "Holy water",
  "Sunlight",
  "Salt",
  "Iron",
  "Church bells",
  "Mirrors",
  "Compliments",
] as const;

export type Allergen = (typeof allergens)[number];

type Seed = Pick<
  Patient,
  | "id"
  | "name"
  | "species"
  | "age"
  | "complaint"
  | "condition"
  | "bedId"
  | "aura"
  | "vitals"
  | "scream"
> &
  Partial<Patient> & { arrived: number };

function seedPatient({ arrived, ...seed }: Seed): Patient {
  return {
    allergies: [],
    moonlight: 40,
    restraints: false,
    curtains: true,
    tasks: [
      { id: "obs", label: "Take observations", done: true },
      { id: "feed", label: "Midnight feed", done: false },
      { id: "wards", label: "Check protective wards", done: false },
    ],
    prescriptions: [],
    events: [
      {
        id: `${seed.id}-arrived`,
        at: arrived,
        title: "Admitted",
        detail: seed.complaint,
      },
    ],
    ...seed,
  };
}

export const openingPatients: readonly Patient[] = [
  seedPatient({
    id: "count-aurelio",
    name: "Count Aurelio",
    species: "vampire",
    age: 412,
    complaint: "Bit a blood orange. Regrets it.",
    condition: "watch",
    bedId: "crypt-1",
    aura: "#9f1d35",
    vitals: { pulse: 0, glow: 22, menace: 64 },
    scream: 2,
    arrived: 10,
    allergies: ["Garlic", "Sunlight", "Mirrors"],
    prescriptions: [
      {
        id: "aurelio-1",
        medicineId: "o-negative",
        dose: 2,
        route: "By goblet",
        firstDose: "23:00",
        until: "2026-11-02",
      },
    ],
  }),
  seedPatient({
    id: "maud-harrow",
    name: "Maud Harrow",
    species: "werewolf",
    age: 38,
    complaint: "Swallowed a postman's whistle. Now whistles when cross.",
    condition: "critical",
    bedId: "belfry-2",
    aura: "#8a5a2b",
    vitals: { pulse: 188, glow: 35, menace: 91 },
    scream: 5,
    arrived: 25,
    allergies: ["Silver"],
    restraints: true,
    moonlight: 5,
  }),
  seedPatient({
    id: "neferu",
    name: "Neferu the Lesser",
    species: "mummy",
    age: 3204,
    complaint: "Unravelling from the left ankle upwards.",
    condition: "watch",
    bedId: "gallery-1",
    aura: "#c9a24b",
    vitals: { pulse: 3, glow: 48, menace: 30 },
    scream: 3,
    arrived: 35,
  }),
  seedPatient({
    id: "wisp-ellery",
    name: "Wisp Ellery",
    species: "ghost",
    age: 160,
    complaint: "Cannot walk through walls. Has a bruise.",
    condition: "stable",
    bedId: "gallery-3",
    aura: "#7fb7c9",
    vitals: { pulse: 0, glow: 71, menace: 12 },
    scream: 1,
    arrived: 42,
    allergies: ["Salt", "Church bells"],
  }),
  seedPatient({
    id: "old-marl",
    name: "Old Marl",
    species: "swampThing",
    age: 77,
    complaint: "Drying out. Smells faintly of mint, which is wrong.",
    condition: "stable",
    bedId: "lagoon-2",
    aura: "#4f7a3a",
    vitals: { pulse: 24, glow: 40, menace: 45 },
    scream: 2,
    arrived: 50,
  }),
  seedPatient({
    id: "tib-fibula",
    name: "Tib Fibula",
    species: "skeleton",
    age: 209,
    complaint: "One bone too many. Nobody has claimed it.",
    condition: "stable",
    bedId: "crypt-3",
    aura: "#8c8f9c",
    vitals: { pulse: 0, glow: 18, menace: 20 },
    scream: 1,
    arrived: 58,
  }),
  seedPatient({
    id: "euryale-finch",
    name: "Euryale Finch",
    species: "gorgon",
    age: 890,
    complaint: "Two of her snakes are not speaking.",
    condition: "watch",
    bedId: "sunroom-2",
    aura: "#3f8f6b",
    vitals: { pulse: 66, glow: 55, menace: 78 },
    scream: 4,
    arrived: 64,
    allergies: ["Mirrors", "Compliments"],
  }),
  seedPatient({
    id: "blip",
    name: "Blip",
    species: "slime",
    age: 2,
    complaint: "Absorbed a bicycle. Bell still works.",
    condition: "stable",
    bedId: "lagoon-4",
    aura: "#b04fa0",
    vitals: { pulse: 120, glow: 88, menace: 4 },
    scream: 1,
    arrived: 80,
  }),
];

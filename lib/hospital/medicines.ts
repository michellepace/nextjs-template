import type { Allergen } from "@/lib/hospital/patients";

export interface Medicine {
  id: string;
  name: string;
  shelf: ShelfId;
  unit: string;
  maxDose: number;
  par: number;
  treats: string;
  contains?: Allergen;
}

export type ShelfId = "tinctures" | "ointments" | "vials" | "relics";

export const shelves: readonly {
  id: ShelfId;
  name: string;
  locked: boolean;
}[] = [
  { id: "tinctures", name: "Tinctures", locked: false },
  { id: "ointments", name: "Ointments and dressings", locked: false },
  { id: "vials", name: "Cold vials", locked: false },
  { id: "relics", name: "Relic safe", locked: true },
];

export const medicines: readonly Medicine[] = [
  {
    id: "wolfsbane",
    name: "Wolfsbane tincture",
    shelf: "tinctures",
    unit: "drops",
    maxDose: 12,
    par: 40,
    treats: "Howling, sudden fur",
  },
  {
    id: "liquid-moonlight",
    name: "Liquid moonlight",
    shelf: "tinctures",
    unit: "ml",
    maxDose: 50,
    par: 30,
    treats: "Fading, dullness of glow",
  },
  {
    id: "banshee-linctus",
    name: "Banshee linctus",
    shelf: "tinctures",
    unit: "ml",
    maxDose: 20,
    par: 24,
    treats: "Sore throat after wailing",
  },
  {
    id: "natron-balm",
    name: "Natron balm",
    shelf: "ointments",
    unit: "g",
    maxDose: 100,
    par: 20,
    treats: "Dry rot, loose wrappings",
    contains: "Salt",
  },
  {
    id: "linen",
    name: "Consecrated linen",
    shelf: "ointments",
    unit: "m",
    maxDose: 90,
    par: 60,
    treats: "Unravelling",
    contains: "Holy water",
  },
  {
    id: "marrow-paste",
    name: "Marrow paste",
    shelf: "ointments",
    unit: "g",
    maxDose: 40,
    par: 18,
    treats: "Rattling joints",
  },
  {
    id: "o-negative",
    name: "O negative, chilled",
    shelf: "vials",
    unit: "pints",
    maxDose: 4,
    par: 32,
    treats: "Anaemia, sulking",
  },
  {
    id: "bog-serum",
    name: "Bog serum",
    shelf: "vials",
    unit: "ml",
    maxDose: 200,
    par: 16,
    treats: "Drying out",
  },
  {
    id: "phoenix-ash",
    name: "Phoenix ash",
    shelf: "relics",
    unit: "grains",
    maxDose: 3,
    par: 6,
    treats: "Being entirely dead",
  },
  {
    id: "silver-nitrate",
    name: "Silver nitrate",
    shelf: "relics",
    unit: "drops",
    maxDose: 1,
    par: 8,
    treats: "Curses, with supervision",
    contains: "Silver",
  },
];

export const relicSafeCode = "1313";

export function findMedicine(
  id: string | null | undefined,
): Medicine | undefined {
  return medicines.find((medicine) => medicine.id === id);
}

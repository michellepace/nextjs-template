export const speciesNames = {
  vampire: "Vampire",
  werewolf: "Werewolf",
  mummy: "Mummy",
  ghost: "Ghost",
  swampThing: "Swamp thing",
  skeleton: "Skeleton",
  gorgon: "Gorgon",
  slime: "Slime",
} as const;

export type Species = keyof typeof speciesNames;

export function isSpecies(value: string): value is Species {
  return Object.hasOwn(speciesNames, value);
}

export const speciesList = Object.keys(speciesNames).filter(isSpecies);

export type WingId = "belfry" | "gallery" | "crypt" | "lagoon" | "sunroom";

export interface Wing {
  id: WingId;
  name: string;
  climate: string;
  refuses: Partial<Record<Species, string>>;
}

export const bedsPerWing = 4;

export const wings: readonly Wing[] = [
  {
    id: "belfry",
    name: "Belfry",
    climate: "High and draughty",
    refuses: { slime: "slimes drip through the floorboards" },
  },
  {
    id: "gallery",
    name: "Moon Gallery",
    climate: "Full moonlight",
    refuses: { werewolf: "moonlight sets werewolves off" },
  },
  {
    id: "crypt",
    name: "Crypt",
    climate: "Cold and silent",
    refuses: { gorgon: "the cold makes snakes sluggish" },
  },
  {
    id: "lagoon",
    name: "Lagoon",
    climate: "Knee-deep and warm",
    refuses: {
      mummy: "bandages go soggy",
      skeleton: "bones float away",
    },
  },
  {
    id: "sunroom",
    name: "Sunroom",
    climate: "Bright by dawn",
    refuses: {
      vampire: "sunrise is fatal to vampires",
      ghost: "ghosts fade in daylight",
    },
  },
];

export interface Bed {
  id: string;
  name: string;
  wing: Wing;
  row: number;
  col: number;
}

export const beds: readonly Bed[] = wings.flatMap((wing, row) =>
  Array.from({ length: bedsPerWing }, (_, col) => ({
    id: `${wing.id}-${String(col + 1)}`,
    name: `${wing.name} ${String(col + 1)}`,
    wing,
    row,
    col,
  })),
);

export function bedsIn(wing: Wing): Bed[] {
  return beds.filter((bed) => bed.wing.id === wing.id);
}

const bedsById = new Map(beds.map((bed) => [bed.id, bed]));

export function findBed(bedId: string | null): Bed | undefined {
  return bedId === null ? undefined : bedsById.get(bedId);
}

export function bedRefusal(
  species: Species,
  bedId: string,
): string | undefined {
  return findBed(bedId)?.wing.refuses[species];
}

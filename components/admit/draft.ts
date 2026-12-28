import { tonight } from "@/lib/hospital/clock";
import type { Allergen } from "@/lib/hospital/patients";
import type { Admission } from "@/lib/hospital/shift";
import { bedRefusal, type Species } from "@/lib/hospital/ward";

export interface Draft {
  name: string;
  species: Species | null;
  origin: string | null;
  aura: string;
  complaint: string;
  allergies: Allergen[];
  menace: number;
  bedId: string | null;
}

export const emptyDraft: Draft = {
  name: "",
  species: null,
  origin: null,
  aura: "#4f7a3a",
  complaint: "",
  allergies: [],
  menace: 30,
  bedId: null,
};

export function yearsSince(isoDate: string): number {
  const years = Number(tonight.slice(0, 4)) - Number(isoDate.slice(0, 4));
  return isoDate.slice(5) > tonight.slice(5) ? years - 1 : years;
}

export function toAdmission(draft: Draft): Admission | undefined {
  const { species, origin, bedId, ...rest } = draft;
  if (!species || !origin || !bedId || bedRefusal(species, bedId)) {
    return undefined;
  }
  return { ...rest, species, bedId, age: yearsSince(origin) };
}

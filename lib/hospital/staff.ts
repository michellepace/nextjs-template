export interface StaffMember {
  id: string;
  name: string;
  role: string;
  skill: string;
}

export const staff: readonly StaffMember[] = [
  {
    id: "mortlock",
    name: "Dr Ada Mortlock",
    role: "Necromancer",
    skill: "Resuscitation, up to three centuries",
  },
  {
    id: "quill",
    name: "Sister Quill",
    role: "Ward sister",
    skill: "Runs the floor, fears nothing",
  },
  {
    id: "fenwick",
    name: "Fenwick Oose",
    role: "Exorcist",
    skill: "Possession, poltergeists, bad vibes",
  },
  {
    id: "brume",
    name: "Dr Iris Brume",
    role: "Alchemist",
    skill: "Dosing, antidotes, small fires",
  },
  {
    id: "hobb",
    name: "Hobb",
    role: "Porter",
    skill: "Lifts anything, asks nothing",
  },
];

export function findStaff(id: string | undefined): StaffMember | undefined {
  return staff.find((member) => member.id === id);
}

export function initials(name: string): string {
  const words = name.replace(/^(Dr|Sister) /, "").split(" ");
  return words.map((word) => word.charAt(0)).join("");
}

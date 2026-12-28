export const workoutTypes = [
  { id: "lower", label: "Lower body" },
  { id: "upper", label: "Upper body" },
  { id: "full", label: "Full body" },
  { id: "hiit", label: "HIIT" },
  { id: "pilates", label: "Pilates" },
  { id: "stretch", label: "Stretching" },
] as const;

export type WorkoutType = (typeof workoutTypes)[number]["id"];

export function isWorkoutType(value: unknown): value is WorkoutType {
  return workoutTypes.some((type) => type.id === value);
}

export function workoutTypeLabel(id: WorkoutType): string {
  return workoutTypes.find((type) => type.id === id)?.label ?? id;
}

const typeClues: [WorkoutType, RegExp][] = [
  ["pilates", /pilates|reformer|barre/i],
  ["stretch", /stretch|mobility|yoga|cool ?down|flexib/i],
  ["hiit", /hiit|tabata|cardio|interval/i],
  ["full", /full[- ]body|total body/i],
  ["lower", /lower|legs?\b|glutes?|squat|booty/i],
  ["upper", /upper|arms?\b|back\b|chest|shoulder|push/i],
];

export function guessWorkoutType(text: string): WorkoutType {
  return typeClues.find(([, clue]) => clue.test(text))?.[0] ?? "full";
}

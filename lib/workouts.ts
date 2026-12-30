export const workoutTypes = [
  "lower-body",
  "upper-body",
  "full-body",
  "hiit",
  "pilates",
  "stretching",
] as const;

export type WorkoutType = (typeof workoutTypes)[number];

export const workoutTypeLabels: Record<WorkoutType, string> = {
  "lower-body": "lower",
  "upper-body": "upper",
  "full-body": "full",
  hiit: "hiit",
  pilates: "pilates",
  stretching: "stretch",
};

export interface Workout {
  videoId: string;
  title: string;
  channel: string;
  durationSeconds: number;
  type: WorkoutType;
}

export function matchesSearch(workout: Workout, search: string): boolean {
  const searchable = [
    workout.title,
    workout.channel,
    workoutTypeLabels[workout.type],
  ]
    .join(" ")
    .toLowerCase();
  return search
    .trim()
    .toLowerCase()
    .split(/\s+/)
    .every((word) => searchable.includes(word));
}

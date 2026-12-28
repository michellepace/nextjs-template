import { workoutTypeLabel } from "@/lib/workout-types";
import type { Session, Workout } from "@/lib/workouts";

export interface WorkoutHistory {
  timesDone: number;
  lastDone: string | null;
  nextPlanned: string | null;
}

export const librarySorts = [
  { value: "recent", label: "Recently added" },
  { value: "neglected", label: "Longest since done" },
  { value: "shortest", label: "Shortest first" },
] as const;

export type LibrarySort = (typeof librarySorts)[number]["value"];

export function workoutsMatching(
  workouts: Workout[],
  query: string,
): Workout[] {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  return workouts.filter(({ title, channel, type }) => {
    const text = `${title} ${channel} ${workoutTypeLabel(type)}`.toLowerCase();
    return words.every((word) => text.includes(word));
  });
}

export function historyOf(
  workoutId: string,
  sessions: Session[],
  today: string,
): WorkoutHistory {
  const own = sessions
    .filter((session) => session.workoutId === workoutId)
    .toSorted((a, b) => a.date.localeCompare(b.date));
  const done = own.filter((session) => session.done);
  return {
    timesDone: done.length,
    lastDone: done.at(-1)?.date ?? null,
    nextPlanned:
      own.find(({ date, done: isDone }) => !isDone && date >= today)?.date ??
      null,
  };
}

export function sortWorkouts(
  workouts: Workout[],
  sort: LibrarySort,
  histories: Map<string, WorkoutHistory>,
): Workout[] {
  const lastDone = ({ id }: Workout) => histories.get(id)?.lastDone ?? "";
  switch (sort) {
    case "recent":
      return workouts.toSorted((a, b) => b.addedOn.localeCompare(a.addedOn));
    case "neglected":
      return workouts.toSorted((a, b) =>
        lastDone(a).localeCompare(lastDone(b)),
      );
    case "shortest":
      return workouts.toSorted((a, b) => a.durationSeconds - b.durationSeconds);
  }
}

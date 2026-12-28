import { expect, test } from "vitest";
import {
  historyOf,
  sortWorkouts,
  workoutsMatching,
  type WorkoutHistory,
} from "@/lib/library";
import type { Session, Workout } from "@/lib/workouts";

const today = "2026-12-30";

function workout(
  id: string,
  addedOn: string,
  minutes: number,
  type: Workout["type"],
): Workout {
  return {
    id,
    type,
    addedOn,
    title: `Session ${id}`,
    channel: "Studio Alba",
    description: "",
    durationSeconds: minutes * 60,
    inLibrary: true,
  };
}

const workouts = [
  workout("a", "2026-11-01", 30, "pilates"),
  workout("b", "2026-12-01", 10, "hiit"),
  workout("c", "2026-10-01", 20, "hiit"),
];

const sessions: Session[] = [
  { id: "1", workoutId: "a", date: "2026-12-28", done: true },
  { id: "2", workoutId: "a", date: "2026-12-01", done: true },
  { id: "3", workoutId: "a", date: "2026-12-29", done: false },
  { id: "4", workoutId: "a", date: "2027-01-02", done: false },
  { id: "5", workoutId: "b", date: "2026-12-10", done: true },
];

test("history counts what was done and ignores what was missed", () => {
  expect(historyOf("a", sessions, today)).toEqual({
    timesDone: 2,
    lastDone: "2026-12-28",
    nextPlanned: "2027-01-02",
  });
});

test("search matches every word against title, channel and type", () => {
  const ids = (query: string) =>
    workoutsMatching(workouts, query).map(({ id }) => id);
  expect(ids("alba HIIT")).toEqual(["b", "c"]);
  expect(ids("alba rowing")).toEqual([]);
  expect(ids("  ")).toEqual(["a", "b", "c"]);
});

test.for([
  ["recent", "bac"],
  ["neglected", "cba"],
  ["shortest", "bca"],
] as const)("sorts by %s", ([sort, order]) => {
  const histories = new Map<string, WorkoutHistory>(
    workouts.map(({ id }) => [id, historyOf(id, sessions, today)]),
  );
  expect(
    sortWorkouts(workouts, sort, histories)
      .map(({ id }) => id)
      .join(""),
  ).toBe(order);
});

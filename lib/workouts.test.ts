import { describe, expect, test } from "vitest";
import { addDays, daysFrom, startOfWeek } from "@/lib/dates";
import { mockWorkoutData } from "@/lib/mock-data";
import { videoIdFromUrl, watchUrl } from "@/lib/youtube-url";
import {
  addToLibrary,
  arrangeSessions,
  changeType,
  insertSession,
  isWorkoutData,
  libraryWorkouts,
  moveSession,
  plannedWorkouts,
  removeFromLibrary,
  removeSession,
  sessionIdsByDay,
  setSessionDone,
  type WorkoutData,
} from "@/lib/workouts";

const today = "2026-12-30";
const monday = "2026-12-28";
const tuesday = "2026-12-29";

const data: WorkoutData = {
  weeklyGoalMinutes: 120,
  workouts: [
    {
      id: "legs",
      type: "lower",
      title: "Legs",
      channel: "Marlow",
      description: "",
      durationSeconds: 1800,
      addedOn: monday,
      inLibrary: true,
    },
  ],
  sessions: [
    { id: "a", workoutId: "legs", date: monday, done: true },
    { id: "b", workoutId: "legs", date: monday, done: false },
    { id: "c", workoutId: "legs", date: tuesday, done: false },
  ],
};

const week = [monday, tuesday];

test("a session moves to the end of another day and keeps its state", () => {
  const moved = moveSession(data, "a", tuesday);
  expect(sessionIdsByDay(moved, week)).toEqual({
    [monday]: ["b"],
    [tuesday]: ["c", "a"],
  });
  expect(moved.sessions.find(({ id }) => id === "a")?.done).toBe(true);
});

test("rearranging a week changes days and order, and nothing else", () => {
  const nextWeek = {
    id: "d",
    workoutId: "legs",
    date: "2027-01-05",
    done: false,
  };
  const arranged = arrangeSessions(insertSession(data, nextWeek, 0), {
    [monday]: ["b"],
    [tuesday]: ["a", "c"],
  });
  expect(sessionIdsByDay(arranged, [...week, nextWeek.date])).toEqual({
    [monday]: ["b"],
    [tuesday]: ["a", "c"],
    [nextWeek.date]: ["d"],
  });
});

test("removing a session can be undone in place", () => {
  const [first] = data.sessions;
  if (!first) throw new Error("The fixture has sessions");
  expect(insertSession(removeSession(data, "a"), first, 0)).toEqual(data);
});

test("marking done changes one session", () => {
  const updated = setSessionDone(data, "c", true);
  expect(updated.sessions.map(({ done }) => done)).toEqual([true, false, true]);
});

test("removing from the library keeps what was done and drops what was planned", () => {
  const removed = removeFromLibrary(data, "legs");
  expect(libraryWorkouts(removed)).toEqual([]);
  expect(plannedWorkouts(removed).map(({ session }) => session.id)).toEqual([
    "a",
  ]);
});

test("adding a video again returns it to the library once", () => {
  const [legs] = data.workouts;
  if (!legs) throw new Error("The fixture has a workout");
  const restored = addToLibrary(removeFromLibrary(data, "legs"), legs);
  expect(libraryWorkouts(restored).map(({ id }) => id)).toEqual(["legs"]);
});

test("changing a type applies to past sessions too", () => {
  const updated = changeType(data, "legs", "full");
  expect(
    plannedWorkouts(updated).every(({ workout }) => workout.type === "full"),
  ).toBe(true);
});

describe("mock data", () => {
  const mock = mockWorkoutData(today);

  test("survives being saved and loaded", () => {
    expect(isWorkoutData(JSON.parse(JSON.stringify(mock)))).toBe(true);
    expect(isWorkoutData({ workouts: [{}], sessions: [] })).toBe(false);
  });

  test("every workout has a real watch link", () => {
    for (const { id } of mock.workouts)
      expect(videoIdFromUrl(watchUrl(id))).toBe(id);
  });

  test("has history, a mixed current week and nothing done in the future", () => {
    const past = mock.sessions.filter(({ date }) => date < today);
    expect(past.some(({ done }) => done)).toBe(true);
    expect(past.some(({ done }) => !done)).toBe(true);
    expect(mock.sessions.some(({ date, done }) => date > today && done)).toBe(
      false,
    );
    const thisWeek = daysFrom(startOfWeek(today), 7);
    expect(thisWeek).toContain(addDays(today, 1));
    expect(mock.sessions.some(({ date }) => thisWeek.includes(date))).toBe(
      true,
    );
  });
});

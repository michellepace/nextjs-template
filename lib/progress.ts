import { toMinutes } from "@/lib/duration";
import { workoutTypes, type WorkoutType } from "@/lib/workout-types";
import type { PlannedWorkout } from "@/lib/workouts";

export interface TypeTotal {
  type: WorkoutType;
  doneMinutes: number;
  plannedMinutes: number;
}

export interface DayTotal {
  date: string;
  types: TypeTotal[];
}

export interface Summary {
  doneCount: number;
  plannedCount: number;
  doneMinutes: number;
  plannedMinutes: number;
}

function minutesOf(planned: PlannedWorkout[]): number {
  return planned.reduce(
    (total, { workout }) => total + toMinutes(workout.durationSeconds),
    0,
  );
}

export function summarise(planned: PlannedWorkout[]): Summary {
  const done = planned.filter(({ session }) => session.done);
  return {
    doneCount: done.length,
    plannedCount: planned.length,
    doneMinutes: minutesOf(done),
    plannedMinutes: minutesOf(planned),
  };
}

export function totalsByType(planned: PlannedWorkout[]): TypeTotal[] {
  return workoutTypes.flatMap(({ id }) => {
    const ofType = planned.filter(({ workout }) => workout.type === id);
    if (ofType.length === 0) return [];
    const { doneMinutes, plannedMinutes } = summarise(ofType);
    return [{ type: id, doneMinutes, plannedMinutes }];
  });
}

export function totalsByDay(
  planned: PlannedWorkout[],
  days: string[],
): DayTotal[] {
  return days.map((date) => ({
    date,
    types: totalsByType(planned.filter(({ session }) => session.date === date)),
  }));
}

export function axisMaximum(minutes: number): number {
  const step = minutes > 90 ? 30 : 15;
  return Math.max(30, Math.ceil(minutes / step) * step);
}

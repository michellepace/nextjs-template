import { compareAsc, format } from "date-fns";
import type { Workout } from "@/lib/workouts";

export const timesOfDay = ["morning", "afternoon", "evening"] as const;

export type TimeOfDay = (typeof timesOfDay)[number];

export interface ScheduleDetails {
  date: Date;
  timeOfDay: TimeOfDay;
  note: string;
}

export type ScheduledWorkout = ScheduleDetails & {
  id: string;
  workout: Workout;
  done: boolean;
};

export function formatDay(date: Date) {
  return format(date, "EEEE d MMMM");
}

/** Groups entries by calendar day, earliest first, in time-of-day order. */
export function groupByDay(entries: ScheduledWorkout[]) {
  const sorted = entries.toSorted(
    (a, b) =>
      compareAsc(a.date, b.date) ||
      timesOfDay.indexOf(a.timeOfDay) - timesOfDay.indexOf(b.timeOfDay),
  );
  const groups = Map.groupBy(sorted, (entry) =>
    format(entry.date, "yyyy-MM-dd"),
  );
  return [...groups].map(([day, items]) => ({ day, items }));
}

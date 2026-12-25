export interface Workout {
  id: string;
  title: string;
  channel: string;
  minutes: number;
  thumbnail: string;
}

const TIMES_OF_DAY = ["morning", "afternoon", "evening"] as const;
export type TimeOfDay = (typeof TIMES_OF_DAY)[number];

export interface ScheduleDetails {
  date: string; // ISO date, such as "2026-01-31"
  time: TimeOfDay;
  note: string;
}

export type ScheduledWorkout = ScheduleDetails & {
  id: string;
  workout: Workout;
  done: boolean;
};

export interface DayGroup {
  date: string;
  items: ScheduledWorkout[];
}

function sample(
  id: string,
  title: string,
  channel: string,
  minutes: number,
): Workout {
  return { id, title, channel, minutes, thumbnail: `/workouts/${id}.svg` };
}

export const workouts: Workout[] = [
  sample(
    "full-body-kettlebell",
    "Full body kettlebell flow",
    "Iron & Oats",
    32,
  ),
  sample("morning-mobility", "Ten minute morning mobility", "Loose Limbs", 10),
  sample("beginner-5k", "Beginner 5K: guided run one", "Slow Miles Club", 28),
  sample("desk-shoulders", "Undo your desk shoulders", "Loose Limbs", 14),
  sample("dumbbell-legs", "Dumbbell leg day, no jumping", "Iron & Oats", 41),
  sample("vinyasa-evening", "Evening vinyasa to wind down", "Mat & Kettle", 35),
  sample(
    "hiit-small-space",
    "Small space HIIT, quiet feet",
    "Flat 3 Fitness",
    20,
  ),
  sample("core-basics", "Core basics without crunches", "Flat 3 Fitness", 15),
  sample("hill-repeats", "Hill repeats on a treadmill", "Slow Miles Club", 38),
  sample("yin-hips", "Yin yoga for tight hips", "Mat & Kettle", 52),
  sample("push-pull", "Push and pull upper body", "Iron & Oats", 45),
  sample("skipping-intervals", "Skipping rope intervals", "Flat 3 Fitness", 18),
];

export const channels = [
  ...new Set(workouts.map((workout) => workout.channel)),
].sort((a, b) => a.localeCompare(b));

export function filterWorkouts(
  list: Workout[],
  { search, channel }: { search: string; channel: string | null },
): Workout[] {
  const query = search.trim().toLowerCase();
  return list.filter(
    (workout) =>
      workout.title.toLowerCase().includes(query) &&
      (channel === null || workout.channel === channel),
  );
}

export function groupByDay(scheduled: ScheduledWorkout[]): DayGroup[] {
  const sorted = scheduled.toSorted(
    (a, b) =>
      a.date.localeCompare(b.date) ||
      TIMES_OF_DAY.indexOf(a.time) - TIMES_OF_DAY.indexOf(b.time),
  );
  const groups: DayGroup[] = [];
  for (const item of sorted) {
    const last = groups.at(-1);
    if (last?.date === item.date) last.items.push(item);
    else groups.push({ date: item.date, items: [item] });
  }
  return groups;
}

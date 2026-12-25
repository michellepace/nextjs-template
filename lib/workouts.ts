export interface Workout {
  id: string;
  title: string;
  channel: string;
  /** Length in whole minutes */
  minutes: number;
  thumbnail: string;
}

function workout(
  id: string,
  title: string,
  channel: string,
  minutes: number,
): Workout {
  return {
    id,
    title,
    channel,
    minutes,
    thumbnail: `/thumbnails/${id}.svg`,
  };
}

export const workouts: Workout[] = [
  workout(
    "full-body-dumbbell",
    "Full Body Dumbbell Strength",
    "Iron & Oak",
    40,
  ),
  workout(
    "morning-flow",
    "Morning Yoga Flow for Stiff Backs",
    "Slow Tide Yoga",
    25,
  ),
  workout(
    "low-impact-cardio",
    "Low Impact Cardio, No Jumping",
    "Kitchen Floor Fitness",
    30,
  ),
  workout("hip-mobility", "Deep Hip Mobility Routine", "Move Well Daily", 15),
  workout("core-pilates", "Core Pilates for Beginners", "Studio Marlowe", 20),
  workout(
    "tabata-express",
    "Tabata Express: 8 Rounds",
    "Kitchen Floor Fitness",
    12,
  ),
  workout(
    "kettlebell-basics",
    "Kettlebell Basics: Swing, Clean, Press",
    "Iron & Oak",
    35,
  ),
  workout(
    "evening-wind-down",
    "Evening Wind Down Stretch",
    "Slow Tide Yoga",
    18,
  ),
  workout(
    "treadmill-intervals",
    "Treadmill Intervals You Can Walk",
    "Second Wind Running",
    28,
  ),
  workout("desk-shoulder-reset", "Desk Shoulder Reset", "Move Well Daily", 10),
  workout("pilates-ring", "Pilates Ring Lower Body Burn", "Studio Marlowe", 32),
  workout(
    "bodyweight-ladder",
    "Bodyweight Ladder Challenge",
    "Second Wind Running",
    22,
  ),
];

export const channels = [...new Set(workouts.map((w) => w.channel))].sort(
  (a, b) => a.localeCompare(b),
);

export function filterWorkouts(
  items: Workout[],
  query: string,
  channel: string | null,
) {
  const needle = query.trim().toLowerCase();
  return items.filter(
    (item) =>
      item.title.toLowerCase().includes(needle) &&
      (channel === null || item.channel === channel),
  );
}

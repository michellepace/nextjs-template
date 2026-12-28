import { addDays, daysFrom, startOfWeek } from "@/lib/dates";
import type { WorkoutType } from "@/lib/workout-types";
import type {
  Session,
  VideoDetails,
  Workout,
  WorkoutData,
} from "@/lib/workouts";

type CatalogueEntry = [
  id: string,
  type: WorkoutType,
  title: string,
  channel: string,
  durationSeconds: number,
  description: string,
];

const catalogue: CatalogueEntry[] = [
  [
    "sQt4LegDay1",
    "lower",
    "35 Min Leg Day: Squats, Lunges and Slow Pulses",
    "Marlow Strength",
    2112,
    "A dumbbell leg session in four blocks. Each block repeats twice, with a minute off between them. Grab one heavy pair and one light pair.",
  ],
  [
    "gLut3sBand2",
    "lower",
    "Glute Bridge Ladder with a Resistance Band",
    "Ines Moves",
    1275,
    "Climb from five reps to fifteen and back down. You only need a loop band and a mat.",
  ],
  [
    "kN33FrndLy3",
    "lower",
    "Knee-Friendly Lower Body, No Jumping",
    "Marlow Strength",
    1684,
    "Hinges, bridges and step-backs that keep the load off your knees. Good for a day after running.",
  ],
  [
    "pUshPull4uP",
    "upper",
    "Push and Pull: 30 Minute Upper Body",
    "Marlow Strength",
    1820,
    "Supersets for chest, back and shoulders. Finish with a two-minute plank series.",
  ],
  [
    "aRmsFin1sh5",
    "upper",
    "Arms and Shoulders Finisher",
    "Tobi Trains",
    734,
    "Twelve minutes of curls, raises and dips. Add it to the end of any session.",
  ],
  [
    "fUllb0dY6kb",
    "full",
    "One Kettlebell, Full Body, 40 Minutes",
    "Tobi Trains",
    2405,
    "Swings, cleans, goblet squats and carries. The pace is steady, so choose a weight you can keep moving.",
  ],
  [
    "fB20noKit7x",
    "full",
    "20 Minute Full Body with No Equipment",
    "Ines Moves",
    1218,
    "Six moves, three rounds, no kit. Works in a hotel room.",
  ],
  [
    "hI1T20tabt8",
    "hiit",
    "Tabata Twenty: Low Impact HIIT",
    "Pace Club",
    1224,
    "Twenty seconds on, ten off, five rounds. Every move has a low-impact version on screen.",
  ],
  [
    "hIitSkip9rp",
    "hiit",
    "Skipping Rope HIIT for Small Spaces",
    "Pace Club",
    932,
    "Fifteen minutes of intervals. No rope? Do the same footwork without one.",
  ],
  [
    "pIl8core10m",
    "pilates",
    "Pilates Core: The Slow Hundred",
    "Studio Alba",
    1510,
    "Classical mat work at half speed. Expect shaking by minute twelve.",
  ],
  [
    "pIlFlow11am",
    "pilates",
    "Morning Mat Pilates Flow",
    "Studio Alba",
    1865,
    "A gentle start that builds to side planks and teasers. One continuous flow, no counting.",
  ],
  [
    "hIpsOpen12s",
    "stretch",
    "Hips and Hamstrings: Deep Stretch",
    "Slow Sunday",
    1108,
    "Long holds for desk legs and runners. Have a cushion nearby.",
  ],
  [
    "bEdt1me13st",
    "stretch",
    "Ten Minute Stretch Before Bed",
    "Slow Sunday",
    615,
    "Lights down, no talking after the first minute.",
  ],
];

const lookupResults: Omit<VideoDetails, "id">[] = [
  {
    title: "25 Minute Dumbbell Upper Body, No Repeats",
    channel: "Tobi Trains",
    durationSeconds: 1540,
    description:
      "Twenty different moves, forty seconds each. Nothing comes round twice, so the time goes quickly.",
  },
  {
    title: "Wall Pilates for Beginners",
    channel: "Studio Alba",
    durationSeconds: 1290,
    description:
      "All you need is a clear bit of wall. Six moves with a longer rest between each.",
  },
  {
    title: "Leg Day Express: 18 Minutes of Squats",
    channel: "Marlow Strength",
    durationSeconds: 1083,
    description: "Short on time, not on effort. Bodyweight or dumbbells.",
  },
  {
    title: "Sprint Intervals at Home: 15 Minute HIIT",
    channel: "Pace Club",
    durationSeconds: 921,
    description:
      "Ten rounds of thirty seconds. Warm-up and cool-down included.",
  },
];

const weeklyPlan: WorkoutType[][] = [
  ["lower", "stretch"],
  ["pilates"],
  ["upper", "hiit"],
  ["stretch"],
  ["full", "hiit", "stretch"],
  ["lower", "pilates"],
  [],
];

const pastWeeks = 8;
const upcomingWeeks = 1;
const doneRhythm = [true, true, false, true, true, true, false, true, true];

function workoutFrom(entry: CatalogueEntry, addedOn: string): Workout {
  const [id, type, title, channel, durationSeconds, description] = entry;
  return {
    id,
    type,
    title,
    channel,
    durationSeconds,
    description,
    addedOn,
    inLibrary: true,
  };
}

export function mockWorkoutData(today: string): WorkoutData {
  const firstDay = addDays(startOfWeek(today), -7 * pastWeeks);
  const sessions: Session[] = [];
  for (const [dayIndex, date] of daysFrom(
    firstDay,
    7 * (pastWeeks + 1 + upcomingWeeks),
  ).entries()) {
    const week = Math.floor(dayIndex / 7);
    for (const [slot, type] of (weeklyPlan[dayIndex % 7] ?? []).entries()) {
      const choices = catalogue.filter((entry) => entry[1] === type);
      const [workoutId] = choices[(week + slot) % choices.length] ?? [];
      if (!workoutId) continue;
      const position = sessions.length;
      const kept = doneRhythm[position % doneRhythm.length] ?? true;
      sessions.push({
        id: `planned-${String(position)}`,
        workoutId,
        date,
        done: date < today ? kept : date === today && slot === 0,
      });
    }
  }
  return {
    workouts: catalogue.map((entry, index) =>
      workoutFrom(entry, addDays(firstDay, index)),
    ),
    sessions,
    weeklyGoalMinutes: 180,
  };
}

export const unavailableVideoId = "unavailable";
const lookupDelayMilliseconds = 900;

export async function lookUpVideo(id: string): Promise<VideoDetails | null> {
  await new Promise((resolve) => setTimeout(resolve, lookupDelayMilliseconds));
  if (id === unavailableVideoId) return null;
  const characterSum = Array.from(id).reduce(
    (sum, character) => sum + (character.codePointAt(0) ?? 0),
    0,
  );
  const details = lookupResults[characterSum % lookupResults.length];
  return details ? { id, ...details } : null;
}

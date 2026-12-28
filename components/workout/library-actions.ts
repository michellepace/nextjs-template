import { toast } from "@ui-sdk/react/toast";
import { formatDate } from "@/lib/dates";
import { updateWorkoutData } from "@/lib/workout-store";
import {
  addSessions,
  addToLibrary,
  removeSession,
  type Session,
  type Workout,
} from "@/lib/workouts";

function describe(workouts: Workout[]): string {
  const [first] = workouts;
  return workouts.length === 1 && first
    ? first.title
    : `${String(workouts.length)} workouts`;
}

function newSessions(workouts: Workout[], dates: string[]): Session[] {
  const addedAt = String(Date.now());
  return dates.flatMap((date) =>
    workouts.map((workout) => ({
      id: `${workout.id}-${date}-${addedAt}`,
      workoutId: workout.id,
      date,
      done: false,
    })),
  );
}

export function scheduleWorkouts(workouts: Workout[], dates: string[]) {
  const sessions = newSessions(workouts, dates);
  updateWorkoutData((data) => addSessions(data, sessions));
  const [date] = dates;
  toast(
    dates.length === 1 && date
      ? `Added to ${formatDate(date, "short")}`
      : `Added to ${String(dates.length)} days`,
    {
      description: describe(workouts),
      action: {
        label: "Undo",
        onAction: () =>
          updateWorkoutData((data) =>
            sessions.reduce(
              (current, { id }) => removeSession(current, id),
              data,
            ),
          ),
      },
    },
  );
}

export function saveWorkout(workout: Workout, date: string | null) {
  updateWorkoutData((data) => addToLibrary(data, workout));
  if (date) scheduleWorkouts([workout], [date]);
  else toast("Saved to your library", { description: workout.title });
}

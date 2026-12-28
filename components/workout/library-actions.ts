import { toast } from "@/components/shell/toaster";
import { formatDate } from "@/lib/dates";
import { readWorkoutData, updateWorkoutData } from "@/lib/workout-store";
import { workoutTypeLabel, type WorkoutType } from "@/lib/workout-types";
import {
  addSessions,
  addToLibrary,
  changeType,
  removeFromLibrary,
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

export function setWorkoutType(workout: Workout, type: WorkoutType) {
  if (type === workout.type) return;
  updateWorkoutData((data) => changeType(data, workout.id, type));
  toast(`Changed to ${workoutTypeLabel(type)}`, {
    description: workout.title,
    action: {
      label: "Undo",
      onAction: () =>
        updateWorkoutData((data) => changeType(data, workout.id, workout.type)),
    },
  });
}

export function removeWorkout(workout: Workout) {
  const dropped = readWorkoutData().sessions.filter(
    (session) => session.workoutId === workout.id && !session.done,
  );
  updateWorkoutData((data) => removeFromLibrary(data, workout.id));
  toast("Removed from your library", {
    description: workout.title,
    action: {
      label: "Undo",
      onAction: () =>
        updateWorkoutData((data) =>
          addSessions(addToLibrary(data, workout), dropped),
        ),
    },
  });
}

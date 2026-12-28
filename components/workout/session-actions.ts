import { toast } from "@/components/shell/toaster";
import { formatDate } from "@/lib/dates";
import { readWorkoutData, updateWorkoutData } from "@/lib/workout-store";
import {
  insertSession,
  moveSession,
  removeSession,
  setSessionDone,
  type PlannedWorkout,
  type Session,
} from "@/lib/workouts";

function restoreSession(session: Session, index: number) {
  updateWorkoutData((data) =>
    insertSession(removeSession(data, session.id), session, index),
  );
}

function indexOfSession(session: Session): number {
  return readWorkoutData().sessions.findIndex(({ id }) => id === session.id);
}

export function markSession(session: Session, done: boolean) {
  updateWorkoutData((data) => setSessionDone(data, session.id, done));
}

export function announceMove(
  { session, workout }: PlannedWorkout,
  date: string,
  index = indexOfSession(session),
) {
  toast(`Moved to ${formatDate(date, "short")}`, {
    description: workout.title,
    action: { label: "Undo", onAction: () => restoreSession(session, index) },
  });
}

export function moveToDay(planned: PlannedWorkout, date: string) {
  const index = indexOfSession(planned.session);
  updateWorkoutData((data) => moveSession(data, planned.session.id, date));
  announceMove(planned, date, index);
}

export function removeFromDay({ session, workout }: PlannedWorkout) {
  const index = indexOfSession(session);
  updateWorkoutData((data) => removeSession(data, session.id));
  toast(`Removed from ${formatDate(session.date, "short")}`, {
    description: workout.title,
    action: { label: "Undo", onAction: () => restoreSession(session, index) },
  });
}

import { toast } from "@ui-sdk/react/toast";
import { findPlanned, type Plan, positionOf } from "@/lib/plan";
import { moveToDay, restorePlanned, setDone, unplan } from "@/lib/plan-store";
import type { ScheduledWorkout } from "@/lib/scheduled-workout";
import { type Day, fullDayName } from "@/lib/week";

export function markDone(id: string, done: boolean): void {
  setDone(id, done);
  toast.dismiss(id);
}

export function removeWithUndo(plan: Plan, scheduled: ScheduledWorkout): void {
  changeWithUndo("Removed", plan, scheduled, () => unplan(scheduled.id));
}

export function moveWithUndo(
  plan: Plan,
  scheduled: ScheduledWorkout,
  day: Day,
): void {
  changeWithUndo(`Moved to ${fullDayName(day)}`, plan, scheduled, () =>
    moveToDay(scheduled.id, day),
  );
}

export function askIfDone({ id, workout }: ScheduledWorkout): void {
  toast("Finished?", {
    id,
    description: workout.title,
    duration: 10_000,
    action: { label: "Mark done", onAction: () => setDone(id, true) },
  });
}

function changeWithUndo(
  message: string,
  plan: Plan,
  { id, workout }: ScheduledWorkout,
  change: () => void,
): void {
  const planned = findPlanned(plan, id);
  const position = positionOf(plan, id);
  if (!planned || !position) return;
  change();
  toast(message, {
    description: workout.title,
    action: {
      label: "Undo",
      onAction: () => restorePlanned(planned, position),
    },
  });
}

import { toast } from "@ui-sdk/react/toast";
import { setDone } from "@/lib/plan-store";
import type { ScheduledWorkout } from "@/lib/scheduled-workout";

export function askIfDone({ id, workout }: ScheduledWorkout): void {
  toast("Finished?", {
    id: finishedPromptId(id),
    description: workout.title,
    duration: 10_000,
    action: { label: "Mark done", onAction: () => setDone(id, true) },
  });
}

export function stopAskingIfDone(id: string): void {
  toast.dismiss(finishedPromptId(id));
}

function finishedPromptId(id: string): string {
  return `finished-${id}`;
}

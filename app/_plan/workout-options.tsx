import { CheckIcon, Trash2Icon, Undo2Icon } from "lucide-react";
import { DayPicker } from "@/components/day-picker";
import {
  createPopoverController,
  Popover,
  PopoverAction,
  PopoverContent,
  PopoverTitle,
} from "@/components/ui/popover";
import { type Plan, positionOf } from "@/lib/plan";
import type { ScheduledWorkout } from "@/lib/scheduled-workout";
import { type Day, shiftWeeks, weekContaining } from "@/lib/week";
import { addTriggerId } from "./day-in-view";
import { markDone, moveWithUndo, removeWithUndo } from "./workout-actions";

interface WorkoutOnDay {
  scheduled: ScheduledWorkout;
  day: Day;
}

export const workoutOptions = createPopoverController<WorkoutOnDay>();

export function workoutOptionsTriggerId(id: string): string {
  return `workout-options-${id}`;
}

interface WorkoutOptionsProps {
  plan: Plan;
  weekOf: Day;
  today: Day;
  scheduledOn: (day: Day) => readonly ScheduledWorkout[];
}

export function WorkoutOptions({
  plan,
  weekOf,
  today,
  scheduledOn,
}: WorkoutOptionsProps) {
  return (
    <Popover controller={workoutOptions} presentation="auto">
      <PopoverContent<WorkoutOnDay>
        align="end"
        initialFocus="content"
        finalFocus={() => {
          const payload = workoutOptions.getPayload();
          return payload
            ? (document.getElementById(
                workoutOptionsTriggerId(payload.scheduled.id),
              ) ?? document.getElementById(addTriggerId(payload.day)))
            : null;
        }}
      >
        {({ payload }) =>
          payload && (
            <div className="p-2">
              <div className="px-3 pt-2 pb-3">
                <PopoverTitle>{payload.scheduled.workout.title}</PopoverTitle>
              </div>
              <PopoverAction
                onClick={() =>
                  markDone(payload.scheduled.id, !payload.scheduled.done)
                }
              >
                {payload.scheduled.done ? (
                  <Undo2Icon aria-hidden />
                ) : (
                  <CheckIcon aria-hidden />
                )}
                {payload.scheduled.done ? "Mark not done" : "Mark done"}
              </PopoverAction>
              <p className="px-3 pt-3 pb-2 text-sm text-muted-foreground">
                Move to
              </p>
              <DayPicker
                label="Move to"
                weeks={[
                  weekContaining(weekOf),
                  weekContaining(shiftWeeks(weekOf, 1)),
                ]}
                day={positionOf(plan, payload.scheduled.id)?.day ?? payload.day}
                today={today}
                scheduledOn={scheduledOn}
                onPick={(day) => {
                  moveWithUndo(plan, payload.scheduled, day);
                  workoutOptions.close();
                }}
              />
              <div className="pt-3">
                <PopoverAction
                  onClick={() => removeWithUndo(plan, payload.scheduled)}
                >
                  <Trash2Icon aria-hidden className="text-danger" />
                  Remove from plan
                </PopoverAction>
              </div>
            </div>
          )
        }
      </PopoverContent>
    </Popover>
  );
}

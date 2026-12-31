import { CheckIcon, Trash2Icon, Undo2Icon } from "lucide-react";
import { DayPicker } from "@/components/day-picker";
import {
  createPopoverController,
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverHeading,
  PopoverHiddenTitle,
} from "@/components/ui/popover";
import { SurfaceHeader } from "@/components/ui/surface-header";
import { dayOf, type Plan } from "@/lib/plan";
import { moveToDay, setDone, unplan } from "@/lib/plan-store";
import type { ScheduledWorkout } from "@/lib/scheduled-workout";
import { type Day, shiftWeeks, type Week, weekContaining } from "@/lib/week";
import { addTriggerId } from "./day-in-view";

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
  week: Week;
  today: Day;
  scheduledOn: (day: Day) => readonly ScheduledWorkout[];
}

export function WorkoutOptions({
  plan,
  week,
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
            <>
              <SurfaceHeader>
                <PopoverHiddenTitle>
                  {payload.scheduled.workout.title}
                </PopoverHiddenTitle>
                <PopoverHeading>Move to…</PopoverHeading>
              </SurfaceHeader>
              <DayPicker
                label="Move to"
                weeks={[week, weekContaining(shiftWeeks(week[0], 1))]}
                day={dayOf(plan, payload.scheduled.id) ?? payload.day}
                today={today}
                scheduledOn={scheduledOn}
                onPick={(day) => {
                  moveToDay(payload.scheduled.id, day);
                  workoutOptions.close();
                }}
              />
              <div className="flex justify-between border-t border-divider py-3">
                <PopoverClose
                  variant="plain"
                  onClick={() =>
                    setDone(payload.scheduled.id, !payload.scheduled.done)
                  }
                >
                  {payload.scheduled.done ? (
                    <Undo2Icon aria-hidden className="text-muted-foreground" />
                  ) : (
                    <CheckIcon aria-hidden className="text-muted-foreground" />
                  )}
                  {payload.scheduled.done ? "Mark not done" : "Mark done"}
                </PopoverClose>
                <PopoverClose
                  aria-label="Remove from plan"
                  onClick={() => unplan(payload.scheduled.id)}
                >
                  <Trash2Icon aria-hidden />
                  Remove
                </PopoverClose>
              </div>
            </>
          )
        }
      </PopoverContent>
    </Popover>
  );
}

import { CheckIcon, PlusIcon } from "lucide-react";
import { stopAskingIfDone } from "@/components/finished-prompt";
import { ToggleRow } from "@/components/ui/toggle";
import { WorkoutSummary } from "@/components/workout-summary";
import { nextDayPlanned, type Plan, workoutsOn } from "@/lib/plan";
import { planVideo, unplan } from "@/lib/plan-store";
import { type Day, nearbyDayName } from "@/lib/week";
import type { Workout } from "@/lib/workouts";

interface LibraryRowProps {
  workout: Workout;
  day: Day;
  plan: Plan;
  today: Day;
}

export function LibraryRow({ workout, day, plan, today }: LibraryRowProps) {
  const planned = workoutsOn(plan, day).find(
    ({ videoId }) => videoId === workout.videoId,
  );

  const plannedDay = planned
    ? undefined
    : nextDayPlanned(plan, workout.videoId, today);

  return (
    <ToggleRow
      pressed={planned !== undefined}
      disabled={planned?.done}
      onPressedChange={() => {
        if (planned) {
          unplan(planned.id);
          stopAskingIfDone(planned.id);
        } else planVideo(workout.videoId, day);
      }}
    >
      <WorkoutSummary
        workout={workout}
        note={plannedDay && `planned ${nearbyDayName(plannedDay, today)}`}
      />
      <span
        aria-hidden
        className="grid size-7 shrink-0 place-items-center rounded-full text-muted-foreground transition-[scale,background-color,color] duration-200 group-active/row:scale-85 group-data-pressed/row:bg-primary group-data-pressed/row:text-primary-foreground [&_svg]:size-5 [&_svg]:stroke-[1.5]"
      >
        {planned ? <CheckIcon /> : <PlusIcon />}
      </span>
    </ToggleRow>
  );
}

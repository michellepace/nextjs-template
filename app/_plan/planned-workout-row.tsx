import { EllipsisIcon, EqualIcon, Trash2Icon } from "lucide-react";
import { PopoverTrigger } from "@/components/ui/popover";
import { WorkoutSummary } from "@/components/workout-summary";
import type { ScheduledWorkout } from "@/lib/scheduled-workout";
import type { Day } from "@/lib/week";
import { youTubeUrl } from "@/lib/you-tube";
import { rememberOpenedWorkout } from "./opened-workout";
import { PlanBoardHandle, PlanBoardWorkout } from "./plan-board";
import { SwipePanel } from "./swipe-panel";
import { workoutOptions, workoutOptionsTriggerId } from "./workout-options";

const MIDDLE_BUTTON = 1;

interface PlannedWorkoutRowProps {
  scheduled: ScheduledWorkout;
  day: Day;
}

export function PlannedWorkoutRow({ scheduled, day }: PlannedWorkoutRowProps) {
  const { id, done, workout } = scheduled;

  return (
    <PlanBoardWorkout
      value={id}
      className="group/workout @container relative overflow-clip bg-inherit transition-[scale,opacity,background-color] duration-200 select-none data-drag-preview:scale-102 data-drag-preview:rounded-control data-drag-preview:bg-popover! data-drag-preview:shadow-lg data-drag-preview:in-has-data-receiving:opacity-0 data-dragging:opacity-30 data-moving:bg-muted sm:rounded-control"
    >
      <SwipePanel
        side="left"
        colour={
          done
            ? "bg-success"
            : "bg-primary group-data-swipe-reached/workout:bg-success"
        }
      >
        Done
      </SwipePanel>
      <SwipePanel
        side="right"
        colour="bg-primary group-data-swipe-reached/workout:bg-danger"
      >
        <Trash2Icon
          role="img"
          aria-label="Remove"
          className="size-6 stroke-[1.5]"
        />
      </SwipePanel>
      <div className="relative flex translate-x-(--swipe-offset) items-center bg-inherit py-1.5 transition-[translate,background-color] duration-200 ease-out group-data-swiping/workout:transition-none xl:block xl:p-1.5 xl:hover:bg-muted">
        <PlanBoardHandle
          aria-label={`Reorder ${workout.title}`}
          className="grid w-6 shrink-0 cursor-grab place-items-center self-stretch rounded-control text-muted-foreground transition-opacity focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring xl:absolute xl:top-2.5 xl:left-2.5 xl:z-10 xl:size-control xl:bg-popover xl:pointer-fine:pointer-events-none xl:pointer-fine:not-focus-visible:opacity-0"
        >
          <EqualIcon aria-hidden className="size-5 stroke-[1.5]" />
        </PlanBoardHandle>
        <a
          href={youTubeUrl(workout.videoId)}
          target="_blank"
          rel="noreferrer"
          draggable={false}
          onClick={() => rememberOpenedWorkout(id)}
          onAuxClick={({ button }) => {
            if (button === MIDDLE_BUTTON) rememberOpenedWorkout(id);
          }}
          className="flex min-w-0 flex-1 rounded-thumbnail transition-opacity focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring active:opacity-70"
        >
          <WorkoutSummary workout={workout} done={done} />
        </a>
        <span className="-mt-1.5 self-start transition-opacity xl:absolute xl:top-2.5 xl:right-2.5 xl:mt-0 xl:rounded-full xl:bg-popover xl:pointer-fine:not-group-hover/workout:not-focus-within:not-has-aria-expanded:opacity-0">
          <PopoverTrigger
            id={workoutOptionsTriggerId(id)}
            controller={workoutOptions}
            payload={{ scheduled, day }}
            variant="plain"
            shape="icon"
            aria-label={`Options for ${workout.title}`}
          >
            <EllipsisIcon aria-hidden className="fill-current stroke-3" />
          </PopoverTrigger>
        </span>
      </div>
    </PlanBoardWorkout>
  );
}

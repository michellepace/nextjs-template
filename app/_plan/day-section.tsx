import { PlusIcon } from "lucide-react";
import { addWorkoutDialog } from "@/components/add-workout/add-workout-dialog";
import { DialogTrigger } from "@/components/ui/dialog";
import { formatDuration } from "@/lib/format-duration";
import { type ScheduledWorkout, totalSeconds } from "@/lib/scheduled-workout";
import { type Day, dayTitle } from "@/lib/week";
import { addTriggerId, daySectionId } from "./day-in-view";
import { PlanBoardDay } from "./plan-board";
import { PlannedWorkoutRow } from "./planned-workout-row";

interface DaySectionProps {
  day: Day;
  today: Day;
  scheduled: readonly ScheduledWorkout[];
}

export function DaySection({ day, today, scheduled }: DaySectionProps) {
  const title = dayTitle(day, today);

  return (
    <section
      id={daySectionId(day)}
      aria-label={title}
      className={`flex flex-col bg-background py-1 sm:rounded-card sm:px-1 ${day === today ? "sm:bg-card" : ""}`}
    >
      <div className="flex items-center gap-2 pl-7 sm:pl-6 xl:pl-1.5">
        <h2 className="text-base font-semibold xl:sr-only">{title}</h2>
        <p className="mr-auto text-sm text-muted-foreground tabular-nums">
          {scheduled.length > 0 && formatDuration(totalSeconds(scheduled))}
        </p>
        <DialogTrigger
          id={addTriggerId(day)}
          controller={addWorkoutDialog}
          payload={day}
          variant="plain"
          shape="icon"
          aria-label={`Add to ${title}`}
        >
          <PlusIcon aria-hidden />
        </DialogTrigger>
      </div>
      <PlanBoardDay value={day} className="min-h-2 flex-1 bg-inherit">
        {scheduled.map((planned) => (
          <PlannedWorkoutRow key={planned.id} scheduled={planned} day={day} />
        ))}
      </PlanBoardDay>
    </section>
  );
}

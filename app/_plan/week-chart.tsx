import { workoutTypeColour } from "@/components/workout-type-colour";
import { formatMinutes } from "@/lib/format-minutes";
import { type ScheduledWorkout, totalSeconds } from "@/lib/scheduled-workout";
import {
  type Day,
  dayOfMonth,
  fullDayName,
  type Week,
  weekdayInitial,
} from "@/lib/week";
import { pointOutDay } from "./day-in-view";
import { PlanBoardChartDay } from "./plan-board";

const SHORTEST_FULL_HEIGHT_SECONDS = 3600;

interface WeekChartProps {
  today: Day;
  week: Week;
  scheduledOn: (day: Day) => readonly ScheduledWorkout[];
}

export function WeekChart({ today, week, scheduledOn }: WeekChartProps) {
  const days = week.map((day) => ({ day, scheduled: scheduledOn(day) }));
  const fullHeightSeconds = Math.max(
    SHORTEST_FULL_HEIGHT_SECONDS,
    ...days.map(({ scheduled }) => totalSeconds(scheduled)),
  );

  return (
    <ol className="grid grid-cols-7 px-3.5 sm:px-0 xl:gap-3">
      {days.map(({ day, scheduled }) => (
        <PlanBoardChartDay
          key={day}
          value={day}
          className="rounded-control transition-colors data-receiving:bg-muted"
        >
          <button
            type="button"
            aria-label={`${fullDayName(day)}, ${formatMinutes(totalSeconds(scheduled))} planned`}
            aria-current={day === today ? "date" : undefined}
            onClick={() => pointOutDay(day)}
            className="group flex w-full flex-col items-center rounded-control py-1 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring"
          >
            <span className="flex h-12 w-6 flex-col justify-end gap-0.5 xl:h-20 xl:w-10">
              {scheduled.length === 0 && (
                <span className="h-0.5 rounded-bar bg-muted" />
              )}
              {scheduled.map(({ id, done, workout }) => (
                <span
                  key={id}
                  style={{
                    height: `${String((workout.durationSeconds / fullHeightSeconds) * 100)}%`,
                  }}
                  className={`relative rounded-bar transition-[height] duration-300 after:absolute after:inset-px after:rounded-[1px] after:bg-background/75 after:transition-opacity after:duration-300 ${workoutTypeColour[workout.type]} ${done ? "after:opacity-0" : ""}`}
                />
              ))}
            </span>
            <span className="mt-2 text-xs text-muted-foreground">
              {weekdayInitial(day)}
            </span>
            <span
              className={`grid size-6 place-items-center rounded-full text-xs tabular-nums ${day === today ? "bg-primary font-semibold text-primary-foreground" : "group-hover:bg-muted"}`}
            >
              {dayOfMonth(day)}
            </span>
          </button>
        </PlanBoardChartDay>
      ))}
    </ol>
  );
}

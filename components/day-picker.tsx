import { WeekGrid, WeekGridDay } from "@/components/ui/toggle";
import type { ScheduledWorkout } from "@/lib/scheduled-workout";
import {
  type Day,
  dayOfMonth,
  fullDayName,
  type Week,
  weekdayInitial,
} from "@/lib/week";
import { workoutTypeColour } from "./workout-type-colour";

interface DayPickerProps {
  label: string;
  weeks: readonly Week[];
  day: Day;
  today: Day;
  scheduledOn: (day: Day) => readonly ScheduledWorkout[];
  onPick: (day: Day) => void;
}

export function DayPicker({
  label,
  weeks,
  day,
  today,
  scheduledOn,
  onPick,
}: DayPickerProps) {
  return (
    <div>
      <div
        aria-hidden
        className="grid grid-cols-7 pb-1 text-center text-xs text-muted-foreground"
      >
        {weeks[0]?.map((weekday) => (
          <span key={weekday}>{weekdayInitial(weekday)}</span>
        ))}
      </div>
      <WeekGrid
        aria-label={label}
        value={[day]}
        deselectable={false}
        onValueChange={([picked]) => {
          if (picked !== undefined) onPick(picked);
        }}
      >
        {weeks.flat().map((option) => (
          <WeekGridDay
            key={option}
            value={option}
            aria-label={fullDayName(option)}
            aria-current={option === today ? "date" : undefined}
          >
            <span className="grid size-7 place-items-center rounded-full underline-offset-4 transition-colors group-hover/day:bg-muted group-aria-[current=date]/day:font-semibold group-not-data-pressed/day:group-aria-[current=date]/day:underline group-data-pressed/day:bg-primary group-data-pressed/day:text-primary-foreground">
              {dayOfMonth(option)}
            </span>
            <span aria-hidden className="flex h-1.5 gap-0.5">
              {scheduledOn(option).map(({ id, workout }) => (
                <span
                  key={id}
                  className={`size-1.5 rounded-full transition-[scale] duration-300 ease-spring starting:scale-0 ${workoutTypeColour[workout.type]}`}
                />
              ))}
            </span>
          </WeekGridDay>
        ))}
      </WeekGrid>
    </div>
  );
}

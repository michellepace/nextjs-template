import { typeFill, typeOutline } from "@/components/workout/type-styles";
import { formatDate } from "@/lib/dates";
import type { PlannedWorkout } from "@/lib/workouts";

export function dayAnchor(day: string): string {
  return `day-${day}`;
}

export function WeekStrip({
  days,
  today,
  planned,
}: {
  days: string[];
  today: string;
  planned: PlannedWorkout[];
}) {
  return (
    <nav
      aria-label="Days this week"
      className="sticky top-0 z-20 -mx-4 border-b border-border bg-background px-3 py-2 lg:hidden"
    >
      <ul className="grid grid-cols-7">
        {days.map((day) => {
          const ofDay = planned.filter(({ session }) => session.date === day);
          const doneCount = ofDay.filter(({ session }) => session.done).length;
          return (
            <li key={day}>
              <a
                href={`#${dayAnchor(day)}`}
                onClick={(event) => {
                  event.preventDefault();
                  document.getElementById(dayAnchor(day))?.scrollIntoView();
                }}
                aria-label={`${formatDate(day, "long")}, ${String(doneCount)} of ${String(ofDay.length)} done`}
                aria-current={day === today ? "date" : undefined}
                className="group flex h-full flex-col items-center gap-1 rounded-lg py-1 no-underline"
              >
                <span className="text-xs text-muted-foreground">
                  {formatDate(day, "weekday")}
                </span>
                <span className="grid size-8 place-items-center rounded-full text-base font-bold tabular-nums group-aria-[current=date]:bg-primary group-aria-[current=date]:text-primary-foreground">
                  {formatDate(day, "dayOfMonth")}
                </span>
                <span className="flex h-4 flex-col justify-start gap-0.5">
                  {ofDay.slice(0, 3).map(({ session, workout }) => (
                    <span
                      key={session.id}
                      className={`h-1 w-6 rounded-full border ${typeOutline[workout.type]} ${session.done ? typeFill[workout.type] : ""}`}
                    />
                  ))}
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

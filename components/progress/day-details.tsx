import { Check, X } from "lucide-react";
import { TypeLabel } from "@/components/workout/type-label";
import { formatDate } from "@/lib/dates";
import { formatMinutes, toMinutes } from "@/lib/duration";
import type { PlannedWorkout } from "@/lib/workouts";

function status(isDone: boolean, date: string, today: string): string {
  if (isDone) return "Done";
  return date < today ? "Not done" : "Planned";
}

export function DayDetails({
  day,
  today,
  planned,
  isFiltered,
}: {
  day: string;
  today: string;
  planned: PlannedWorkout[];
  isFiltered: boolean;
}) {
  return (
    <section aria-label="Chosen day" aria-live="polite">
      <h2 className="text-base font-bold">{formatDate(day, "long")}</h2>
      {planned.length === 0 ? (
        <p className="py-3 text-sm text-muted-foreground">
          {isFiltered
            ? "Nothing of the chosen types."
            : "Nothing planned. A rest day."}
        </p>
      ) : (
        <ul className="divide-y divide-border">
          {planned.map(({ session, workout }) => (
            <li key={session.id} className="flex items-center gap-3 py-2.5">
              <span
                aria-hidden="true"
                className={`grid size-6 shrink-0 place-items-center rounded-full ${session.done ? "bg-primary text-primary-foreground" : "border border-input text-muted-foreground"}`}
              >
                {session.done && <Check className="size-4" strokeWidth={3} />}
                {!session.done && day < today && <X className="size-3.5" />}
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold">
                  {workout.title}
                </p>
                <p className="text-xs text-muted-foreground">
                  <TypeLabel type={workout.type} /> ·{" "}
                  {status(session.done, day, today)}
                </p>
              </div>
              <span className="shrink-0 text-sm tabular-nums">
                {formatMinutes(toMinutes(workout.durationSeconds))}
              </span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

"use client";

import { CalendarDaysIcon } from "lucide-react";
import { useRef, useState } from "react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import {
  menuButtonId,
  ScheduledRow,
} from "@/components/workouts/scheduled-row";
import { formatDay, groupByDay, type ScheduledWorkout } from "@/lib/schedule";

export function WeekTab({
  entries,
  onDoneChange,
  onReschedule,
  onRemove,
  onBrowse,
}: {
  entries: ScheduledWorkout[];
  onDoneChange: (id: string, done: boolean) => void;
  onReschedule: (entry: ScheduledWorkout) => void;
  onRemove: (entry: ScheduledWorkout) => void;
  onBrowse: () => void;
}) {
  const [removing, setRemoving] = useState<ScheduledWorkout | null>(null);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const doneCount = entries.filter((entry) => entry.done).length;

  function askToRemove(entry: ScheduledWorkout) {
    setRemoving(entry);
    setConfirmOpen(true);
  }

  function confirmRemove() {
    if (removing) onRemove(removing);
    setConfirmOpen(false);
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-1">
        <h2
          ref={headingRef}
          tabIndex={-1}
          className="font-heading text-xl font-semibold outline-none"
        >
          My week
        </h2>
        {entries.length > 0 && (
          <p className="text-muted-foreground">
            {doneCount} of {entries.length} done
          </p>
        )}
      </div>

      {entries.length === 0 && (
        <Empty className="border">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <CalendarDaysIcon />
            </EmptyMedia>
            <EmptyTitle>Nothing scheduled yet</EmptyTitle>
            <EmptyDescription>
              Pick a workout from the library and give it a day.
            </EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Button onClick={onBrowse}>Browse the library</Button>
          </EmptyContent>
        </Empty>
      )}

      {groupByDay(entries).map(({ day, items }) => (
        <section
          key={day}
          aria-labelledby={`day-${day}`}
          className="flex flex-col gap-3"
        >
          <h3 id={`day-${day}`} className="font-heading text-base font-medium">
            {items[0] && formatDay(items[0].date)}
          </h3>
          <ul className="flex flex-col gap-2">
            {items.map((entry) => (
              <ScheduledRow
                key={entry.id}
                entry={entry}
                onDoneChange={(done) => onDoneChange(entry.id, done)}
                onReschedule={() => onReschedule(entry)}
                onRemove={() => askToRemove(entry)}
              />
            ))}
          </ul>
        </section>
      ))}

      <AlertDialog open={confirmOpen} onOpenChange={setConfirmOpen}>
        <AlertDialogContent
          finalFocus={() =>
            // The row is gone after a removal, so fall back to the heading
            (removing && document.getElementById(menuButtonId(removing.id))) ??
            headingRef.current
          }
        >
          <AlertDialogHeader>
            <AlertDialogTitle>Remove this workout?</AlertDialogTitle>
            <AlertDialogDescription>
              {removing &&
                `${removing.workout.title} will be taken off ${formatDay(removing.date)}.`}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Keep it</AlertDialogCancel>
            <AlertDialogAction variant="destructive" onClick={confirmRemove}>
              Remove
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

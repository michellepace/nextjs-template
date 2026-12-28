"use client";

import { DrawerTrigger } from "@ui-sdk/react/drawer";
import { CalendarPlus } from "lucide-react";
import { WorkoutMenu } from "@/components/library/workout-menu";
import { scheduleDrawer } from "@/components/schedule/schedule-controller";
import { Thumbnail } from "@/components/workout/thumbnail";
import { TypeLabel } from "@/components/workout/type-label";
import { formatRelativeDay } from "@/lib/dates";
import type { WorkoutHistory } from "@/lib/library";
import type { Workout } from "@/lib/workouts";
import { watchUrl } from "@/lib/youtube-url";

function describeHistory(history: WorkoutHistory, today: string): string {
  if (history.lastDone === null) return "Not done yet";
  const times =
    history.timesDone === 1 ? "once" : `${String(history.timesDone)} times`;
  return `Done ${times}, last ${formatRelativeDay(history.lastDone, today)}`;
}

export function WorkoutCard({
  workout,
  history,
  today,
}: {
  workout: Workout;
  history: WorkoutHistory;
  today: string;
}) {
  return (
    <li className="flex gap-3 rounded-2xl border border-border bg-card p-3 md:flex-col">
      <a
        href={watchUrl(workout.id)}
        target="_blank"
        rel="noreferrer"
        tabIndex={-1}
        aria-hidden="true"
        className="w-28 shrink-0 md:w-full"
      >
        <Thumbnail video={workout} type={workout.type} />
      </a>
      <div className="flex min-w-0 flex-1 flex-col">
        <h2 className="text-sm leading-snug font-semibold wrap-anywhere md:text-base md:leading-snug">
          <a
            href={watchUrl(workout.id)}
            target="_blank"
            rel="noreferrer"
            className="no-underline hover:underline"
          >
            {workout.title}
            <span className="sr-only"> on YouTube</span>
          </a>
        </h2>
        <p className="mt-1 text-xs wrap-anywhere text-muted-foreground">
          <TypeLabel type={workout.type} /> · {workout.channel}
        </p>
        <p className="mt-1 text-xs text-muted-foreground">
          {describeHistory(history, today)}
        </p>
        {history.nextPlanned && (
          <p className="mt-1 text-xs font-medium">
            Next: {formatRelativeDay(history.nextPlanned, today)}
          </p>
        )}
        <div className="mt-auto flex items-center justify-between gap-2 pt-3">
          <DrawerTrigger
            controller={scheduleDrawer}
            payload={{ kind: "schedule", workoutId: workout.id }}
          >
            <CalendarPlus aria-hidden="true" className="max-[22rem]:hidden" />
            Schedule<span className="sr-only"> {workout.title}</span>
          </DrawerTrigger>
          <WorkoutMenu workout={workout} />
        </div>
      </div>
    </li>
  );
}

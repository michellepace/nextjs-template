"use client";

import { DrawerTrigger } from "@ui-sdk/react/drawer";
import { Plus } from "lucide-react";
import { addWorkoutDrawer } from "@/components/add-workout/add-workout-controller";
import { SessionCard } from "@/components/plan/session-card";
import { dayAnchor } from "@/components/plan/week-strip";
import { WeekBoardDay } from "@/components/week-board/week-board-parts";
import { formatDate } from "@/lib/dates";
import { formatMinutes } from "@/lib/duration";
import { summarise } from "@/lib/progress";
import type { PlannedWorkout } from "@/lib/workouts";

export function DayColumn({
  day,
  today,
  days,
  planned,
}: {
  day: string;
  today: string;
  days: string[];
  planned: PlannedWorkout[];
}) {
  const { plannedMinutes } = summarise(planned);
  const isToday = day === today;
  return (
    <section
      id={dayAnchor(day)}
      aria-labelledby={`${dayAnchor(day)}-heading`}
      className="flex scroll-mt-28 flex-col gap-2 lg:min-w-0"
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex min-w-0 items-baseline gap-2 lg:flex-col lg:gap-0">
          <h2
            id={`${dayAnchor(day)}-heading`}
            className="truncate text-base font-bold"
          >
            <span className="lg:hidden">
              {isToday ? "Today, " : ""}
              {formatDate(day, "long")}
            </span>
            <span className="max-lg:hidden">
              {isToday ? "Today" : formatDate(day, "weekday")}{" "}
              {formatDate(day, "dayOfMonth")}
            </span>
          </h2>
          <span className="shrink-0 text-xs text-muted-foreground">
            {planned.length === 0 ? "Rest day" : formatMinutes(plannedMinutes)}
          </span>
        </div>
        <DrawerTrigger
          controller={addWorkoutDrawer}
          payload={{ date: day }}
          aria-label={`Add a workout to ${formatDate(day, "long")}`}
          className="shrink-0 border-0 bg-transparent"
        >
          <Plus aria-hidden="true" />
        </DrawerTrigger>
      </div>
      <WeekBoardDay
        value={day}
        aria-label={formatDate(day, "long")}
        className={`flex min-h-14 flex-1 flex-col gap-2 rounded-2xl p-1.5 data-target:outline-2 data-target:outline-ring data-target:outline-dashed lg:min-h-96 ${isToday ? "bg-primary/12" : "bg-border/50"}`}
      >
        {planned.map((entry) => (
          <SessionCard
            key={entry.session.id}
            planned={entry}
            days={days}
            today={today}
          />
        ))}
      </WeekBoardDay>
    </section>
  );
}

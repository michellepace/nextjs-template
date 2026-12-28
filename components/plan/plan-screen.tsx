"use client";

import { Button } from "@ui-sdk/react/button";
import { DrawerTrigger } from "@ui-sdk/react/drawer";
import { ChevronLeft, ChevronRight, Plus } from "lucide-react";
import { useState } from "react";
import { addWorkoutDrawer } from "@/components/add-workout/add-workout-controller";
import { DayColumn } from "@/components/plan/day-column";
import { WeekStrip } from "@/components/plan/week-strip";
import { WeekSummary } from "@/components/plan/week-summary";
import { ScreenSkeleton } from "@/components/shell/screen-skeleton";
import { WeekBoard } from "@/components/week-board/week-board-parts";
import { announceMove } from "@/components/workout/session-actions";
import {
  addDays,
  daysFrom,
  formatDate,
  formatRange,
  startOfWeek,
} from "@/lib/dates";
import {
  updateWorkoutData,
  useWorkoutStore,
  type WorkoutStore,
} from "@/lib/workout-store";
import {
  arrangeSessions,
  plannedWorkouts,
  sessionIdsByDay,
} from "@/lib/workouts";

const weekNames = new Map([
  [-7, "Last week"],
  [0, "This week"],
  [7, "Next week"],
]);

export function PlanScreen() {
  const store = useWorkoutStore();
  return store ? <WeekPlan {...store} /> : <ScreenSkeleton label="your week" />;
}

function WeekPlan({ today, data }: WorkoutStore) {
  const [daysAhead, setDaysAhead] = useState(0);
  const firstDay = addDays(startOfWeek(today), daysAhead);
  const days = daysFrom(firstDay, 7);
  const lastDay = addDays(firstDay, 6);
  const range = formatRange(firstDay, lastDay);
  const weekName = weekNames.get(daysAhead);
  const allPlanned = plannedWorkouts(data);
  const bySessionId = new Map(
    allPlanned.map((entry) => [entry.session.id, entry]),
  );
  const planned = allPlanned.filter(({ session }) =>
    days.includes(session.date),
  );

  function arrange(idsByDay: Record<string, string[]>) {
    const moved = planned.find(
      ({ session }) => !idsByDay[session.date]?.includes(session.id),
    );
    const newDay = days.find((day) =>
      idsByDay[day]?.includes(moved?.session.id ?? ""),
    );
    if (moved && newDay) announceMove(moved, newDay);
    updateWorkoutData((current) => arrangeSessions(current, idsByDay));
  }

  return (
    <div className="grid gap-5">
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
        <div className="flex w-full items-center justify-between gap-4 md:w-auto">
          <div>
            <h1 className="text-2xl leading-tight font-extrabold tracking-tight font-stretch-125% md:text-3xl">
              {weekName ?? range}
            </h1>
            <p className="text-sm text-muted-foreground">
              {weekName ? range : lastDay.slice(0, 4)}
            </p>
          </div>
          <div className="flex items-center gap-1.5">
            {daysAhead !== 0 && (
              <Button onClick={() => setDaysAhead(0)}>Today</Button>
            )}
            <Button
              aria-label="Previous week"
              onClick={() => setDaysAhead(daysAhead - 7)}
            >
              <ChevronLeft aria-hidden="true" />
            </Button>
            <Button
              aria-label="Next week"
              onClick={() => setDaysAhead(daysAhead + 7)}
            >
              <ChevronRight aria-hidden="true" />
            </Button>
          </div>
        </div>
        <div className="flex w-full items-end gap-4 md:w-auto md:flex-1 md:justify-end">
          <WeekSummary planned={planned} goalMinutes={data.weeklyGoalMinutes} />
          <DrawerTrigger
            controller={addWorkoutDrawer}
            payload={{ date: days.includes(today) ? today : null }}
            data-variant="solid"
            className="max-md:fixed max-md:right-4 max-md:bottom-[calc(5rem+env(safe-area-inset-bottom))] max-md:z-20 max-md:rounded-full max-md:px-5 max-md:shadow-lg"
          >
            <Plus aria-hidden="true" />
            Add workout
          </DrawerTrigger>
        </div>
      </div>
      <WeekStrip days={days} today={today} planned={planned} />
      <WeekBoard
        days={sessionIdsByDay(data, days)}
        onDaysChange={arrange}
        dayNames={Object.fromEntries(
          days.map((day) => [day, formatDate(day, "long")]),
        )}
        itemNames={Object.fromEntries(
          planned.map(({ session, workout }) => [session.id, workout.title]),
        )}
        aria-label={`Workouts, ${range}`}
        className="grid gap-5 lg:grid-cols-7 lg:gap-2"
      >
        {(board) =>
          days.map((day) => (
            <DayColumn
              key={day}
              day={day}
              today={today}
              days={days}
              planned={(board.days[day] ?? []).flatMap(
                (id) => bySessionId.get(id) ?? [],
              )}
            />
          ))
        }
      </WeekBoard>
    </div>
  );
}

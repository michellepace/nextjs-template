"use client";

import { Button } from "@ui-sdk/react/button";
import {
  Calendar,
  CalendarDay,
  CalendarGrid,
  CalendarHeading,
  CalendarNext,
  CalendarPrevious,
  CalendarWeekday,
  CalendarWeekdays,
  CalendarWeeks,
} from "@ui-sdk/react/calendar";
import { DrawerDescription, DrawerTitle } from "@ui-sdk/react/drawer";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import {
  scheduleDrawer,
  type ScheduleRequest,
} from "@/components/schedule/schedule-controller";
import { Sheet } from "@/components/shell/sheet";
import { scheduleWorkouts } from "@/components/workout/library-actions";
import { moveToDay } from "@/components/workout/session-actions";
import { Thumbnail } from "@/components/workout/thumbnail";
import { formatDate } from "@/lib/dates";
import { useWorkoutStore } from "@/lib/workout-store";
import { plannedWorkouts } from "@/lib/workouts";

export function ScheduleSheet() {
  return (
    <Sheet controller={scheduleDrawer}>
      {(request) => <SchedulePanel request={request} />}
    </Sheet>
  );
}

function SchedulePanel({ request }: { request: ScheduleRequest }) {
  const store = useWorkoutStore();
  const [dates, setDates] = useState<string[]>([]);
  const workout = store?.data.workouts.find(
    ({ id }) => id === request.workoutId,
  );
  if (!store || !workout) return null;

  const planned = plannedWorkouts(store.data);
  const moving =
    request.kind === "move"
      ? planned.find(({ session }) => session.id === request.sessionId)
      : undefined;
  const busyDays = new Set(planned.map(({ session }) => session.date));
  const [firstDate] = dates;

  function confirm() {
    if (!workout || !firstDate) return;
    if (moving) moveToDay(moving, firstDate);
    else scheduleWorkouts([workout], dates);
    scheduleDrawer.close();
  }

  const verb = moving ? "Move" : "Add";
  const target =
    dates.length === 1 && firstDate
      ? formatDate(firstDate, "short")
      : `${String(dates.length)} days`;

  return (
    <>
      <DrawerTitle className="px-5 pt-6 pr-16 text-xl font-extrabold font-stretch-125%">
        {moving ? "Move workout" : "Schedule workout"}
      </DrawerTitle>
      <div className="min-h-0 flex-1 overflow-y-auto px-5">
        <div className="flex gap-3">
          <Thumbnail
            video={workout}
            type={workout.type}
            className="w-28 shrink-0 self-start"
          />
          <div className="min-w-0 text-sm">
            <p className="leading-snug font-semibold">{workout.title}</p>
            <p className="mt-0.5 text-muted-foreground">{workout.channel}</p>
          </div>
        </div>
        <DrawerDescription className="mt-3 text-sm text-muted-foreground">
          {moving
            ? `Planned for ${formatDate(moving.session.date, "long")}.`
            : workout.description}
        </DrawerDescription>
        <Calendar
          mode={moving ? "single" : "multiple"}
          value={moving ? (firstDate ?? null) : dates}
          onValueChange={(value) => setDates([value ?? []].flat())}
          unavailable={moving ? [moving.session.date] : []}
          today={store.today}
          fixedWeeks
          className="mt-4 grid w-full rounded-none border-0 p-0"
        >
          <CalendarPrevious>
            <ChevronLeft aria-hidden="true" />
          </CalendarPrevious>
          <CalendarHeading className="text-center text-base font-bold" />
          <CalendarNext>
            <ChevronRight aria-hidden="true" />
          </CalendarNext>
          <CalendarGrid className="w-full table-fixed">
            <CalendarWeekdays>
              {(index) => (
                <CalendarWeekday index={index} className="w-auto min-w-0" />
              )}
            </CalendarWeekdays>
            <CalendarWeeks>
              {(cell) => (
                <CalendarDay
                  value={cell.date}
                  className="group/day relative w-auto min-w-0 data-today:font-extrabold"
                >
                  {({ label }) => (
                    <>
                      {label}
                      {busyDays.has(cell.date) && (
                        <span
                          aria-hidden="true"
                          className="absolute bottom-1 left-1/2 size-1 -translate-x-1/2 rounded-full bg-current"
                        />
                      )}
                    </>
                  )}
                </CalendarDay>
              )}
            </CalendarWeeks>
          </CalendarGrid>
        </Calendar>
        <p className="py-3 text-xs text-muted-foreground">
          A dot marks days with a workout.
        </p>
      </div>
      <div className="border-t border-border p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
        <Button
          data-variant="solid"
          className="w-full"
          disabled={dates.length === 0}
          onClick={confirm}
        >
          {dates.length === 0 ? `Choose a day` : `${verb} to ${target}`}
        </Button>
      </div>
    </>
  );
}

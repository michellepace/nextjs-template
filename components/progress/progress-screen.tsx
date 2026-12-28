"use client";

import { Button } from "@ui-sdk/react/button";
import { Field, FieldLabel } from "@ui-sdk/react/field";
import {
  SegmentedControl,
  SegmentedControlIndicator,
  SegmentedControlItem,
} from "@ui-sdk/react/segmented-control";
import { Switch, SwitchThumb } from "@ui-sdk/react/switch";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import { DayChart } from "@/components/progress/day-chart";
import { DayDetails } from "@/components/progress/day-details";
import { GoalSlider } from "@/components/progress/goal-slider";
import { TypeBreakdown } from "@/components/progress/type-breakdown";
import { ScreenSkeleton } from "@/components/shell/screen-skeleton";
import { TypeFilter } from "@/components/workout/type-filter";
import { addDays, daysFrom, formatRange, startOfWeek } from "@/lib/dates";
import { formatMinutes } from "@/lib/duration";
import { summarise, totalsByDay, totalsByType } from "@/lib/progress";
import {
  updateWorkoutData,
  useWorkoutStore,
  type WorkoutStore,
} from "@/lib/workout-store";
import type { WorkoutType } from "@/lib/workout-types";
import { plannedWorkouts } from "@/lib/workouts";

const periods = [
  { weeks: 1, label: "Week" },
  { weeks: 2, label: "2 weeks" },
  { weeks: 4, label: "4 weeks" },
];

export function ProgressScreen() {
  const store = useWorkoutStore();
  return store ? (
    <Progress {...store} />
  ) : (
    <ScreenSkeleton label="your progress" />
  );
}

function compare(minutes: number, before: number, isCurrent: boolean): string {
  const difference = minutes - before;
  if (difference === 0) return "the same as before";
  return `${formatMinutes(Math.abs(difference))} ${difference > 0 ? "more" : "less"} ${isCurrent ? "than by this point in" : "than in"} the period before`;
}

function Progress({ today, data }: WorkoutStore) {
  const [weeks, setWeeks] = useState(2);
  const [periodsBack, setPeriodsBack] = useState(0);
  const [types, setTypes] = useState<WorkoutType[]>([]);
  const [showsNotDone, setShowsNotDone] = useState(false);
  const [chosenDay, setChosenDay] = useState(today);

  const length = weeks * 7;
  const firstDay = addDays(startOfWeek(today), 7 - length * (periodsBack + 1));
  const days = daysFrom(firstDay, length);
  const lastDay = addDays(firstDay, length - 1);
  const ofChosenTypes = plannedWorkouts(data).filter(
    ({ workout }) => types.length === 0 || types.includes(workout.type),
  );
  const inPeriod = ofChosenTypes.filter(({ session }) =>
    days.includes(session.date),
  );
  const soFar = inPeriod.filter(({ session }) => session.date <= today);
  const previousDays = daysFrom(addDays(firstDay, -length), length);
  const before = summarise(
    ofChosenTypes.filter(
      ({ session }) =>
        previousDays.includes(session.date) &&
        session.date <= addDays(today, -length),
    ),
  );
  const summary = summarise(soFar);
  const hasEarlier = data.sessions.some(({ date }) => date < firstDay);
  const selectedDay = days.includes(chosenDay) ? chosenDay : lastDay;

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-5">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl leading-tight font-extrabold tracking-tight font-stretch-125% md:text-3xl">
            Progress
          </h1>
          <p className="text-sm text-muted-foreground">
            {formatRange(firstDay, lastDay)}
          </p>
        </div>
        <div className="flex w-full items-center justify-between gap-2 md:w-auto">
          <SegmentedControl
            aria-label="Period"
            value={String(weeks)}
            onValueChange={(value) => {
              setWeeks(Number(value));
              setPeriodsBack(0);
            }}
          >
            <SegmentedControlIndicator />
            {periods.map((period) => (
              <SegmentedControlItem
                key={period.weeks}
                value={String(period.weeks)}
                className="max-md:px-2.5 max-[22rem]:px-1.5 max-[22rem]:text-sm"
              >
                {period.label}
              </SegmentedControlItem>
            ))}
          </SegmentedControl>
          <div className="flex gap-1.5">
            <Button
              aria-label="Earlier"
              disabled={!hasEarlier}
              focusableWhenDisabled
              onClick={() => setPeriodsBack(periodsBack + 1)}
            >
              <ChevronLeft aria-hidden="true" />
            </Button>
            <Button
              aria-label="Later"
              disabled={periodsBack === 0}
              focusableWhenDisabled
              onClick={() => setPeriodsBack(periodsBack - 1)}
            >
              <ChevronRight aria-hidden="true" />
            </Button>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-5 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <div className="grid grid-cols-[minmax(0,1fr)] gap-5 rounded-2xl border border-border bg-card p-4 md:p-6">
          <div>
            <p className="text-3xl font-extrabold tracking-tight font-stretch-125% md:text-4xl">
              {formatMinutes(summary.doneMinutes)}
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              {summary.plannedCount === 0
                ? "No workouts planned."
                : `${String(summary.doneCount)} of ${String(summary.plannedCount)} workouts done, ${compare(summary.doneMinutes, before.doneMinutes, periodsBack === 0)}.`}
            </p>
          </div>
          <TypeFilter types={types} onTypesChange={setTypes} />
          <DayChart
            totals={totalsByDay(inPeriod, days)}
            selectedDay={selectedDay}
            onSelectedDayChange={setChosenDay}
            today={today}
            showsNotDone={showsNotDone}
          />
          <Field className="flex-row items-center">
            <Switch checked={showsNotDone} onCheckedChange={setShowsNotDone}>
              <SwitchThumb />
            </Switch>
            <FieldLabel>Show workouts I haven’t done</FieldLabel>
          </Field>
          <hr className="m-0" />
          <DayDetails
            day={selectedDay}
            today={today}
            isFiltered={types.length > 0}
            planned={inPeriod.filter(
              ({ session }) => session.date === selectedDay,
            )}
          />
        </div>
        <div className="grid gap-5">
          <div className="rounded-2xl border border-border bg-card p-4 md:p-5">
            <TypeBreakdown totals={totalsByType(soFar)} />
          </div>
          <div className="rounded-2xl border border-border bg-card p-4 md:p-5">
            <GoalSlider
              minutes={data.weeklyGoalMinutes}
              onMinutesChange={(weeklyGoalMinutes) =>
                updateWorkoutData((current) => ({
                  ...current,
                  weeklyGoalMinutes,
                }))
              }
            />
          </div>
        </div>
      </div>
    </div>
  );
}

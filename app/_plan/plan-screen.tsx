"use client";

import {
  useDeferredValue,
  useLayoutEffect,
  useState,
  ViewTransition,
} from "react";
import { AddWorkoutDialog } from "@/components/add-workout/add-workout-dialog";
import { type Library, useLibrary } from "@/lib/library-store";
import { type Plan, rearrangePlan } from "@/lib/plan";
import { usePlan } from "@/lib/plan-store";
import { scheduledOn } from "@/lib/scheduled-workout";
import { useToday } from "@/lib/use-today";
import { type Day, dayTitle, shiftWeeks, weekContaining } from "@/lib/week";
import { DaySection } from "./day-section";
import { openAtDay } from "./day-in-view";
import { useAskIfDoneOnReturn } from "./opened-workout";
import { PlanBoard } from "./plan-board";
import { WeekPager } from "./week-pager";
import {
  markDone,
  rearrangeByDragging,
  removeWithUndo,
} from "./workout-actions";
import { WorkoutOptions } from "./workout-options";

export function PlanScreen() {
  const plan = usePlan();
  const library = useLibrary();
  const today = useToday();

  if (plan === null || library === null || today === null) {
    return <main aria-busy className="flex-1" />;
  }
  return (
    <LoadedPlanScreen
      key={weekContaining(today)[0]}
      plan={plan}
      library={library}
      today={today}
    />
  );
}

interface LoadedPlanScreenProps {
  plan: Plan;
  library: Library;
  today: Day;
}

function LoadedPlanScreen({ plan, library, today }: LoadedPlanScreenProps) {
  useAskIfDoneOnReturn(plan, library);
  const [weeksFromNow, setWeeksFromNow] = useState(0);
  const listedWeeksFromNow = useDeferredValue(weeksFromNow);
  const week = weekContaining(shiftWeeks(today, listedWeeksFromNow));
  const savedOn = (day: Day) => scheduledOn(day, plan, library);
  const scheduledById = new Map(
    week.flatMap(savedOn).map((scheduled) => [scheduled.id, scheduled]),
  );
  const savedIdsByDay = Object.fromEntries(
    week.map((day) => [day, savedOn(day).map(({ id }) => id)]),
  );

  return (
    <main className="mx-auto flex min-h-0 w-full max-w-2xl flex-1 flex-col pt-[max(0.75rem,env(safe-area-inset-top))] sm:px-3 xl:max-w-7xl xl:px-6">
      <PlanBoard
        idsByDay={savedIdsByDay}
        onIdsByDayChange={rearrangeByDragging}
        onSwipeDone={(id) => markDone(id, true)}
        onSwipeRemove={(id) => {
          const scheduled = scheduledById.get(id);
          if (scheduled) removeWithUndo(plan, scheduled);
        }}
        isDone={(id) => scheduledById.get(id)?.done ?? false}
        workoutLabel={(id) => scheduledById.get(id)?.workout.title ?? ""}
        dayLabel={(day) => dayTitle(day, today)}
        className="flex min-h-0 flex-1 flex-col"
      >
        {({ idsByDay }) => {
          const visiblePlan = rearrangePlan(plan, idsByDay, today);
          const visibleOn = (day: Day) =>
            scheduledOn(day, visiblePlan, library);
          return (
            <>
              <WeekPager
                today={today}
                weeksFromNow={weeksFromNow}
                onWeeksFromNowChange={setWeeksFromNow}
                scheduledOn={visibleOn}
              />
              <ViewTransition
                key={week[0]}
                name="day-list"
                share="auto"
                default="none"
              >
                <DayList today={today}>
                  {week.map((day) => (
                    <DaySection
                      key={day}
                      day={day}
                      today={today}
                      scheduled={visibleOn(day)}
                    />
                  ))}
                </DayList>
              </ViewTransition>
            </>
          );
        }}
      </PlanBoard>
      <WorkoutOptions
        plan={plan}
        week={week}
        today={today}
        scheduledOn={savedOn}
      />
      <AddWorkoutDialog plan={plan} library={library} today={today} />
    </main>
  );
}

interface DayListProps {
  today: Day;
  children: React.ReactNode;
}

function DayList({ today, children }: DayListProps) {
  useLayoutEffect(() => {
    openAtDay(today);
  }, [today]);

  return (
    <div className="grid flex-1 content-start gap-1 pb-24 xl:grid-cols-7 xl:content-stretch xl:gap-3 xl:pb-6 tall:min-h-0 tall:overflow-y-auto">
      {children}
    </div>
  );
}

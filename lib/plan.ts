import type { Day } from "./week";

export interface PlannedWorkout {
  id: string;
  videoId: string;
  done: boolean;
}

export type Plan = Readonly<Record<Day, readonly PlannedWorkout[]>>;

export interface PlanPosition {
  day: Day;
  index: number;
}

export function workoutsOn(plan: Plan, day: Day): readonly PlannedWorkout[] {
  return plan[day] ?? [];
}

export function findPlanned(
  plan: Plan,
  id: string,
): PlannedWorkout | undefined {
  return Object.values(plan)
    .flat()
    .find((planned) => planned.id === id);
}

export function positionOf(plan: Plan, id: string): PlanPosition | undefined {
  for (const [day, workouts] of Object.entries(plan)) {
    const index = workouts.findIndex((planned) => planned.id === id);
    if (index !== -1) return { day, index };
  }
  return undefined;
}

export function insertPlanned(
  plan: Plan,
  planned: PlannedWorkout,
  { day, index }: PlanPosition,
): Plan {
  return {
    ...plan,
    [day]: workoutsOn(plan, day).toSpliced(index, 0, planned),
  };
}

export function appendPlanned(
  plan: Plan,
  planned: PlannedWorkout,
  day: Day,
): Plan {
  return insertPlanned(plan, planned, {
    day,
    index: workoutsOn(plan, day).length,
  });
}

export function removePlanned(plan: Plan, id: string): Plan {
  return mapDays(plan, (workouts) =>
    workouts.filter((planned) => planned.id !== id),
  );
}

export function setPlannedDone(plan: Plan, id: string, done: boolean): Plan {
  return mapDays(plan, (workouts) =>
    workouts.map((planned) =>
      planned.id === id ? { ...planned, done } : planned,
    ),
  );
}

export function rearrangePlan(
  plan: Plan,
  idsByDay: Readonly<Record<Day, readonly string[]>>,
  today: Day,
): Plan {
  const placedIds = new Set(Object.values(idsByDay).flat());
  const unplaced = mapDays(plan, (workouts) =>
    workouts.filter(({ id }) => !placedIds.has(id)),
  );
  const rearrangedDays: Plan = Object.fromEntries(
    Object.entries(idsByDay).map(([day, ids]) => [
      day,
      [
        ...ids.flatMap((id) => plannedForDay(plan, id, day, today) ?? []),
        ...workoutsOn(unplaced, day),
      ],
    ]),
  );
  return { ...unplaced, ...rearrangedDays };
}

export function movePlanned(
  plan: Plan,
  id: string,
  day: Day,
  today: Day,
): Plan {
  const otherIds = workoutsOn(plan, day)
    .map((planned) => planned.id)
    .filter((otherId) => otherId !== id);
  return rearrangePlan(plan, { [day]: [...otherIds, id] }, today);
}

export function nextDayPlanned(
  plan: Plan,
  videoId: string,
  today: Day,
): Day | undefined {
  return Object.keys(plan)
    .filter((day) => day >= today)
    .sort()
    .find((day) =>
      workoutsOn(plan, day).some(
        (planned) => planned.videoId === videoId && !planned.done,
      ),
    );
}

export function videoIdsDone(plan: Plan): Set<string> {
  return new Set(
    Object.values(plan)
      .flat()
      .filter((planned) => planned.done)
      .map((planned) => planned.videoId),
  );
}

function plannedForDay(
  plan: Plan,
  id: string,
  day: Day,
  today: Day,
): PlannedWorkout | undefined {
  const planned = findPlanned(plan, id);
  if (!planned) return undefined;
  const isMovedAhead = day > today && positionOf(plan, id)?.day !== day;
  return isMovedAhead ? { ...planned, done: false } : planned;
}

function mapDays(
  plan: Plan,
  change: (workouts: readonly PlannedWorkout[]) => readonly PlannedWorkout[],
): Plan {
  return Object.fromEntries(
    Object.entries(plan).map(([day, workouts]) => [day, change(workouts)]),
  );
}

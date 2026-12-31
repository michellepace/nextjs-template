import { todayDate } from "@ui-sdk/core/date";
import { createInMemoryStore } from "./in-memory-store";
import {
  appendPlanned,
  movePlanned,
  type Plan,
  rearrangePlan,
  removePlanned,
  setPlannedDone,
} from "./plan";
import { createSamplePlan } from "./sample-data/plan";
import type { Day } from "./week";

const planStore = createInMemoryStore<Plan>(() =>
  createSamplePlan(todayDate()),
);

export const usePlan = planStore.useValue;

export function planVideo(videoId: string, day: Day): void {
  const planned = { id: crypto.randomUUID(), videoId, done: false };
  planStore.update((plan) => appendPlanned(plan, planned, day));
}

export function unplan(id: string): void {
  planStore.update((plan) => removePlanned(plan, id));
}

export function moveToDay(id: string, day: Day): void {
  planStore.update((plan) => movePlanned(plan, id, day, todayDate()));
}

export function setDone(id: string, done: boolean): void {
  planStore.update((plan) => setPlannedDone(plan, id, done));
}

export function rearrange(
  idsByDay: Readonly<Record<Day, readonly string[]>>,
): void {
  planStore.update((plan) => rearrangePlan(plan, idsByDay, todayDate()));
}

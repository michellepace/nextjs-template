import { todayDate } from "@ui-sdk/core/date";
import { stopAskingIfDone } from "@/components/finished-prompt";
import { moveToDay, rearrange, setDone, unplan } from "@/lib/plan-store";
import type { Day } from "@/lib/week";

export function markDone(id: string, done: boolean): void {
  setDone(id, done);
  stopAskingIfDone(id);
}

export function rearrangeByDragging(
  idsByDay: Readonly<Record<Day, readonly string[]>>,
): void {
  rearrange(idsByDay);
  const today = todayDate();
  Object.entries(idsByDay)
    .filter(([day]) => day > today)
    .flatMap(([, ids]) => ids)
    .forEach(stopAskingIfDone);
}

export function removeWorkout(id: string): void {
  unplan(id);
  stopAskingIfDone(id);
}

export function moveWorkout(id: string, day: Day): void {
  moveToDay(id, day);
  stopAskingIfDone(id);
}

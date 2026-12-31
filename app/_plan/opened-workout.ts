import { createSessionStorage } from "@ui-sdk/core";
import { todayDate } from "@ui-sdk/core/date";
import { useEffect, useEffectEvent } from "react";
import { askIfDone } from "@/components/finished-prompt";
import type { Library } from "@/lib/library-store";
import { dayOf, type Plan } from "@/lib/plan";
import { scheduledOn } from "@/lib/scheduled-workout";
import { subscribeToPageReturn } from "@/lib/use-today";

const openedWorkoutStorage = createSessionStorage("opened-workout");

export function rememberOpenedWorkout(id: string): void {
  openedWorkoutStorage.set(id);
}

export function useAskIfDoneOnReturn(plan: Plan, library: Library): void {
  const askAboutOpenedWorkout = useEffectEvent(() => {
    if (document.visibilityState !== "visible") return;
    const id = openedWorkoutStorage.get();
    if (id === null) return;
    openedWorkoutStorage.remove();

    const day = dayOf(plan, id);
    if (day === undefined || day > todayDate()) return;
    const opened = scheduledOn(day, plan, library).find(
      (scheduled) => scheduled.id === id,
    );
    if (opened && !opened.done) askIfDone(opened);
  });

  useEffect(() => {
    const onReturn = () => {
      askAboutOpenedWorkout();
    };
    onReturn();
    return subscribeToPageReturn(onReturn);
  }, []);
}

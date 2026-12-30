import { createSessionStorage } from "@ui-sdk/core";
import { todayDate } from "@ui-sdk/core/date";
import { useEffect, useEffectEvent } from "react";
import type { Library } from "@/lib/library-store";
import { findPlanned, type Plan, positionOf } from "@/lib/plan";
import { withWorkoutDetails } from "@/lib/scheduled-workout";
import { askIfDone } from "./workout-actions";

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

    const planned = findPlanned(plan, id);
    const position = positionOf(plan, id);
    if (!planned || planned.done || !position) return;
    if (position.day > todayDate()) return;
    withWorkoutDetails([planned], library).forEach(askIfDone);
  });

  useEffect(() => {
    const onReturn = () => {
      askAboutOpenedWorkout();
    };
    onReturn();
    document.addEventListener("visibilitychange", onReturn);
    return () => {
      document.removeEventListener("visibilitychange", onReturn);
    };
  }, []);
}

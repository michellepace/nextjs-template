"use client";

import { toast } from "@ui-sdk/react/toast";
import { useShift } from "@/components/shift-provider";
import { clockTime } from "@/lib/hospital/clock";
import { shiftReducer } from "@/lib/hospital/shift";

export function usePassTime() {
  const { shift, dispatch } = useShift();
  return (minutes: number) => {
    const action = { type: "timePassed", minutes } as const;
    const next = shiftReducer(shift, action);
    dispatch(action);
    const raised = next.alarms.filter(
      ({ id }) => !shift.alarms.some((alarm) => alarm.id === id),
    );
    const [latest, ...others] = raised;
    if (!latest) {
      toast.info(`${clockTime(next.now)} and all is well`);
      return;
    }
    toast.warning(latest.title, {
      description:
        others.length === 0
          ? latest.detail
          : `${latest.detail} ${String(others.length)} more in Alarms.`,
      priority: "assertive",
    });
  };
}

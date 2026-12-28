"use client";

import { toast } from "@ui-sdk/react/toast";
import { useShift } from "@/components/shift-provider";
import { clockTime } from "@/lib/hospital/clock";

export function usePassTime() {
  const { shift, dispatch } = useShift();
  return (minutes: number) => {
    const next = dispatch({ type: "timePassed", minutes });
    const raised = next.alarms.filter(({ at }) => at > shift.now);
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

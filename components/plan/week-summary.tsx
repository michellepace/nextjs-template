import {
  Meter,
  MeterIndicator,
  MeterLabel,
  MeterTrack,
} from "@ui-sdk/react/meter";
import { formatMinutes } from "@/lib/duration";
import { summarise } from "@/lib/progress";
import type { PlannedWorkout } from "@/lib/workouts";

export function WeekSummary({
  planned,
  goalMinutes,
}: {
  planned: PlannedWorkout[];
  goalMinutes: number;
}) {
  const { doneCount, plannedCount, doneMinutes } = summarise(planned);
  const amount = `${formatMinutes(doneMinutes)} of ${formatMinutes(goalMinutes)}`;
  return (
    <Meter
      value={Math.min(doneMinutes, goalMinutes)}
      max={goalMinutes}
      getValueLabel={() => amount}
      className="gap-2 md:max-w-sm"
    >
      <MeterLabel className="text-sm">
        <strong className="font-semibold">
          {doneCount} of {plannedCount}
        </strong>{" "}
        workouts done
      </MeterLabel>
      <span aria-hidden="true" className="text-sm text-muted-foreground">
        {amount}
      </span>
      <MeterTrack className="col-span-2 h-2.5 rounded-full bg-border">
        <MeterIndicator className="rounded-full" />
      </MeterTrack>
    </Meter>
  );
}

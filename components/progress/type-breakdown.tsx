import {
  Meter,
  MeterIndicator,
  MeterLabel,
  MeterTrack,
} from "@ui-sdk/react/meter";
import { TypeLabel } from "@/components/workout/type-label";
import { typeFill } from "@/components/workout/type-styles";
import { formatMinutes } from "@/lib/duration";
import type { TypeTotal } from "@/lib/progress";

export function TypeBreakdown({ totals }: { totals: TypeTotal[] }) {
  return (
    <section aria-labelledby="by-type-heading">
      <h2 id="by-type-heading" className="text-base font-bold">
        Done against planned
      </h2>
      {totals.length === 0 && (
        <p className="mt-2 text-sm text-muted-foreground">
          Nothing planned in this period.
        </p>
      )}
      <div className="mt-3 grid gap-4 empty:hidden">
        {totals.map(({ type, doneMinutes, plannedMinutes }) => {
          const amount = `${formatMinutes(doneMinutes)} of ${formatMinutes(plannedMinutes)}`;
          return (
            <Meter
              key={type}
              value={doneMinutes}
              max={plannedMinutes}
              getValueLabel={() => amount}
            >
              <MeterLabel className="text-sm">
                <TypeLabel type={type} />
              </MeterLabel>
              <span
                aria-hidden="true"
                className="text-sm text-muted-foreground tabular-nums"
              >
                {amount}
              </span>
              <MeterTrack className="col-span-2 h-2 rounded-full bg-border">
                <MeterIndicator className={`rounded-full ${typeFill[type]}`} />
              </MeterTrack>
            </Meter>
          );
        })}
      </div>
    </section>
  );
}

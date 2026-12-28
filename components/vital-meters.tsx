import {
  Meter,
  MeterIndicator,
  MeterLabel,
  MeterTrack,
  MeterValue,
} from "@ui-sdk/react/meter";
import type { Vitals } from "@/lib/hospital/patients";

const readings = [
  { key: "pulse", label: "Pulse", max: 200, unit: "bpm", high: 150 },
  { key: "glow", label: "Glow", max: 100, unit: "%", high: 101 },
  { key: "menace", label: "Menace", max: 100, unit: "%", high: 75 },
] as const;

export function VitalMeters({ vitals }: { vitals: Vitals }) {
  return (
    <div className="grid gap-3">
      {readings.map(({ key, label, max, unit, high }) => {
        const value = vitals[key];
        return (
          <Meter
            key={key}
            value={value}
            max={max}
            format={(reading) => `${String(reading)} ${unit}`}
            className="grid w-full grid-cols-[5rem_1fr_5rem] items-center gap-3"
          >
            <MeterLabel className="font-semibold">{label}</MeterLabel>
            <MeterTrack className="col-auto h-3 rounded-full">
              <MeterIndicator
                className={`rounded-full ${value >= high ? "bg-critical" : "bg-primary"}`}
              />
            </MeterTrack>
            <MeterValue className="text-end font-mono" />
          </Meter>
        );
      })}
    </div>
  );
}

import { conditionNames, type Condition } from "@/lib/hospital/patients";

const tones: Record<Condition, string> = {
  stable: "bg-stable-soft text-stable",
  watch: "bg-watch-soft text-watch",
  critical: "bg-critical text-surface",
};

export function ConditionBadge({ condition }: { condition: Condition }) {
  return (
    <span
      className={`inline-block rounded-full px-2.5 py-0.5 text-sm font-semibold whitespace-nowrap ${tones[condition]}`}
    >
      {conditionNames[condition]}
    </span>
  );
}

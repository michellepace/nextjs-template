import { typeFill } from "@/components/workout/type-styles";
import { workoutTypeLabel, type WorkoutType } from "@/lib/workout-types";

export function TypeLabel({ type }: { type: WorkoutType }) {
  return (
    <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
      <span
        aria-hidden="true"
        className={`size-2.5 shrink-0 rounded-[3px] ${typeFill[type]}`}
      />
      {workoutTypeLabel(type)}
    </span>
  );
}

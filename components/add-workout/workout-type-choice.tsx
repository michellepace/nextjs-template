import { Choice, ChoiceRow } from "@/components/ui/toggle";
import {
  type WorkoutType,
  workoutTypeLabels,
  workoutTypes,
} from "@/lib/workouts";

interface WorkoutTypeChoiceProps {
  label: string;
  type: WorkoutType | undefined;
  onTypeChange: (type: WorkoutType | undefined) => void;
}

export function WorkoutTypeChoice({
  label,
  type,
  onTypeChange,
}: WorkoutTypeChoiceProps) {
  return (
    <ChoiceRow<WorkoutType>
      aria-label={label}
      value={type ? [type] : []}
      onValueChange={([picked]) => onTypeChange(picked)}
    >
      {workoutTypes.map((option) => (
        <Choice key={option} value={option}>
          {workoutTypeLabels[option]}
        </Choice>
      ))}
    </ChoiceRow>
  );
}

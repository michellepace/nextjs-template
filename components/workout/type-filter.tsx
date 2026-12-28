"use client";

import { Toggle, ToggleGroup } from "@ui-sdk/react/toggle";
import { TypeLabel } from "@/components/workout/type-label";
import {
  isWorkoutType,
  workoutTypes,
  type WorkoutType,
} from "@/lib/workout-types";

export function TypeFilter({
  types,
  onTypesChange,
}: {
  types: WorkoutType[];
  onTypesChange: (types: WorkoutType[]) => void;
}) {
  return (
    <ToggleGroup
      multiple
      aria-label="Show only these types"
      value={types}
      onValueChange={(values) => onTypesChange(values.filter(isWorkoutType))}
      className="flex w-full gap-2 max-md:-m-1 max-md:w-[calc(100%+0.5rem)] max-md:[scrollbar-width:none] max-md:overflow-x-auto max-md:p-1 md:flex-wrap"
    >
      {workoutTypes.map(({ id }) => (
        <Toggle
          key={id}
          value={id}
          className="shrink-0 rounded-full border border-input bg-card px-3 text-sm font-medium text-foreground data-pressed:border-primary data-pressed:bg-primary data-pressed:text-primary-foreground"
        >
          <TypeLabel type={id} />
        </Toggle>
      ))}
    </ToggleGroup>
  );
}

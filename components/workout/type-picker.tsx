"use client";

import { Field, FieldLabel } from "@ui-sdk/react/field";
import { Radio, RadioGroup } from "@ui-sdk/react/radio";
import { TypeLabel } from "@/components/workout/type-label";
import {
  isWorkoutType,
  workoutTypes,
  type WorkoutType,
} from "@/lib/workout-types";

export function TypePicker({
  type,
  onTypeChange,
}: {
  type: WorkoutType;
  onTypeChange: (type: WorkoutType) => void;
}) {
  return (
    <Field>
      <FieldLabel>Workout type</FieldLabel>
      <RadioGroup
        value={type}
        onValueChange={(value) => {
          if (isWorkoutType(value)) onTypeChange(value);
        }}
        className="grid grid-cols-2 gap-2"
      >
        {workoutTypes.map(({ id }) => (
          <Radio
            key={id}
            value={id}
            className="flex h-11 w-full items-center justify-start rounded-lg border border-input bg-card px-3 text-sm text-foreground data-checked:border-primary data-checked:font-semibold data-checked:ring-1 data-checked:ring-primary"
          >
            <TypeLabel type={id} />
          </Radio>
        ))}
      </RadioGroup>
    </Field>
  );
}

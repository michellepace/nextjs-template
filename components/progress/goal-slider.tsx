"use client";

import { Field, FieldDescription, FieldLabel } from "@ui-sdk/react/field";
import {
  Slider,
  SliderControl,
  SliderIndicator,
  SliderThumb,
  SliderTrack,
  SliderValue,
} from "@ui-sdk/react/slider";
import { formatMinutes } from "@/lib/duration";

export function GoalSlider({
  minutes,
  onMinutesChange,
}: {
  minutes: number;
  onMinutesChange: (minutes: number) => void;
}) {
  return (
    <Field className="w-full">
      <Slider
        value={minutes}
        onValueChange={(value) => {
          if (typeof value === "number") onMinutesChange(value);
        }}
        min={30}
        max={420}
        step={15}
        format={formatMinutes}
        className="w-full"
      >
        <div className="flex items-baseline justify-between">
          <FieldLabel className="text-base font-bold">Weekly goal</FieldLabel>
          <SliderValue className="text-base font-bold text-foreground" />
        </div>
        <SliderControl>
          <SliderTrack>
            <SliderIndicator />
            <SliderThumb />
          </SliderTrack>
        </SliderControl>
      </Slider>
      <FieldDescription>
        The bar at the top of your plan fills towards this.
      </FieldDescription>
    </Field>
  );
}

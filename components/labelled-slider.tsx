"use client";

import { FieldLabel } from "@ui-sdk/react/field";
import {
  Slider,
  SliderControl,
  SliderIndicator,
  SliderThumb,
  SliderTrack,
  SliderValue,
} from "@ui-sdk/react/slider";

export function LabelledSlider({
  label,
  value,
  onValueChange,
  format,
}: {
  label: string;
  value: number;
  onValueChange: (value: number) => void;
  format?: Intl.NumberFormatOptions;
}) {
  return (
    <Slider
      value={value}
      onValueChange={onValueChange}
      max={100}
      step={5}
      format={format}
      className="grid w-full grid-cols-[1fr_auto] gap-2"
    >
      <FieldLabel>{label}</FieldLabel>
      <SliderValue className="font-mono" />
      <SliderControl className="col-span-2">
        <SliderTrack>
          <SliderIndicator />
          <SliderThumb />
        </SliderTrack>
      </SliderControl>
    </Slider>
  );
}

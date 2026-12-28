"use client";

import {
  ColorPicker,
  ColorPickerSlider,
  ColorPickerSliderThumb,
  ColorPickerSwatch,
  ColorPickerSwatches,
  ColorPickerSwatchItem,
} from "@ui-sdk/react/color-picker";
import { DateInput } from "@ui-sdk/react/date-input";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@ui-sdk/react/field";
import { Input } from "@ui-sdk/react/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectItemIndicator,
  SelectTrigger,
  SelectValue,
} from "@ui-sdk/react/select";
import type { StepProps } from "@/components/admit/step-props";
import { MonsterFace } from "@/components/monster-face";
import { tonight } from "@/lib/hospital/clock";
import { isSpecies, speciesList, speciesNames } from "@/lib/hospital/ward";

const auras = [
  "#9f1d35",
  "#8a5a2b",
  "#c9a24b",
  "#4f7a3a",
  "#3f8f6b",
  "#7fb7c9",
  "#b04fa0",
];

const speciesOptions = speciesList.map((species) => ({
  value: species,
  label: speciesNames[species],
}));

export function WhoStep({ draft, onChange }: StepProps) {
  return (
    <>
      <Field name="name">
        <FieldLabel>Name</FieldLabel>
        <Input
          required
          autoComplete="off"
          value={draft.name}
          onValueChange={(name) => onChange({ name })}
        />
        <FieldDescription>
          True names are safest kept to yourself.
        </FieldDescription>
        <FieldError match="valueMissing">
          We need something to shout down the corridor.
        </FieldError>
      </Field>
      <Field>
        <FieldLabel>Species</FieldLabel>
        <Select
          name="species"
          required
          items={speciesOptions}
          value={draft.species}
          onValueChange={(species) => {
            if (species && isSpecies(species)) {
              onChange({ species, bedId: null });
            }
          }}
        >
          <SelectTrigger>
            <SelectValue placeholder="Look closely, then choose" />
          </SelectTrigger>
          <SelectContent>
            {speciesOptions.map(({ value, label }) => (
              <SelectItem key={value} value={value}>
                <MonsterFace species={value} className="size-7" />
                {label}
                <SelectItemIndicator />
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <FieldError match="valueMissing">
          Pick a species. If in doubt, count the heads.
        </FieldError>
      </Field>
      <Field>
        <FieldLabel>Died, risen or first spotted</FieldLabel>
        <DateInput
          locale="en-GB"
          name="origin"
          required
          max={tonight}
          value={draft.origin}
          onValueChange={(origin) => onChange({ origin })}
        />
        <FieldError match="valueMissing">Enter a full date.</FieldError>
        <FieldError match="rangeOverflow">
          That hasn&apos;t happened yet. Ask the oracle on level two.
        </FieldError>
      </Field>
      <Field>
        <FieldLabel>Aura</FieldLabel>
        <ColorPicker
          value={draft.aura}
          onValueChange={(aura) => onChange({ aura })}
          className="grid w-full max-w-none grid-cols-[minmax(0,1fr)] gap-3"
        >
          <div className="flex items-center gap-3">
            <ColorPickerSwatch className="size-11 rounded-full" />
            <ColorPickerSlider channel="hue" className="min-w-0 flex-1">
              <ColorPickerSliderThumb />
            </ColorPickerSlider>
          </div>
          <ColorPickerSwatches aria-label="Common auras">
            {auras.map((aura) => (
              <ColorPickerSwatchItem
                key={aura}
                value={aura}
                className="size-9 rounded-full"
              />
            ))}
          </ColorPickerSwatches>
        </ColorPicker>
      </Field>
    </>
  );
}

"use client";

import { Field, FieldError, FieldLabel } from "@ui-sdk/react/field";
import {
  Listbox,
  ListboxGroup,
  ListboxGroupLabel,
  ListboxItem,
  ListboxItemIndicator,
} from "@ui-sdk/react/listbox";
import type { StepProps } from "@/components/admit/step-props";
import { useShift } from "@/components/shift-provider";
import { placementOf } from "@/lib/hospital/shift";
import { bedRefusal, beds, wings } from "@/lib/hospital/ward";

export function BedStep({ draft, onChange }: StepProps) {
  const { shift } = useShift();
  const placement = placementOf(shift.patients);
  const { species } = draft;

  return (
    <Field>
      <FieldLabel>Free beds</FieldLabel>
      <Listbox
        name="bed"
        required
        value={draft.bedId}
        onValueChange={(bedId) => onChange({ bedId })}
        className="max-h-96 w-full overflow-y-auto"
      >
        {wings.map((wing) => {
          const refusal = species ? wing.refuses[species] : undefined;
          return (
            <ListboxGroup key={wing.id}>
              <ListboxGroupLabel className="px-2 pt-3 pb-1 font-semibold text-muted-foreground">
                {wing.name}
                {refusal && `: ${refusal}`}
              </ListboxGroupLabel>
              {beds
                .filter((bed) => bed.wing.id === wing.id && !placement[bed.id])
                .map((bed) => (
                  <ListboxItem
                    key={bed.id}
                    value={bed.id}
                    disabled={
                      species !== null &&
                      bedRefusal(species, bed.id) !== undefined
                    }
                  >
                    {bed.name}
                    <ListboxItemIndicator />
                  </ListboxItem>
                ))}
            </ListboxGroup>
          );
        })}
      </Listbox>
      <FieldError match="valueMissing">
        Choose a bed. The corridor is haunted.
      </FieldError>
    </Field>
  );
}

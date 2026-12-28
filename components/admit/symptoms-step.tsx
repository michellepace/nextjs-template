"use client";

import {
  Combobox,
  ComboboxChip,
  ComboboxChipRemove,
  ComboboxChips,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxItemIndicator,
  ComboboxList,
  ComboboxValue,
} from "@ui-sdk/react/combobox";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@ui-sdk/react/field";
import { Textarea } from "@ui-sdk/react/textarea";
import { X } from "lucide-react";
import type { StepProps } from "@/components/admit/step-props";
import { LabelledSlider } from "@/components/labelled-slider";
import {
  allergens,
  conditionForMenace,
  type Condition,
} from "@/lib/hospital/patients";

const menaceAdvice: Record<Condition, string> = {
  critical: "Critical. Restraints go on at the door.",
  watch: "Keep watch. Hide the good crockery.",
  stable: "Stable. May be offered a biscuit.",
};

export function SymptomsStep({ draft, onChange }: StepProps) {
  return (
    <>
      <Field name="complaint">
        <FieldLabel>What seems to be the matter?</FieldLabel>
        <Textarea
          required
          rows={3}
          value={draft.complaint}
          onValueChange={(complaint) => onChange({ complaint })}
        />
        <FieldError match="valueMissing">
          Describe the complaint. Groans may be paraphrased.
        </FieldError>
      </Field>
      <Field>
        <FieldLabel>Allergies</FieldLabel>
        <Combobox
          multiple
          value={draft.allergies}
          onValueChange={(chosen) =>
            onChange({
              allergies: allergens.filter((allergen) =>
                chosen.includes(allergen),
              ),
            })
          }
        >
          <ComboboxChips className="flex flex-wrap gap-2">
            <ComboboxValue>
              {draft.allergies.map((allergen) => (
                <ComboboxChip
                  key={allergen}
                  value={allergen}
                  className="flex items-center rounded-full bg-muted ps-4 text-sm font-semibold"
                >
                  {allergen}
                  <ComboboxChipRemove
                    className="grid size-11 place-items-center"
                    aria-label={`Remove ${allergen}`}
                  >
                    <X aria-hidden="true" className="size-4" />
                  </ComboboxChipRemove>
                </ComboboxChip>
              ))}
            </ComboboxValue>
            <ComboboxInput placeholder="Garlic, silver, sunlight…" />
          </ComboboxChips>
          <ComboboxContent>
            <ComboboxEmpty>Nobody is allergic to that. Yet.</ComboboxEmpty>
            <ComboboxList>
              {allergens.map((allergen) => (
                <ComboboxItem key={allergen} value={allergen}>
                  {allergen}
                  <ComboboxItemIndicator />
                </ComboboxItem>
              ))}
            </ComboboxList>
          </ComboboxContent>
        </Combobox>
      </Field>
      <Field>
        <LabelledSlider
          label="Menace"
          value={draft.menace}
          onValueChange={(menace) => onChange({ menace })}
        />
        <FieldDescription>
          {menaceAdvice[conditionForMenace(draft.menace)]}
        </FieldDescription>
      </Field>
    </>
  );
}

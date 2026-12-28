"use client";

import { Checkbox, CheckboxIndicator } from "@ui-sdk/react/checkbox";
import { Field, FieldError, FieldLabel } from "@ui-sdk/react/field";
import { yearsSince } from "@/components/admit/draft";
import type { StepProps } from "@/components/admit/step-props";
import { MonsterFace } from "@/components/monster-face";
import { findBed, speciesNames } from "@/lib/hospital/ward";

export function SignStep({ draft }: StepProps) {
  const { species, origin } = draft;
  const facts = [
    ["Species", species && speciesNames[species]],
    ["Age", origin && `${String(yearsSince(origin))} years`],
    ["Complaint", draft.complaint],
    ["Allergies", draft.allergies.join(", ") || "None known"],
    ["Menace", `${String(draft.menace)} out of 100`],
    ["Bed", findBed(draft.bedId)?.name],
  ] as const;

  return (
    <>
      <div className="flex items-center gap-4">
        {species && <MonsterFace species={species} className="size-16" />}
        <p className="font-display text-3xl leading-none font-semibold">
          {draft.name}
        </p>
      </div>
      <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2">
        {facts.map(([term, detail]) => (
          <div key={term} className="col-span-2 grid grid-cols-subgrid">
            <dt className="text-muted-foreground">{term}</dt>
            <dd className="font-semibold">{detail}</dd>
          </div>
        ))}
      </dl>
      <Field className="grid grid-cols-[auto_1fr] items-start gap-x-3">
        <Checkbox name="waiver" required className="mt-1">
          <CheckboxIndicator />
        </Checkbox>
        <FieldLabel>
          The hospital isn&apos;t liable for limbs left overnight
        </FieldLabel>
        <FieldError match="valueMissing" className="col-start-2">
          They have to agree. A paw print will do.
        </FieldError>
      </Field>
    </>
  );
}

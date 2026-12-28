"use client";

import { Field, FieldDescription, FieldLabel } from "@ui-sdk/react/field";
import { Rating, RatingItem } from "@ui-sdk/react/rating";
import { Switch, SwitchThumb } from "@ui-sdk/react/switch";
import { Card } from "@/components/card";
import { LabelledSlider } from "@/components/labelled-slider";
import { useShift } from "@/components/shift-provider";
import { VitalMeters } from "@/components/vital-meters";
import type { Patient } from "@/lib/hospital/patients";
import type { PatientSettings } from "@/lib/hospital/shift";

const screamNames = ["Whimper", "Moan", "Wail", "Shriek", "Banshee"];

const switches = [
  { setting: "curtains", label: "Blackout curtains" },
  { setting: "restraints", label: "Restraints" },
] as const;

export function CareTab({ patient }: { patient: Patient }) {
  const { dispatch } = useShift();

  function change(settings: Partial<PatientSettings>) {
    dispatch({ type: "settingsChanged", patientId: patient.id, settings });
  }

  return (
    <div className="grid items-start gap-4 lg:grid-cols-2">
      <Card title="Vitals">
        <p className="mb-4 text-lg">{patient.complaint}</p>
        <VitalMeters vitals={patient.vitals} />
        <h3 className="mt-5 mb-1 font-semibold">Allergies</h3>
        <p>{patient.allergies.join(", ") || "None known, none asked about."}</p>
      </Card>
      <Card title="Comfort">
        <div className="grid gap-6">
          <Field>
            <LabelledSlider
              label="Moonlight through the blinds"
              value={patient.moonlight}
              onValueChange={(moonlight) => change({ moonlight })}
              format={{ style: "unit", unit: "percent" }}
            />
          </Field>
          <Field>
            <FieldLabel>Scream scale</FieldLabel>
            <Rating
              value={patient.scream}
              onValueChange={(scream) => change({ scream: scream ?? 0 })}
              getValueLabel={(value) =>
                `${String(value)}, ${screamNames[value - 1] ?? "Silent"}`
              }
            >
              <RatingItem className="size-9" />
            </Rating>
            <FieldDescription>
              {screamNames[patient.scream - 1] ?? "Silent"}
            </FieldDescription>
          </Field>
          {switches.map(({ setting, label }) => (
            <Field
              key={setting}
              className="flex-row items-center justify-between"
            >
              <FieldLabel>{label}</FieldLabel>
              <Switch
                checked={patient[setting]}
                onCheckedChange={(checked) => change({ [setting]: checked })}
              >
                <SwitchThumb />
              </Switch>
            </Field>
          ))}
        </div>
      </Card>
    </div>
  );
}

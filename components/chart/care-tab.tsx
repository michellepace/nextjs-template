"use client";

import { Field, FieldDescription, FieldLabel } from "@ui-sdk/react/field";
import { Rating, RatingItem } from "@ui-sdk/react/rating";
import {
  Slider,
  SliderControl,
  SliderIndicator,
  SliderThumb,
  SliderTrack,
  SliderValue,
} from "@ui-sdk/react/slider";
import { Switch, SwitchThumb } from "@ui-sdk/react/switch";
import { Card } from "@/components/card";
import { useShift } from "@/components/shift-provider";
import { VitalMeters } from "@/components/vital-meters";
import type { Patient } from "@/lib/hospital/patients";
import type { PatientSettings } from "@/lib/hospital/shift";

const screamNames = ["Whimper", "Moan", "Wail", "Shriek", "Banshee"];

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
            <Slider
              value={patient.moonlight}
              onValueChange={(moonlight) => change({ moonlight })}
              max={100}
              step={5}
              format={{ style: "unit", unit: "percent" }}
              className="grid w-full grid-cols-[1fr_auto] gap-2"
            >
              <FieldLabel>Moonlight through the blinds</FieldLabel>
              <SliderValue className="font-mono" />
              <SliderControl className="col-span-2">
                <SliderTrack>
                  <SliderIndicator />
                  <SliderThumb />
                </SliderTrack>
              </SliderControl>
            </Slider>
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
          <Field className="flex-row items-center justify-between">
            <FieldLabel>Blackout curtains</FieldLabel>
            <Switch
              checked={patient.curtains}
              onCheckedChange={(curtains) => change({ curtains })}
            >
              <SwitchThumb />
            </Switch>
          </Field>
          <Field className="flex-row items-center justify-between">
            <FieldLabel>Restraints</FieldLabel>
            <Switch
              checked={patient.restraints}
              onCheckedChange={(restraints) => change({ restraints })}
            >
              <SwitchThumb />
            </Switch>
          </Field>
        </div>
      </Card>
    </div>
  );
}

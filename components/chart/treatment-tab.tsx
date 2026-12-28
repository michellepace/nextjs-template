"use client";

import { Checkbox, CheckboxIndicator } from "@ui-sdk/react/checkbox";
import {
  Progress,
  ProgressIndicator,
  ProgressLabel,
  ProgressTrack,
  ProgressValue,
} from "@ui-sdk/react/progress";
import { Card } from "@/components/card";
import { useShift } from "@/components/shift-provider";
import { formatDay } from "@/lib/hospital/clock";
import { findMedicine } from "@/lib/hospital/medicines";
import type { Patient } from "@/lib/hospital/patients";

export function TreatmentTab({ patient }: { patient: Patient }) {
  const { dispatch } = useShift();
  const done = patient.tasks.filter((task) => task.done).length;

  return (
    <div className="grid items-start gap-4 lg:grid-cols-2">
      <Card title="Tonight's tasks">
        <Progress
          value={done}
          max={patient.tasks.length}
          format={(value) =>
            `${String(value)} of ${String(patient.tasks.length)}`
          }
          className="mb-3"
        >
          <ProgressLabel>Done</ProgressLabel>
          <ProgressValue />
          <ProgressTrack>
            <ProgressIndicator />
          </ProgressTrack>
        </Progress>
        {patient.tasks.map((task) => (
          <label
            key={task.id}
            className="flex min-h-11 items-center gap-3 has-data-checked:text-muted-foreground has-data-checked:line-through"
          >
            <Checkbox
              checked={task.done}
              onCheckedChange={(checked) =>
                dispatch({
                  type: "taskToggled",
                  patientId: patient.id,
                  taskId: task.id,
                  done: checked === true,
                })
              }
            >
              <CheckboxIndicator />
            </Checkbox>
            {task.label}
          </label>
        ))}
      </Card>
      <Card title="Prescriptions">
        {patient.prescriptions.length === 0 ? (
          <p className="text-muted-foreground">
            Nothing prescribed. Laughter has been ruled out.
          </p>
        ) : (
          <ul className="divide-y divide-border">
            {patient.prescriptions.map((prescription) => {
              const medicine = findMedicine(prescription.medicineId);
              return (
                <li key={prescription.id} className="py-3 first:pt-0 last:pb-0">
                  <p className="flex justify-between gap-4 font-semibold">
                    {medicine?.name}
                    <span className="font-mono">
                      {prescription.dose} {medicine?.unit}
                    </span>
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {prescription.route}, first dose {prescription.firstDose},
                    until {formatDay(prescription.until)}
                  </p>
                </li>
              );
            })}
          </ul>
        )}
      </Card>
    </div>
  );
}

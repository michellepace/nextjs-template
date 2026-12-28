"use client";

import { Button } from "@ui-sdk/react/button";
import { Field, FieldError, FieldLabel } from "@ui-sdk/react/field";
import {
  Meter,
  MeterIndicator,
  MeterLabel,
  MeterTrack,
  MeterValue,
} from "@ui-sdk/react/meter";
import {
  NumberInput,
  NumberInputControl,
  NumberInputDecrement,
  NumberInputGroup,
  NumberInputIncrement,
} from "@ui-sdk/react/number-input";
import { toast } from "@ui-sdk/react/toast";
import { Card } from "@/components/card";
import { useShift } from "@/components/shift-provider";
import { formText } from "@/lib/form-text";
import type { Medicine } from "@/lib/hospital/medicines";

export function MedicineCard({ medicine }: { medicine: Medicine }) {
  const { shift, dispatch } = useShift();
  const stock = shift.stock[medicine.id] ?? 0;
  const low = stock < medicine.par / 2;

  return (
    <Card title={medicine.name}>
      <dl className="mb-5 grid grid-cols-[auto_1fr] gap-x-6 gap-y-1">
        <dt className="text-muted-foreground">Treats</dt>
        <dd>{medicine.treats}</dd>
        <dt className="text-muted-foreground">Limit</dt>
        <dd>
          {medicine.maxDose} {medicine.unit} a dose
        </dd>
        {medicine.contains && (
          <>
            <dt className="text-muted-foreground">Contains</dt>
            <dd>{medicine.contains}</dd>
          </>
        )}
      </dl>
      <Meter
        value={stock}
        max={medicine.par}
        format={(value) =>
          `${String(value)} of ${String(medicine.par)} ${medicine.unit}`
        }
      >
        <MeterLabel>{low ? "Running low" : "In stock"}</MeterLabel>
        <MeterValue />
        <MeterTrack className="h-3">
          <MeterIndicator className={low ? "bg-critical" : ""} />
        </MeterTrack>
      </Meter>
      <form
        className="mt-6 flex flex-wrap items-end gap-3"
        onSubmit={(event) => {
          event.preventDefault();
          const amount = Number(
            formText(new FormData(event.currentTarget), "amount"),
          );
          dispatch({ type: "restocked", medicineId: medicine.id, amount });
          toast.success(`${String(amount)} ${medicine.unit} restocked`);
        }}
      >
        <Field name="amount">
          <FieldLabel>Add stock</FieldLabel>
          <NumberInput required defaultValue={5} min={1} max={50}>
            <NumberInputGroup>
              <NumberInputDecrement aria-label="Fewer" />
              <NumberInputControl />
              <NumberInputIncrement aria-label="More" />
            </NumberInputGroup>
          </NumberInput>
          <FieldError />
        </Field>
        <Button type="submit">Restock</Button>
      </form>
    </Card>
  );
}

"use client";

import { Button } from "@ui-sdk/react/button";
import { CalendarGrid } from "@ui-sdk/react/calendar";
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxTrigger,
} from "@ui-sdk/react/combobox";
import {
  DatePicker,
  DatePickerContent,
  DatePickerInput,
  DatePickerTrigger,
} from "@ui-sdk/react/date-picker";
import {
  Dialog,
  DialogBackdrop,
  DialogClose,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@ui-sdk/react/dialog";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@ui-sdk/react/field";
import {
  NumberInput,
  NumberInputControl,
  NumberInputDecrement,
  NumberInputGroup,
  NumberInputIncrement,
} from "@ui-sdk/react/number-input";
import { Radio, RadioGroup, RadioIndicator } from "@ui-sdk/react/radio";
import { TimeInput } from "@ui-sdk/react/time-input";
import { toast } from "@ui-sdk/react/toast";
import { useState } from "react";
import { MonthNav } from "@/components/month-nav";
import { useShift } from "@/components/shift-provider";
import { formText } from "@/lib/form-text";
import { clockTime, tonight } from "@/lib/hospital/clock";
import { findMedicine, medicines } from "@/lib/hospital/medicines";
import type { Patient } from "@/lib/hospital/patients";

const routes = ["By goblet", "Rubbed in", "Read aloud"];

export function PrescribeDialog({ patient }: { patient: Patient }) {
  const { shift, dispatch } = useShift();
  const [open, setOpen] = useState(false);
  const [medicineId, setMedicineId] = useState<string | null>(null);

  const medicine = findMedicine(medicineId ?? "");
  const allergy = patient.allergies.find(
    (allergen) => allergen === medicine?.contains,
  );

  function changeOpen(next: boolean) {
    setOpen(next);
    if (next) setMedicineId(null);
  }

  return (
    <Dialog open={open} onOpenChange={changeOpen}>
      <DialogTrigger data-variant="solid" className="flex-1">
        Prescribe
      </DialogTrigger>
      <DialogBackdrop />
      <DialogContent>
        <DialogTitle className="font-display text-3xl leading-none">
          Prescribe for {patient.name}
        </DialogTitle>
        <form
          className="grid gap-5"
          onSubmit={(event) => {
            event.preventDefault();
            if (!medicine || allergy) return;
            const data = new FormData(event.currentTarget);
            dispatch({
              type: "prescribed",
              patientId: patient.id,
              prescription: {
                medicineId: medicine.id,
                dose: Number(formText(data, "dose")),
                route: formText(data, "route"),
                firstDose: formText(data, "firstDose"),
                until: formText(data, "until"),
              },
            });
            setOpen(false);
            toast.success(`${medicine.name} prescribed`);
          }}
        >
          <Field name="medicine" invalid={allergy ? true : undefined}>
            <FieldLabel>Medicine</FieldLabel>
            <Combobox
              required
              value={medicineId}
              onValueChange={setMedicineId}
              itemToLabel={(id) => findMedicine(id)?.name ?? id}
            >
              <div>
                <ComboboxInput placeholder="Search the dispensary" />
                <ComboboxTrigger aria-label="Show medicines" />
              </div>
              <ComboboxContent>
                <ComboboxEmpty>Not in this hospital, thank you.</ComboboxEmpty>
                <ComboboxList>
                  {medicines.map((option) => (
                    <ComboboxItem
                      key={option.id}
                      value={option.id}
                      label={option.name}
                      keywords={[option.treats]}
                      disabled={option.controlled && !shift.safeOpen}
                      className="h-auto py-1.5 leading-snug"
                    >
                      <span>
                        {option.name}
                        <span className="block text-sm text-muted-foreground">
                          {option.controlled && !shift.safeOpen
                            ? "Locked in the relic safe"
                            : option.treats}
                        </span>
                      </span>
                    </ComboboxItem>
                  ))}
                </ComboboxList>
              </ComboboxContent>
            </Combobox>
            <FieldError match="valueMissing">Choose a medicine.</FieldError>
            {allergy && (
              <FieldError match>
                {patient.name} is allergic to {allergy.toLowerCase()}.
              </FieldError>
            )}
          </Field>
          <Field name="dose">
            <FieldLabel>Dose{medicine && ` in ${medicine.unit}`}</FieldLabel>
            <NumberInput
              key={medicineId}
              required
              defaultValue={1}
              min={1}
              max={medicine?.maxDose}
            >
              <NumberInputGroup>
                <NumberInputDecrement aria-label="Lower the dose" />
                <NumberInputControl />
                <NumberInputIncrement aria-label="Raise the dose" />
              </NumberInputGroup>
            </NumberInput>
            <FieldDescription>
              {medicine
                ? `No more than ${String(medicine.maxDose)} ${medicine.unit}. ${String(shift.stock[medicine.id] ?? 0)} in stock.`
                : "Pick a medicine to see its limit."}
            </FieldDescription>
            <FieldError />
          </Field>
          <Field>
            <FieldLabel>How it goes in</FieldLabel>
            <RadioGroup name="route" defaultValue={routes[0]}>
              {routes.map((route) => (
                <label key={route} className="flex min-h-9 items-center gap-3">
                  <Radio value={route}>
                    <RadioIndicator />
                  </Radio>
                  {route}
                </label>
              ))}
            </RadioGroup>
          </Field>
          <div className="grid grid-cols-[auto_1fr] items-start gap-4">
            <Field name="firstDose">
              <FieldLabel>First dose</FieldLabel>
              <TimeInput
                locale="en-GB"
                required
                defaultValue={clockTime(shift.now)}
              />
              <FieldError />
            </Field>
            <Field>
              <FieldLabel>Until</FieldLabel>
              <DatePicker
                locale="en-GB"
                name="until"
                required
                defaultValue={tonight}
                min={tonight}
                today={tonight}
              >
                <DatePickerInput />
                <DatePickerTrigger aria-label="Choose the last day" />
                <DatePickerContent>
                  <MonthNav />
                  <CalendarGrid />
                </DatePickerContent>
              </DatePicker>
              <FieldError />
            </Field>
          </div>
          <div className="flex justify-end gap-2">
            <DialogClose>Cancel</DialogClose>
            <Button type="submit" data-variant="solid">
              Prescribe
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

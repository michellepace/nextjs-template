"use client";

import { addDays } from "date-fns";
import { CalendarIcon } from "lucide-react";
import { useRef, useState } from "react";
import { enGB } from "react-day-picker/locale";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { DialogClose, DialogFooter } from "@/components/ui/dialog";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Textarea } from "@/components/ui/textarea";
import {
  formatDay,
  timesOfDay,
  type ScheduleDetails,
  type TimeOfDay,
} from "@/lib/schedule";

const timeLabels: Record<TimeOfDay, string> = {
  morning: "Morning",
  afternoon: "Afternoon",
  evening: "Evening",
};

export function ScheduleForm({
  today,
  initial,
  submitLabel,
  onSubmit,
}: {
  today: Date;
  initial?: ScheduleDetails;
  submitLabel: string;
  onSubmit: (details: ScheduleDetails) => void;
}) {
  const [date, setDate] = useState(initial?.date);
  const [timeOfDay, setTimeOfDay] = useState<TimeOfDay>(
    initial?.timeOfDay ?? "morning",
  );
  const [note, setNote] = useState(initial?.note ?? "");
  const [calendarOpen, setCalendarOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const dateButtonRef = useRef<HTMLButtonElement>(null);
  const dateMissing = submitted && !date;
  const lastDay = addDays(today, 6);

  function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
    if (!date) {
      dateButtonRef.current?.focus();
      return;
    }
    onSubmit({ date, timeOfDay, note: note.trim() });
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
      <FieldGroup>
        <Field data-invalid={dateMissing}>
          <FieldLabel id="date-label" htmlFor="date-button">
            Date
          </FieldLabel>
          <Popover open={calendarOpen} onOpenChange={setCalendarOpen}>
            <PopoverTrigger
              render={
                <Button
                  ref={dateButtonRef}
                  id="date-button"
                  variant="outline"
                  className="justify-start"
                  aria-labelledby="date-label date-button"
                  aria-invalid={dateMissing}
                  aria-describedby={dateMissing ? "date-error" : undefined}
                />
              }
            >
              <CalendarIcon data-icon="inline-start" />
              {date ? formatDay(date) : "Pick a day this week"}
            </PopoverTrigger>
            <PopoverContent
              aria-label="Choose a date"
              className="w-auto"
              align="start"
            >
              <Calendar
                mode="single"
                // eslint-disable-next-line jsx-a11y/no-autofocus -- moves focus to the day grid when the user opens the calendar, as the ARIA date picker pattern expects
                autoFocus
                locale={enGB}
                today={today}
                selected={date}
                defaultMonth={date ?? today}
                startMonth={today}
                endMonth={lastDay}
                disabled={{ before: today, after: lastDay }}
                onSelect={(day) => {
                  if (day) setDate(day);
                  setCalendarOpen(false);
                }}
              />
            </PopoverContent>
          </Popover>
          {dateMissing && (
            <FieldError id="date-error">
              Choose a date for this workout.
            </FieldError>
          )}
        </Field>

        <FieldSet>
          <FieldLegend variant="label" id="time-label">
            Time of day
          </FieldLegend>
          <RadioGroup
            aria-labelledby="time-label"
            value={timeOfDay}
            onValueChange={(value: TimeOfDay) => setTimeOfDay(value)}
            className="grid-cols-3"
          >
            {timesOfDay.map((time) => (
              <Field key={time} orientation="horizontal">
                <RadioGroupItem value={time} id={`time-${time}`} />
                <FieldLabel htmlFor={`time-${time}`}>
                  {timeLabels[time]}
                </FieldLabel>
              </Field>
            ))}
          </RadioGroup>
        </FieldSet>

        <Field>
          <FieldLabel htmlFor="note">Note (optional)</FieldLabel>
          <Textarea
            id="note"
            value={note}
            onChange={(event) => setNote(event.target.value)}
            aria-describedby="note-hint"
          />
          <FieldDescription id="note-hint">
            For example, the kit you need or how hard to go.
          </FieldDescription>
        </Field>
      </FieldGroup>

      <DialogFooter>
        <DialogClose render={<Button variant="outline" />}>Cancel</DialogClose>
        <Button type="submit">{submitLabel}</Button>
      </DialogFooter>
    </form>
  );
}

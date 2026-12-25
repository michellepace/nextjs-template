import { useState } from "react";
import { Button } from "@/components/ui/button";
import { DatePicker } from "@/components/ui/date-picker";
import {
  type createDialogController,
  Dialog,
  DialogCancel,
  DialogCloseIcon,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { Field, FieldError, FieldLabel, Textarea } from "@/components/ui/field";
import { RadioCards } from "@/components/ui/radio-cards";
import { menuTriggerId } from "./my-week";
import { toIsoDate } from "@/lib/dates";
import type {
  ScheduleDetails,
  ScheduledWorkout,
  TimeOfDay,
  Workout,
} from "@/lib/workouts";

export interface ScheduleTarget {
  workout: Workout;
  existing?: ScheduledWorkout;
}

export type ScheduleDialogController = ReturnType<
  typeof createDialogController<ScheduleTarget>
>;

const timeOptions: { value: TimeOfDay; label: string }[] = [
  { value: "morning", label: "Morning" },
  { value: "afternoon", label: "Afternoon" },
  { value: "evening", label: "Evening" },
];

export function ScheduleDialog({
  controller,
  onSave,
}: {
  controller: ScheduleDialogController;
  onSave: (target: ScheduleTarget, details: ScheduleDetails) => void;
}) {
  return (
    <Dialog controller={controller}>
      <DialogContent<ScheduleTarget>
        finalFocus={() => {
          // A new date moves the row to another day, which replaces its button
          const existing = controller.getPayload()?.existing;
          return existing && document.getElementById(menuTriggerId(existing));
        }}
      >
        {({ payload }) =>
          payload && (
            <>
              <DialogTitle>
                {payload.existing ? "Reschedule workout" : "Schedule workout"}
              </DialogTitle>
              <DialogDescription>
                {payload.workout.title}, {payload.workout.minutes} min
              </DialogDescription>
              <ScheduleForm
                existing={payload.existing}
                onSubmit={(details) => {
                  onSave(payload, details);
                  controller.close();
                }}
              />
              <DialogCloseIcon />
            </>
          )
        }
      </DialogContent>
    </Dialog>
  );
}

function ScheduleForm({
  existing,
  onSubmit,
}: {
  existing?: ScheduledWorkout;
  onSubmit: (details: ScheduleDetails) => void;
}) {
  const [date, setDate] = useState(existing?.date ?? null);
  const [time, setTime] = useState<TimeOfDay>(existing?.time ?? "morning");
  const [note, setNote] = useState(existing?.note ?? "");
  const [today] = useState(() => toIsoDate(new Date()));

  return (
    <form
      className="mt-5 flex flex-col gap-5"
      onSubmit={(event) => {
        event.preventDefault();
        if (date) onSubmit({ date, time, note: note.trim() });
      }}
    >
      <Field>
        <FieldLabel>Date</FieldLabel>
        <DatePicker required min={today} value={date} onValueChange={setDate} />
        <FieldError match="valueMissing">Choose a date.</FieldError>
        <FieldError match="customError">
          Enter a date from today onwards, as DD/MM/YYYY.
        </FieldError>
      </Field>
      <Field>
        <FieldLabel>Time of day</FieldLabel>
        <RadioCards
          options={timeOptions}
          value={time}
          onValueChange={setTime}
        />
      </Field>
      <Field>
        <FieldLabel>Note (optional)</FieldLabel>
        <Textarea
          rows={2}
          maxLength={200}
          value={note}
          onValueChange={(value) => setNote(value)}
        />
      </Field>
      <div className="flex justify-end gap-2">
        <DialogCancel />
        <Button type="submit">
          {existing ? "Save changes" : "Add to my week"}
        </Button>
      </div>
    </form>
  );
}

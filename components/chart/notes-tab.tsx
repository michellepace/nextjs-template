"use client";

import { Button } from "@ui-sdk/react/button";
import { Field, FieldError, FieldLabel } from "@ui-sdk/react/field";
import {
  Timeline,
  TimelineConnector,
  TimelineDescription,
  TimelineItem,
  TimelineMarker,
  TimelineTime,
  TimelineTitle,
} from "@ui-sdk/react/timeline";
import {
  TriggerMenu,
  TriggerMenuContent,
  TriggerMenuInput,
  TriggerMenuItem,
  TriggerMenuList,
} from "@ui-sdk/react/trigger-menu";
import { Card } from "@/components/card";
import { useShift } from "@/components/shift-provider";
import { formText } from "@/lib/form-text";
import { clockTime } from "@/lib/hospital/clock";
import type { Patient } from "@/lib/hospital/patients";
import { staff } from "@/lib/hospital/staff";

export function NotesTab({ patient }: { patient: Patient }) {
  const { dispatch } = useShift();

  return (
    <div className="grid items-start gap-4 lg:grid-cols-2">
      <Card title="Add a note">
        <form
          className="grid gap-3"
          onSubmit={(event) => {
            event.preventDefault();
            const note = formText(new FormData(event.currentTarget), "note");
            if (!note) return;
            dispatch({ type: "noteAdded", patientId: patient.id, note });
            event.currentTarget.reset();
          }}
        >
          <Field name="note">
            <FieldLabel>Note</FieldLabel>
            <TriggerMenu triggers={[{ char: "@" }]}>
              <TriggerMenuInput
                required
                rows={3}
                placeholder="Type @ to summon a colleague"
              />
              <TriggerMenuContent>
                <TriggerMenuList>
                  {staff.map((member) => (
                    <TriggerMenuItem
                      key={member.id}
                      value={member.id}
                      label={member.name}
                      keywords={[member.role]}
                    >
                      {member.name}
                      <span className="ms-auto ps-4 text-sm text-muted-foreground">
                        {member.role}
                      </span>
                    </TriggerMenuItem>
                  ))}
                </TriggerMenuList>
              </TriggerMenuContent>
            </TriggerMenu>
            <FieldError match="valueMissing">
              Write something first. Screaming doesn&apos;t count.
            </FieldError>
          </Field>
          <Button type="submit" data-variant="solid">
            Add note
          </Button>
        </form>
      </Card>
      <Card title="Tonight so far">
        <Timeline aria-label="Chart history" className="grid">
          {patient.events.map((event) => (
            <TimelineItem
              key={event.id}
              className="group relative grid grid-cols-[1fr_auto] gap-x-4 rounded-lg ps-7 pb-5 last:pb-0"
            >
              <TimelineMarker className="absolute start-0 top-1 size-3.5 rounded-full border-3 border-primary bg-surface" />
              <TimelineConnector className="absolute start-1.5 top-5.5 -bottom-0.5 w-0.5 bg-border group-last:hidden" />
              <TimelineTitle className="font-semibold">
                {event.title}
              </TimelineTitle>
              <TimelineTime
                dateTime={clockTime(event.at)}
                className="font-mono text-sm text-muted-foreground"
              >
                {clockTime(event.at)}
              </TimelineTime>
              <TimelineDescription className="col-span-2 text-muted-foreground">
                {event.detail}
              </TimelineDescription>
            </TimelineItem>
          ))}
        </Timeline>
      </Card>
    </div>
  );
}

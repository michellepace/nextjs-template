"use client";

import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "@ui-sdk/react/accordion";
import { Avatar, AvatarFallback } from "@ui-sdk/react/avatar";
import { Button } from "@ui-sdk/react/button";
import {
  Calendar,
  CalendarDay,
  CalendarGrid,
  CalendarWeekday,
  CalendarWeekdays,
  CalendarWeeks,
} from "@ui-sdk/react/calendar";
import { Field, FieldLabel } from "@ui-sdk/react/field";
import { Radio, RadioGroup, RadioIndicator } from "@ui-sdk/react/radio";
import { toast } from "@ui-sdk/react/toast";
import { PhoneCall } from "lucide-react";
import { useState } from "react";
import { Card } from "@/components/card";
import { MonthNav } from "@/components/month-nav";
import { PageHeading } from "@/components/page-heading";
import { useShift } from "@/components/shift-provider";
import { formatDay, formatLongDay, tonight } from "@/lib/hospital/clock";
import { findStaff, initials, staff } from "@/lib/hospital/staff";

const ringTime = 1500;

export function OnCallScreen() {
  const { shift, dispatch } = useShift();
  const [date, setDate] = useState<string>(tonight);
  const onDuty = findStaff(shift.onCall[tonight] ?? "");

  async function page() {
    if (!onDuty) return;
    await new Promise((resolve) => setTimeout(resolve, ringTime));
    toast.success(`${onDuty.name} is on the way`, {
      description: "Expect fog.",
    });
  }

  return (
    <>
      <PageHeading title="On call">
        Who to wake when the patient won&apos;t stay dead.
      </PageHeading>
      <div className="mb-4 flex flex-wrap items-center gap-4 rounded-2xl bg-night p-5 text-night-foreground">
        <div className="flex-1">
          <p className="text-night-muted">Tonight</p>
          <p className="font-display text-3xl leading-tight font-semibold">
            {onDuty?.name ?? "Nobody. Good luck."}
          </p>
          <p>{onDuty?.role}</p>
        </div>
        <Button
          onClick={page}
          disabled={!onDuty}
          pendingAnnouncement="Ringing"
          className="border-moon bg-moon text-night hover:bg-dawn"
        >
          <PhoneCall aria-hidden="true" className="size-5" />
          <span className="in-data-pending:hidden">Page now</span>
          <span className="hidden in-data-pending:inline">Ringing…</span>
        </Button>
      </div>
      <div className="grid items-start gap-4 lg:grid-cols-2">
        <Card title="Rota">
          <Calendar
            locale="en-GB"
            value={date}
            onValueChange={(value) => {
              if (typeof value === "string") setDate(value);
            }}
            min={tonight}
            today={tonight}
            defaultMonth="2026-11"
            className="w-full border-0 p-0"
          >
            <MonthNav />
            <CalendarGrid className="w-full table-fixed">
              <CalendarWeekdays>
                {(index) => <CalendarWeekday index={index} />}
              </CalendarWeekdays>
              <CalendarWeeks>
                {(cell) => {
                  const member = findStaff(shift.onCall[cell.date] ?? "");
                  const day = formatLongDay(cell.date);
                  return (
                    <CalendarDay
                      value={cell.date}
                      aria-label={
                        member ? `${day}, ${member.name} on call` : day
                      }
                      className="h-13 w-full min-w-0"
                    >
                      {(state) => (
                        <span className="grid justify-items-center leading-tight">
                          {state.label}
                          {member && (
                            <span className="text-xs font-bold">
                              {initials(member.name)}
                            </span>
                          )}
                        </span>
                      )}
                    </CalendarDay>
                  );
                }}
              </CalendarWeeks>
            </CalendarGrid>
          </Calendar>
          <Field className="mt-6">
            <FieldLabel>On call for {formatDay(date)}</FieldLabel>
            <RadioGroup
              value={shift.onCall[date] ?? null}
              onValueChange={(staffId) => {
                if (staffId) {
                  dispatch({ type: "onCallAssigned", date, staffId });
                }
              }}
            >
              {staff.map((member) => (
                <label
                  key={member.id}
                  className="flex min-h-11 items-center gap-3"
                >
                  <Radio value={member.id}>
                    <RadioIndicator />
                  </Radio>
                  {member.name}
                </label>
              ))}
            </RadioGroup>
          </Field>
        </Card>
        <Card title="The team">
          <Accordion className="w-full max-w-none" defaultValue={["mortlock"]}>
            {staff.map((member) => (
              <AccordionItem key={member.id} value={member.id}>
                <AccordionHeader>
                  <AccordionTrigger className="h-auto w-full py-3">
                    <span className="flex flex-1 items-center gap-3">
                      <Avatar aria-hidden="true">
                        <AvatarFallback>{initials(member.name)}</AvatarFallback>
                      </Avatar>
                      {member.name}
                    </span>
                  </AccordionTrigger>
                </AccordionHeader>
                <AccordionPanel>
                  <strong>{member.role}.</strong> {member.skill}.
                </AccordionPanel>
              </AccordionItem>
            ))}
          </Accordion>
        </Card>
      </div>
    </>
  );
}

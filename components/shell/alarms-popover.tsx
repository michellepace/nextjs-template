"use client";

import { Bell } from "lucide-react";
import {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverTitle,
  PopoverTrigger,
} from "@ui-sdk/react/popover";
import Link from "next/link";
import { headerButtonClass } from "@/components/shell/header-button";
import { useShift } from "@/components/shift-provider";
import { alarmTime } from "@/lib/hospital/shift";

export function AlarmsPopover() {
  const { shift, dispatch } = useShift();
  const unseen = shift.alarms.filter((alarm) => !alarm.seen).length;
  return (
    <Popover
      onOpenChange={(open) => {
        if (!open) dispatch({ type: "alarmsSeen" });
      }}
    >
      <PopoverTrigger
        aria-label={unseen ? `Alarms, ${String(unseen)} new` : "Alarms"}
        className={`relative size-11 p-0 ${headerButtonClass}`}
      >
        <Bell aria-hidden="true" className="size-5" />
        {unseen > 0 && (
          <span className="absolute -end-1.5 -top-1.5 grid size-5 place-items-center rounded-full bg-moon text-xs font-bold text-night">
            {unseen}
          </span>
        )}
      </PopoverTrigger>
      <PopoverContent
        align="end"
        sideOffset={8}
        className="w-80 max-w-[calc(100vw-2rem)]"
      >
        <PopoverTitle className="font-display text-2xl">Alarms</PopoverTitle>
        {shift.alarms.length === 0 ? (
          <p className="text-muted-foreground">
            All quiet. That never lasts past midnight.
          </p>
        ) : (
          <ul className="grid gap-1">
            {shift.alarms.map((alarm) => (
              <li key={alarm.id}>
                <PopoverClose
                  render={<Link href={`/patients/${alarm.patientId}`} />}
                  className="block h-auto w-full rounded-lg border-0 px-3 py-2 text-start whitespace-normal no-underline"
                >
                  <span className="flex justify-between gap-3 font-semibold">
                    {alarm.title}
                    <time className="font-mono text-sm font-normal text-muted-foreground">
                      {alarmTime(alarm)}
                    </time>
                  </span>
                  <span className="text-sm font-normal text-muted-foreground">
                    {alarm.detail}
                  </span>
                </PopoverClose>
              </li>
            ))}
          </ul>
        )}
      </PopoverContent>
    </Popover>
  );
}

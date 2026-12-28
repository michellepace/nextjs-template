"use client";

import {
  CalendarHeading,
  CalendarNext,
  CalendarPrevious,
} from "@ui-sdk/react/calendar";
import { ChevronLeft, ChevronRight } from "lucide-react";

export function MonthNav() {
  return (
    <>
      <CalendarPrevious>
        <ChevronLeft aria-hidden="true" className="size-5" />
      </CalendarPrevious>
      <CalendarHeading />
      <CalendarNext>
        <ChevronRight aria-hidden="true" className="size-5" />
      </CalendarNext>
    </>
  );
}

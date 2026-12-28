"use client";

import { Field, FieldLabel } from "@ui-sdk/react/field";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@ui-sdk/react/select";
import { daysFrom, formatDate } from "@/lib/dates";

const libraryOnly = "library-only";
const daysOffered = 14;

export function DaySelect({
  date,
  onDateChange,
  today,
  allowsNoDay = false,
}: {
  date: string | null;
  onDateChange: (date: string | null) => void;
  today: string;
  allowsNoDay?: boolean;
}) {
  const upcoming = daysFrom(today, daysOffered);
  const days =
    date === null || upcoming.includes(date)
      ? upcoming
      : [date, ...upcoming].toSorted((a, b) => a.localeCompare(b));
  const dayItems = days.map((day) => ({
    value: day,
    label: day === today ? "Today" : formatDate(day, "long"),
  }));
  return (
    <Field>
      <FieldLabel>Day</FieldLabel>
      <Select
        items={
          allowsNoDay
            ? [{ value: libraryOnly, label: "No day yet" }, ...dayItems]
            : dayItems
        }
        value={date ?? libraryOnly}
        onValueChange={(value) =>
          onDateChange(value === libraryOnly ? null : value)
        }
      >
        <SelectTrigger className="w-full">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {allowsNoDay && (
            <SelectItem value={libraryOnly}>No day yet</SelectItem>
          )}
          {dayItems.map(({ value, label }) => (
            <SelectItem key={value} value={value}>
              {label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </Field>
  );
}

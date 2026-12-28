"use client";

import { Listbox, ListboxItem } from "@ui-sdk/react/listbox";
import { typeFill, typeOutline } from "@/components/workout/type-styles";
import { formatDate } from "@/lib/dates";
import { formatMinutes } from "@/lib/duration";
import { axisMaximum, type DayTotal } from "@/lib/progress";
import { workoutTypeLabel } from "@/lib/workout-types";

const gridLines = [1, 2 / 3, 1 / 3, 0];

function describeDay({ date, types }: DayTotal, showsNotDone: boolean): string {
  const done = types.filter(({ doneMinutes }) => doneMinutes > 0);
  const amounts = done.map(
    ({ type, doneMinutes }) =>
      `${workoutTypeLabel(type)} ${formatMinutes(doneMinutes)}`,
  );
  const notDone = types
    .filter((each) => showsNotDone && each.plannedMinutes > each.doneMinutes)
    .map(
      ({ type, plannedMinutes, doneMinutes }) =>
        `${workoutTypeLabel(type)} ${formatMinutes(plannedMinutes - doneMinutes)} not done`,
    );
  return `${formatDate(date, "long")}: ${[...amounts, ...notDone].join(", ") || "nothing done"}`;
}

export function DayChart({
  totals,
  selectedDay,
  onSelectedDayChange,
  today,
  showsNotDone,
}: {
  totals: DayTotal[];
  selectedDay: string;
  onSelectedDayChange: (day: string) => void;
  today: string;
  showsNotDone: boolean;
}) {
  const minutesShown = totals.map(({ types }) =>
    types.reduce(
      (sum, { doneMinutes, plannedMinutes }) =>
        sum + (showsNotDone ? plannedMinutes : doneMinutes),
      0,
    ),
  );
  const maximum = axisMaximum(Math.max(...minutesShown));
  const height = (minutes: number) => ({
    height: `${String((minutes / maximum) * 100)}%`,
  });
  const isDense = totals.length > 14;

  return (
    <div className="flex gap-2">
      <div
        aria-hidden="true"
        className="relative mb-11 w-8 shrink-0 text-right text-xs text-muted-foreground tabular-nums"
      >
        {gridLines.map((line) => (
          <span
            key={line}
            className="absolute right-0 translate-y-1/2"
            style={{ bottom: `${String(line * 100)}%` }}
          >
            {Math.round(line * maximum)}
          </span>
        ))}
      </div>
      <div className="relative min-w-0 flex-1">
        <div aria-hidden="true" className="absolute inset-x-0 top-0 bottom-11">
          {gridLines.map((line) => (
            <span
              key={line}
              className="absolute inset-x-0 border-t border-border"
              style={{ bottom: `${String(line * 100)}%` }}
            />
          ))}
        </div>
        <Listbox
          orientation="horizontal"
          aria-label="Minutes done each day"
          value={selectedDay}
          onValueChange={(day) => {
            if (day !== null) onSelectedDayChange(day);
          }}
          className="relative h-64 w-full max-w-none flex-row gap-0 rounded-none border-0 bg-transparent p-0 md:h-72"
        >
          {totals.map((total) => (
            <ListboxItem
              key={total.date}
              value={total.date}
              aria-label={describeDay(total, showsNotDone)}
              className="group/bar flex h-full min-w-0 flex-1 cursor-pointer flex-col items-stretch gap-0 rounded-md p-0 hover:bg-foreground/5 data-highlighted:bg-transparent data-selected:bg-foreground/8"
            >
              <span
                className={`flex min-h-0 flex-1 flex-col-reverse gap-px ${isDense ? "mx-px" : "mx-auto w-3/5 max-w-10"}`}
              >
                {total.types
                  .filter(({ doneMinutes }) => doneMinutes > 0)
                  .map(({ type, doneMinutes }) => (
                    <span
                      key={type}
                      style={height(doneMinutes)}
                      className={`shrink-0 rounded-xs transition-[height] duration-300 motion-reduce:transition-none ${typeFill[type]}`}
                    />
                  ))}
                {showsNotDone &&
                  total.types
                    .filter((each) => each.plannedMinutes > each.doneMinutes)
                    .map(({ type, plannedMinutes, doneMinutes }) => (
                      <span
                        key={type}
                        style={height(plannedMinutes - doneMinutes)}
                        className={`shrink-0 rounded-xs border border-dashed ${typeOutline[type]}`}
                      />
                    ))}
              </span>
              <DayTick date={total.date} today={today} isDense={isDense} />
            </ListboxItem>
          ))}
        </Listbox>
      </div>
    </div>
  );
}

function DayTick({
  date,
  today,
  isDense,
}: {
  date: string;
  today: string;
  isDense: boolean;
}) {
  const weekday = formatDate(date, "weekday");
  const isLabelled = !isDense || weekday === "Mon";
  return (
    <span className="flex h-11 shrink-0 flex-col items-center justify-center text-xs leading-tight text-muted-foreground">
      <span>{weekday.slice(0, 1)}</span>
      <span
        className={`font-semibold whitespace-nowrap tabular-nums max-[22rem]:text-[0.625rem] ${date === today ? "rounded-full bg-primary px-1 text-primary-foreground" : "text-foreground"} ${isLabelled || date === today ? "" : "invisible"}`}
      >
        {formatDate(date, "dayOfMonth")}
      </span>
    </span>
  );
}

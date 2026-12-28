"use client";

import { Button } from "@ui-sdk/react/button";
import { Field, FieldLabel } from "@ui-sdk/react/field";
import { Input } from "@ui-sdk/react/input";
import {
  Listbox,
  ListboxItem,
  ListboxItemIndicator,
} from "@ui-sdk/react/listbox";
import { useState } from "react";
import { DaySelect } from "@/components/add-workout/day-select";
import { scheduleWorkouts } from "@/components/workout/library-actions";
import { Thumbnail } from "@/components/workout/thumbnail";
import { TypeLabel } from "@/components/workout/type-label";
import { workoutsMatching } from "@/lib/library-search";
import type { Workout } from "@/lib/workouts";

export function LibraryTab({
  workouts,
  date,
  onDateChange,
  today,
  onAdded,
}: {
  workouts: Workout[];
  date: string;
  onDateChange: (date: string) => void;
  today: string;
  onAdded: () => void;
}) {
  const [query, setQuery] = useState("");
  const [chosenIds, setChosenIds] = useState<string[]>([]);
  const matches = workoutsMatching(workouts, query);
  const chosen = workouts.filter(({ id }) => chosenIds.includes(id));

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="grid gap-4 px-5 pb-3">
        <DaySelect
          date={date}
          onDateChange={(next) => onDateChange(next ?? today)}
          today={today}
        />
        <Field>
          <FieldLabel>Search your library</FieldLabel>
          <Input
            type="search"
            value={query}
            onValueChange={setQuery}
            placeholder="Title, channel or type"
          />
        </Field>
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto px-5 pb-3">
        {matches.length === 0 ? (
          <p className="py-6 text-center text-sm text-muted-foreground">
            Nothing in your library matches “{query}”.
          </p>
        ) : (
          <Listbox
            multiple
            activation="manual"
            aria-label="Your workouts"
            value={chosenIds}
            onValueChange={setChosenIds}
            className="w-full gap-1 border-0 p-0"
          >
            {matches.map((workout) => (
              <ListboxItem
                key={workout.id}
                value={workout.id}
                label={workout.title}
                className="gap-3 rounded-xl border border-transparent p-2 data-selected:border-primary data-selected:bg-muted"
              >
                <Thumbnail
                  video={workout}
                  type={workout.type}
                  className="w-20 shrink-0"
                />
                <span className="min-w-0 flex-1">
                  <span className="line-clamp-2 text-sm leading-snug font-semibold">
                    {workout.title}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    <TypeLabel type={workout.type} />
                  </span>
                </span>
                <span className="grid size-6 shrink-0 place-items-center">
                  <ListboxItemIndicator />
                </span>
              </ListboxItem>
            ))}
          </Listbox>
        )}
      </div>
      <div className="border-t border-border p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
        <Button
          data-variant="solid"
          className="w-full"
          disabled={chosen.length === 0}
          onClick={() => {
            scheduleWorkouts(chosen, [date]);
            onAdded();
          }}
        >
          {chosen.length === 0
            ? "Choose a workout"
            : `Add ${String(chosen.length)} ${chosen.length === 1 ? "workout" : "workouts"}`}
        </Button>
      </div>
    </div>
  );
}

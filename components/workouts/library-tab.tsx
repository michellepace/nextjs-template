"use client";

import { SearchIcon, SearchXIcon } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { WorkoutCard } from "@/components/workouts/workout-card";
import {
  channels,
  filterWorkouts,
  workouts,
  type Workout,
} from "@/lib/workouts";

export function LibraryTab({
  onSchedule,
}: {
  onSchedule: (workout: Workout) => void;
}) {
  const [query, setQuery] = useState("");
  const [channel, setChannel] = useState<string | null>(null);
  const results = filterWorkouts(workouts, query, channel);

  function clearFilters() {
    setQuery("");
    setChannel(null);
    document.getElementById("workout-search")?.focus();
  }

  return (
    <div className="flex flex-col gap-6">
      <h2 className="sr-only">Library</h2>
      <FieldGroup className="sm:flex-row">
        <Field className="sm:max-w-sm">
          <FieldLabel htmlFor="workout-search">Search by title</FieldLabel>
          <InputGroup>
            <InputGroupInput
              id="workout-search"
              type="search"
              placeholder="Try “yoga”"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
            <InputGroupAddon>
              <SearchIcon />
            </InputGroupAddon>
          </InputGroup>
        </Field>
        <Field className="sm:max-w-64">
          <FieldLabel htmlFor="channel-filter">Channel</FieldLabel>
          <Combobox items={channels} value={channel} onValueChange={setChannel}>
            <ComboboxInput
              id="channel-filter"
              placeholder="All channels"
              showClear={channel !== null}
            />
            <ComboboxContent>
              <ComboboxEmpty>No channels found.</ComboboxEmpty>
              <ComboboxList>
                {(item: string) => (
                  <ComboboxItem key={item} value={item}>
                    {item}
                  </ComboboxItem>
                )}
              </ComboboxList>
            </ComboboxContent>
          </Combobox>
        </Field>
      </FieldGroup>

      <p role="status" className="text-muted-foreground">
        {results.length} {results.length === 1 ? "workout" : "workouts"}
      </p>

      {results.length > 0 ? (
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((workout, index) => (
            <li key={workout.id}>
              <WorkoutCard
                workout={workout}
                eager={index < 3}
                onSchedule={onSchedule}
              />
            </li>
          ))}
        </ul>
      ) : (
        <Empty className="border">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <SearchXIcon />
            </EmptyMedia>
            <EmptyTitle>No workouts match</EmptyTitle>
            <EmptyDescription>
              Try a different title or choose another channel.
            </EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Button variant="outline" onClick={clearFilters}>
              Clear filters
            </Button>
          </EmptyContent>
        </Empty>
      )}
    </div>
  );
}

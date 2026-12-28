"use client";

import { Button } from "@ui-sdk/react/button";
import { DrawerTrigger } from "@ui-sdk/react/drawer";
import { Input } from "@ui-sdk/react/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectItemIndicator,
  SelectTrigger,
  SelectValue,
} from "@ui-sdk/react/select";
import { Plus } from "lucide-react";
import { useRef, useState } from "react";
import { addWorkoutDrawer } from "@/components/add-workout/add-workout-controller";
import { WorkoutCard } from "@/components/library/workout-card";
import { RemovalDialog } from "@/components/library/workout-menu";
import { ScreenSkeleton } from "@/components/shell/screen-skeleton";
import { TypeFilter } from "@/components/workout/type-filter";
import {
  historyOf,
  librarySorts,
  sortWorkouts,
  workoutsMatching,
  type LibrarySort,
} from "@/lib/library";
import { useWorkoutStore, type WorkoutStore } from "@/lib/workout-store";
import type { WorkoutType } from "@/lib/workout-types";
import { libraryWorkouts } from "@/lib/workouts";

export function LibraryScreen() {
  const store = useWorkoutStore();
  return store ? (
    <Library {...store} />
  ) : (
    <ScreenSkeleton label="your library" />
  );
}

function Library({ today, data }: WorkoutStore) {
  const searchField = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [types, setTypes] = useState<WorkoutType[]>([]);
  const [sort, setSort] = useState<LibrarySort>("recent");

  const library = libraryWorkouts(data);
  const histories = new Map(
    library.map(({ id }) => [id, historyOf(id, data.sessions, today)]),
  );
  const shown = sortWorkouts(
    workoutsMatching(library, query).filter(
      ({ type }) => types.length === 0 || types.includes(type),
    ),
    sort,
    histories,
  );

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-5">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl leading-tight font-extrabold tracking-tight font-stretch-125% md:text-3xl">
            Library
          </h1>
          <p role="status" className="text-sm text-muted-foreground">
            {shown.length === library.length
              ? `${String(library.length)} workouts`
              : `${String(shown.length)} of ${String(library.length)} workouts`}
          </p>
        </div>
        <DrawerTrigger
          controller={addWorkoutDrawer}
          payload={{ date: null }}
          data-variant="solid"
        >
          <Plus aria-hidden="true" />
          Add workout
        </DrawerTrigger>
      </div>
      <div className="grid gap-3">
        <div className="flex flex-col gap-3 sm:flex-row">
          <Input
            ref={searchField}
            type="search"
            aria-label="Search library"
            placeholder="Search title, channel or type"
            value={query}
            onValueChange={setQuery}
            className="w-full sm:max-w-sm"
          />
          <Select
            items={[...librarySorts]}
            value={sort}
            onValueChange={(value) => {
              const chosen = librarySorts.find((each) => each.value === value);
              if (chosen) setSort(chosen.value);
            }}
          >
            <SelectTrigger aria-label="Sort by" className="sm:w-52">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {librarySorts.map(({ value, label }) => (
                <SelectItem key={value} value={value}>
                  {label}
                  <SelectItemIndicator />
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <TypeFilter types={types} onTypesChange={setTypes} />
      </div>
      {shown.length === 0 ? (
        <div className="grid justify-items-center gap-3 rounded-2xl border border-dashed border-input px-4 py-12 text-center">
          <p className="font-semibold">
            {library.length === 0
              ? "Your library is empty. Add a workout from a YouTube link."
              : "No workouts match."}
          </p>
          {library.length > 0 && (
            <Button
              onClick={() => {
                setQuery("");
                setTypes([]);
                searchField.current?.focus();
              }}
            >
              Clear search and filters
            </Button>
          )}
        </div>
      ) : (
        <ul className="grid grid-cols-[minmax(0,1fr)] gap-3 md:grid-cols-3 md:gap-4 lg:grid-cols-4">
          {shown.map((workout) => {
            const history = histories.get(workout.id);
            return (
              history && (
                <WorkoutCard
                  key={workout.id}
                  workout={workout}
                  history={history}
                  today={today}
                />
              )
            );
          })}
        </ul>
      )}
      <RemovalDialog />
    </div>
  );
}

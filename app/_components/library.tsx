import Image from "next/image";
import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Combobox } from "@/components/ui/combobox";
import { Field, FieldLabel, Input } from "@/components/ui/field";
import {
  channels,
  filterWorkouts,
  type Workout,
  workouts,
} from "@/lib/workouts";
import type { ScheduleDialogController } from "./schedule-dialog";

export function Library({
  scheduleDialog,
}: {
  scheduleDialog: ScheduleDialogController;
}) {
  const searchInput = useRef<HTMLInputElement>(null);
  const [search, setSearch] = useState("");
  const [channel, setChannel] = useState<string | null>(null);
  const matches = filterWorkouts(workouts, { search, channel });

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-[1fr_18rem]">
        <Field>
          <FieldLabel>Search titles</FieldLabel>
          <Input
            ref={searchInput}
            type="search"
            placeholder="Try “yoga” or “run”"
            value={search}
            onValueChange={(value) => setSearch(value)}
          />
        </Field>
        <Combobox
          label="Channel"
          placeholder="All channels"
          emptyMessage="No channels found."
          options={channels}
          value={channel}
          onValueChange={setChannel}
        />
      </div>
      <p role="status" className="mt-6 mb-3 text-sm text-muted-foreground">
        {matches.length === 1
          ? "1 workout"
          : `${String(matches.length)} workouts`}
      </p>
      {matches.length > 0 ? (
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {matches.map((workout) => (
            <WorkoutCard
              key={workout.id}
              workout={workout}
              scheduleDialog={scheduleDialog}
            />
          ))}
        </ul>
      ) : (
        <div className="rounded-panel border border-dashed border-input px-6 py-16 text-center">
          <p className="font-medium">No workouts match</p>
          <p className="mt-1 mb-4 text-sm text-muted-foreground">
            Try a shorter title or a different channel.
          </p>
          <Button
            variant="secondary"
            onClick={() => {
              setSearch("");
              setChannel(null);
              searchInput.current?.focus();
            }}
          >
            Clear filters
          </Button>
        </div>
      )}
    </>
  );
}

function WorkoutCard({
  workout,
  scheduleDialog,
}: {
  workout: Workout;
  scheduleDialog: ScheduleDialogController;
}) {
  return (
    <li className="flex flex-col overflow-hidden rounded-panel border border-border bg-surface">
      <div className="relative">
        <Image
          src={workout.thumbnail}
          alt=""
          width={640}
          height={360}
          loading="eager"
          className="aspect-video w-full object-cover"
        />
        <span className="absolute right-2 bottom-2 rounded-control bg-surface px-2 py-0.5 text-xs font-medium tabular-nums">
          {workout.minutes} min
        </span>
      </div>
      <div className="flex flex-1 items-end justify-between gap-3 p-4">
        <div className="self-start">
          <h2 className="font-medium">{workout.title}</h2>
          <p className="mt-0.5 text-sm text-muted-foreground">
            {workout.channel}
          </p>
        </div>
        {/* Not DialogTrigger: outside its Dialog, hydration replaces the button
            and drops keyboard focus */}
        <Button
          variant="secondary"
          aria-haspopup="dialog"
          aria-label={`Schedule ${workout.title}`}
          onClick={() => {
            void scheduleDialog.open({ payload: { workout } });
          }}
        >
          Schedule
        </Button>
      </div>
    </li>
  );
}

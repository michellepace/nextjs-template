import Image from "next/image";
import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  ConfirmDialog,
  type ConfirmQuestion,
  createConfirm,
} from "@/components/ui/confirm-dialog";
import { EllipsisIcon } from "@/components/ui/icons";
import { Menu, MenuContent, MenuItem, MenuTrigger } from "@/components/ui/menu";
import { formatDay } from "@/lib/dates";
import { groupByDay, type ScheduledWorkout } from "@/lib/workouts";

export function menuTriggerId(item: ScheduledWorkout) {
  return `actions-${item.id}`;
}

export function MyWeek({
  scheduled,
  onDoneChange,
  onReschedule,
  onRemove,
  onBrowse,
}: {
  scheduled: ScheduledWorkout[];
  onDoneChange: (id: string, done: boolean) => void;
  onReschedule: (item: ScheduledWorkout) => void;
  onRemove: (item: ScheduledWorkout) => void;
  onBrowse: () => void;
}) {
  const [confirm] = useState(() => createConfirm<ConfirmQuestion>());
  const heading = useRef<HTMLHeadingElement>(null);
  const days = groupByDay(scheduled);
  const doneCount = scheduled.filter((item) => item.done).length;

  async function askToRemove(item: ScheduledWorkout) {
    const confirmed = await confirm({
      title: "Remove this workout?",
      description: `“${item.workout.title}” will be taken out of your week.`,
      confirmLabel: "Remove workout",
    });
    if (!confirmed) return;
    // Its menu button is about to leave the page and would drop focus
    heading.current?.focus();
    onRemove(item);
  }

  return (
    <>
      <div className="mb-6 flex items-baseline justify-between gap-4">
        <h2
          ref={heading}
          tabIndex={-1}
          className="text-xl font-semibold tracking-tight outline-none"
        >
          My week
        </h2>
        {scheduled.length > 0 && (
          <p className="text-sm text-muted-foreground tabular-nums">
            {doneCount} of {scheduled.length} done
          </p>
        )}
      </div>
      {days.length === 0 && (
        <div className="rounded-panel border border-dashed border-input px-6 py-16 text-center">
          <p className="font-medium">Nothing scheduled yet</p>
          <p className="mt-1 mb-4 text-sm text-muted-foreground">
            Pick a workout from the library to start your week.
          </p>
          <Button variant="secondary" onClick={onBrowse}>
            Browse the library
          </Button>
        </div>
      )}
      <div className="flex flex-col gap-8">
        {days.map((day) => (
          <section key={day.date} aria-labelledby={`day-${day.date}`}>
            <h3 id={`day-${day.date}`} className="mb-3 font-medium">
              {formatDay(day.date, new Date())}
            </h3>
            <ul className="divide-y divide-border rounded-panel border border-border bg-surface">
              {day.items.map((item) => (
                <ScheduledRow
                  key={item.id}
                  item={item}
                  onDoneChange={(done) => onDoneChange(item.id, done)}
                  onReschedule={() => onReschedule(item)}
                  onRemove={() => {
                    void askToRemove(item);
                  }}
                />
              ))}
            </ul>
          </section>
        ))}
      </div>
      <ConfirmDialog confirm={confirm} />
    </>
  );
}

function ScheduledRow({
  item,
  onDoneChange,
  onReschedule,
  onRemove,
}: {
  item: ScheduledWorkout;
  onDoneChange: (done: boolean) => void;
  onReschedule: () => void;
  onRemove: () => void;
}) {
  const { workout, time, note, done } = item;

  return (
    <li className="flex items-center gap-4 p-4">
      <Checkbox
        aria-label={`Done: ${workout.title}`}
        checked={done}
        onCheckedChange={(checked) => onDoneChange(checked === true)}
      />
      <Image
        src={workout.thumbnail}
        alt=""
        width={96}
        height={54}
        className="hidden aspect-video w-24 rounded-control object-cover sm:block"
      />
      <div className="min-w-0 flex-1">
        <p
          className={
            done ? "text-muted-foreground line-through" : "font-medium"
          }
        >
          {workout.title}
        </p>
        <p className="text-sm text-muted-foreground">
          <span className="capitalize">{time}</span>, {workout.minutes} min,{" "}
          {workout.channel}
        </p>
        {note && <p className="mt-1 text-sm wrap-anywhere">{note}</p>}
      </div>
      <Menu>
        <MenuTrigger
          id={menuTriggerId(item)}
          aria-label={`Actions for ${workout.title}`}
        >
          <EllipsisIcon />
        </MenuTrigger>
        <MenuContent>
          <MenuItem onSelect={() => onReschedule()}>Reschedule</MenuItem>
          <MenuItem destructive onSelect={() => onRemove()}>
            Remove
          </MenuItem>
        </MenuContent>
      </Menu>
    </li>
  );
}

import { CalendarClockIcon, EllipsisIcon, Trash2Icon } from "lucide-react";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import type { ScheduledWorkout } from "@/lib/schedule";
import { cn } from "@/lib/utils";

export function menuButtonId(entryId: string) {
  return `menu-${entryId}`;
}

export function ScheduledRow({
  entry,
  onDoneChange,
  onReschedule,
  onRemove,
}: {
  entry: ScheduledWorkout;
  onDoneChange: (done: boolean) => void;
  onReschedule: () => void;
  onRemove: () => void;
}) {
  const { workout } = entry;
  const checkboxId = `done-${entry.id}`;

  return (
    <li className="flex items-center gap-3 rounded-xl border bg-card p-3 text-card-foreground">
      <Checkbox
        id={checkboxId}
        checked={entry.done}
        onCheckedChange={onDoneChange}
        aria-label={`Done: ${workout.title}`}
      />
      <Image
        src={workout.thumbnail}
        alt=""
        width={96}
        height={54}
        className={cn("hidden rounded-md sm:block", entry.done && "opacity-50")}
      />
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <label
          htmlFor={checkboxId}
          className={cn(
            "font-medium",
            entry.done && "text-muted-foreground line-through",
          )}
        >
          {workout.title}
        </label>
        <p className="text-muted-foreground">
          {workout.channel}, {workout.minutes} min
        </p>
        {entry.note && <p className="break-words">{entry.note}</p>}
      </div>
      <Badge variant="secondary" className="capitalize">
        {entry.timeOfDay}
      </Badge>
      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <Button
              id={menuButtonId(entry.id)}
              variant="ghost"
              size="icon"
              aria-label={`Options for ${workout.title}`}
            />
          }
        >
          <EllipsisIcon />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-40">
          <DropdownMenuGroup>
            <DropdownMenuItem onClick={onReschedule}>
              <CalendarClockIcon />
              Reschedule
            </DropdownMenuItem>
            <DropdownMenuItem variant="destructive" onClick={onRemove}>
              <Trash2Icon />
              Remove
            </DropdownMenuItem>
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>
    </li>
  );
}

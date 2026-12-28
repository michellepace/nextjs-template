"use client";

import { Checkbox, CheckboxIndicator } from "@ui-sdk/react/checkbox";
import { Check, GripVertical } from "lucide-react";
import { SessionMenu } from "@/components/plan/session-menu";
import {
  WeekBoardHandle,
  WeekBoardItem,
} from "@/components/week-board/week-board-parts";
import { markSession } from "@/components/workout/session-actions";
import { Thumbnail } from "@/components/workout/thumbnail";
import { TypeLabel } from "@/components/workout/type-label";
import { formatDate } from "@/lib/dates";
import type { PlannedWorkout } from "@/lib/workouts";
import { watchUrl } from "@/lib/youtube-url";

export function SessionCard({
  planned,
  days,
  today,
}: {
  planned: PlannedWorkout;
  days: string[];
  today: string;
}) {
  const { session, workout } = planned;
  const dayName = formatDate(session.date, "weekdayLong");
  return (
    <WeekBoardItem
      value={session.id}
      className="group/card relative flex items-center gap-2 rounded-xl border border-border bg-card p-2 data-drag-preview:rotate-1 data-drag-preview:border-solid! data-drag-preview:shadow-xl data-dragging:border-2 data-dragging:border-dashed data-dragging:border-ring data-dragging:*:invisible data-moving:border-ring data-moving:not-data-dragging:ring-2 data-moving:not-data-dragging:ring-ring lg:flex-col lg:items-stretch"
    >
      <WeekBoardHandle
        aria-label={`Move ${workout.title}, ${dayName}`}
        className="-mx-2 flex w-8 shrink-0 cursor-grab touch-none items-center justify-center self-stretch rounded-lg text-muted-foreground hover:text-foreground lg:absolute lg:top-3 lg:left-3 lg:z-10 lg:mx-0 lg:h-7 lg:w-6 lg:rounded-md lg:bg-card lg:text-foreground"
      >
        <GripVertical aria-hidden="true" className="size-4" />
      </WeekBoardHandle>
      <a
        href={watchUrl(workout.id)}
        target="_blank"
        rel="noreferrer"
        className="flex min-w-0 flex-1 items-center gap-3 rounded-lg no-underline lg:flex-col lg:items-stretch lg:gap-2"
      >
        <Thumbnail
          video={workout}
          type={workout.type}
          isFaded={session.done}
          className="w-20 shrink-0 max-[22rem]:hidden lg:w-full"
        />
        <span className="min-w-0">
          <span className="line-clamp-3 text-sm leading-snug font-semibold wrap-anywhere hover:underline lg:line-clamp-2">
            {workout.title}
            <span className="sr-only"> on YouTube</span>
          </span>
          <span className="mt-1 block text-xs text-muted-foreground">
            <TypeLabel type={workout.type} />
          </span>
        </span>
      </a>
      <div className="flex shrink-0 items-center gap-1 lg:justify-between">
        <SessionMenu
          planned={planned}
          days={days}
          today={today}
          className="max-lg:w-9 lg:order-last"
        />
        <Checkbox
          checked={session.done}
          onCheckedChange={(checked) => markSession(session, checked === true)}
          aria-label={`Done: ${workout.title}, ${dayName}`}
          className="size-9 rounded-full border-2 lg:size-8"
        >
          <CheckboxIndicator>
            <Check aria-hidden="true" className="size-5" strokeWidth={3} />
          </CheckboxIndicator>
        </Checkbox>
      </div>
    </WeekBoardItem>
  );
}

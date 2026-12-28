"use client";

import {
  Menu,
  MenuContent,
  MenuItem,
  MenuItemIcon,
  MenuSeparator,
  MenuSub,
  MenuSubContent,
  MenuSubTrigger,
  MenuTrigger,
} from "@ui-sdk/react/menu";
import {
  CalendarArrowUp,
  CalendarSearch,
  ChevronRight,
  Ellipsis,
  Sun,
  Trash2,
} from "lucide-react";
import { clearToastsOnPhone } from "@/components/shell/toaster";
import { scheduleDrawer } from "@/components/schedule/schedule-controller";
import { moveToDay, removeFromDay } from "@/components/workout/session-actions";
import { formatDate } from "@/lib/dates";
import type { PlannedWorkout } from "@/lib/workouts";

const dayPrefix = "day:";

export function SessionMenu({
  planned,
  days,
  today,
  className = "",
}: {
  planned: PlannedWorkout;
  days: string[];
  today: string;
  className?: string;
}) {
  const { session, workout } = planned;

  function run(action: string) {
    if (action.startsWith(dayPrefix)) {
      moveToDay(planned, action.slice(dayPrefix.length));
    } else if (action === "another-day") {
      void scheduleDrawer.open({
        payload: {
          kind: "move",
          workoutId: workout.id,
          sessionId: session.id,
        },
      });
    } else if (action === "remove") removeFromDay(planned);
  }

  return (
    <Menu presentation="auto" onOpenChange={clearToastsOnPhone} onAction={run}>
      <MenuTrigger
        aria-label={`Options for ${workout.title}, ${formatDate(session.date, "weekdayLong")}`}
        className={`border-0 text-muted-foreground hover:text-foreground ${className}`}
      >
        <Ellipsis aria-hidden="true" />
      </MenuTrigger>
      <MenuContent align="end" className="min-w-56">
        {session.date !== today && (
          <MenuItem value={dayPrefix + today}>
            <MenuItemIcon>
              <Sun aria-hidden="true" />
            </MenuItemIcon>
            Move to today
          </MenuItem>
        )}
        <MenuSub>
          <MenuSubTrigger>
            <MenuItemIcon>
              <CalendarArrowUp aria-hidden="true" />
            </MenuItemIcon>
            <span className="flex-1">Move to</span>
            <ChevronRight aria-hidden="true" />
          </MenuSubTrigger>
          <MenuSubContent className="data-[presentation=sheet]:border-0 data-[presentation=sheet]:shadow-none">
            {days.map((day) => (
              <MenuItem
                key={day}
                value={dayPrefix + day}
                disabled={day === session.date}
              >
                {formatDate(day, "long")}
              </MenuItem>
            ))}
          </MenuSubContent>
        </MenuSub>
        <MenuItem value="another-day">
          <MenuItemIcon>
            <CalendarSearch aria-hidden="true" />
          </MenuItemIcon>
          Pick another day…
        </MenuItem>
        <MenuSeparator />
        <MenuItem value="remove" data-destructive="">
          <MenuItemIcon>
            <Trash2 aria-hidden="true" />
          </MenuItemIcon>
          Remove from day
        </MenuItem>
      </MenuContent>
    </Menu>
  );
}

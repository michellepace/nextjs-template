"use client";

import { Moon } from "lucide-react";
import {
  Progress,
  ProgressIndicator,
  ProgressTrack,
} from "@ui-sdk/react/progress";
import { AlarmsPopover } from "@/components/shell/alarms-popover";
import { CommandPalette } from "@/components/shell/command-palette";
import { ShiftMenu } from "@/components/shell/shift-menu";
import { useShift } from "@/components/shift-provider";
import { clockTime, shiftLength } from "@/lib/hospital/clock";

export function AppHeader() {
  const { shift } = useShift();
  return (
    <header className="bg-night text-night-foreground">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-3 px-4 py-3 md:px-6 md:py-4">
        <p className="font-display text-3xl leading-none font-semibold text-moon">
          Night Shift
        </p>
        <div className="ms-auto flex items-center gap-2 md:order-last">
          <CommandPalette />
          <AlarmsPopover />
          <ShiftMenu />
        </div>
        <Progress
          aria-label="Shift progress"
          value={shift.now}
          max={shiftLength}
          format={{ style: "percent" }}
          className="flex w-full min-w-0 items-center gap-3 md:w-auto md:flex-1"
        >
          <time className="font-mono text-lg tabular-nums">
            {clockTime(shift.now)}
          </time>
          <ProgressTrack className="relative h-1.5 flex-1 overflow-visible rounded-full border-0 bg-linear-to-r from-night-raised from-60% to-dawn">
            <ProgressIndicator className="rounded-full bg-moon" />
            <Moon
              aria-hidden="true"
              className="absolute start-(--progress-value) top-1/2 size-5 -translate-x-1/2 -translate-y-1/2 fill-moon stroke-night"
            />
          </ProgressTrack>
          <span className="text-sm text-night-muted">
            Dawn {clockTime(shiftLength)}
          </span>
        </Progress>
      </div>
    </header>
  );
}

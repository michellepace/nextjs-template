import {
  Toggle as UnstyledToggle,
  ToggleGroup as UnstyledToggleGroup,
} from "@ui-sdk/react/toggle";
import type { ComponentProps } from "react";

type ToggleGroupProps<Value extends string> = Omit<
  ComponentProps<typeof UnstyledToggleGroup<Value>>,
  "className"
>;

type ToggleProps = Omit<ComponentProps<typeof UnstyledToggle>, "className">;

export function ChoiceRow<Value extends string>(
  props: ToggleGroupProps<Value>,
) {
  return (
    <UnstyledToggleGroup<Value>
      {...props}
      className="flex scrollbar-none justify-between overflow-x-auto"
    />
  );
}

export function Choice(props: ToggleProps) {
  return (
    <UnstyledToggle
      {...props}
      className="h-9 shrink-0 rounded-full px-2.5 text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring data-pressed:bg-primary data-pressed:font-medium data-pressed:text-primary-foreground"
    />
  );
}

export function ToggleRow(props: ToggleProps) {
  return (
    <UnstyledToggle
      {...props}
      className="group/row flex w-full items-center gap-3 rounded-control p-2 text-left transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring data-disabled:opacity-50"
    />
  );
}

export function WeekGrid<Value extends string>(props: ToggleGroupProps<Value>) {
  return <UnstyledToggleGroup<Value> {...props} className="grid grid-cols-7" />;
}

export function WeekGridDay(props: ToggleProps) {
  return (
    <UnstyledToggle
      {...props}
      className="group/day flex h-control flex-col items-center gap-0.5 rounded-control pt-0.5 text-sm tabular-nums focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring"
    />
  );
}

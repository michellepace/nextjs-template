import {
  Toggle as UnstyledToggle,
  ToggleGroup as UnstyledToggleGroup,
} from "@ui-sdk/react/toggle";
import type { Unstyled } from "./unstyled";

type ToggleGroupProps<Value extends string> = Unstyled<
  typeof UnstyledToggleGroup<Value>
>;

type ToggleProps = Unstyled<typeof UnstyledToggle>;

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
      className="group/row flex w-full items-center gap-3 rounded-control px-2 py-1.75 text-left transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring data-disabled:opacity-50"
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
      className="group/day flex h-12.5 flex-col items-center gap-1 rounded-control pt-1 text-sm font-medium focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring"
    />
  );
}

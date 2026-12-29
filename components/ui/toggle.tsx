import {
  ToggleIcon as UnstyledToggleIcon,
  Toggle as UnstyledToggle,
} from "@ui-sdk/react/toggle";
import type { ComponentProps } from "react";

type ToggleProps = Omit<ComponentProps<typeof UnstyledToggle>, "className">;

type ToggleIconProps = Omit<
  ComponentProps<typeof UnstyledToggleIcon>,
  "className"
>;

export function Toggle(props: ToggleProps) {
  return (
    <UnstyledToggle
      {...props}
      className="inline-flex h-control items-center gap-2 rounded-control px-3 text-label text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline focus-visible:outline-ring data-disabled:opacity-50 data-pressed:text-foreground"
    />
  );
}

export function ToggleIcon(props: ToggleIconProps) {
  return (
    <UnstyledToggleIcon
      {...props}
      className="size-4 fill-none stroke-current stroke-[1.5] in-data-pressed:fill-current"
    />
  );
}

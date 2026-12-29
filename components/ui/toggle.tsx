import { Toggle as UnstyledToggle } from "@ui-sdk/react/toggle";
import type { ComponentProps } from "react";

type ToggleProps = Omit<ComponentProps<typeof UnstyledToggle>, "className">;

export function Toggle(props: ToggleProps) {
  return (
    <UnstyledToggle
      {...props}
      className="inline-flex h-control items-center justify-center gap-2 rounded-control border border-border px-4 text-label font-medium hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring data-disabled:opacity-50 data-pressed:border-primary data-pressed:bg-primary data-pressed:text-primary-foreground"
    />
  );
}

import {
  PopoverClose as UnstyledPopoverClose,
  PopoverContent as UnstyledPopoverContent,
  PopoverTitle as UnstyledPopoverTitle,
  PopoverTrigger as UnstyledPopoverTrigger,
} from "@ui-sdk/react/popover";
import type { ComponentProps } from "react";
import { type ButtonLook, buttonClassName } from "./button-look";
import { SheetGrip } from "./sheet-grip";
import { surfaceClassName } from "./surface";

export { createPopoverController, Popover } from "@ui-sdk/react/popover";

type Unstyled<Part extends React.ElementType> = Omit<
  ComponentProps<Part>,
  "className"
>;

export function PopoverTrigger({
  variant,
  shape,
  ...props
}: Unstyled<typeof UnstyledPopoverTrigger> & ButtonLook) {
  return (
    <UnstyledPopoverTrigger
      {...props}
      className={buttonClassName({ variant, shape })}
    />
  );
}

export function PopoverContent<Payload>({
  children,
  ...props
}: Unstyled<typeof UnstyledPopoverContent<Payload>>) {
  return (
    <UnstyledPopoverContent<Payload>
      {...props}
      className={`${surfaceClassName} data-[presentation=popover]:w-80 data-[presentation=popover]:origin-(--transform-origin) data-[presentation=popover]:rounded-card data-[presentation=popover]:shadow-lg data-[presentation=popover]:transition-[opacity,scale] data-[presentation=popover]:duration-150 data-[presentation=popover]:data-ending-style:scale-95 data-[presentation=popover]:data-ending-style:opacity-0 data-[presentation=popover]:data-starting-style:scale-95 data-[presentation=popover]:data-starting-style:opacity-0`}
    >
      {(state) => (
        <>
          <SheetGrip />
          {typeof children === "function" ? children(state) : children}
        </>
      )}
    </UnstyledPopoverContent>
  );
}

export function PopoverTitle(props: Unstyled<typeof UnstyledPopoverTitle>) {
  return (
    <UnstyledPopoverTitle
      {...props}
      className="line-clamp-2 text-base font-semibold pointer-fine:text-sm"
    />
  );
}

export function PopoverAction(props: Unstyled<typeof UnstyledPopoverClose>) {
  return (
    <UnstyledPopoverClose
      {...props}
      className="flex h-control w-full items-center gap-3 rounded-control px-3 text-left text-base transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring pointer-fine:text-sm [&_svg]:size-5 [&_svg]:stroke-[1.5]"
    />
  );
}

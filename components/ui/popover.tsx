import {
  PopoverClose as UnstyledPopoverClose,
  PopoverContent as UnstyledPopoverContent,
  PopoverTitle as UnstyledPopoverTitle,
  PopoverTrigger as UnstyledPopoverTrigger,
} from "@ui-sdk/react/popover";
import { type ButtonLook, buttonClassName } from "./button-look";
import { SheetGrip } from "./sheet-grip";
import { surfaceClassName, surfaceHeadingClassName } from "./surface";
import type { Unstyled } from "./unstyled";

export { createPopoverController, Popover } from "@ui-sdk/react/popover";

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
      className={`${surfaceClassName} max-h-(--available-height) overflow-y-auto overscroll-contain data-[presentation=popover]:w-80 data-[presentation=popover]:origin-(--transform-origin) data-[presentation=popover]:rounded-card data-[presentation=popover]:shadow-lg data-[presentation=popover]:transition-[opacity,scale] data-[presentation=popover]:duration-150 data-[presentation=popover]:data-ending-style:scale-95 data-[presentation=popover]:data-ending-style:opacity-0 data-[presentation=popover]:data-starting-style:scale-95 data-[presentation=popover]:data-starting-style:opacity-0`}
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

export function PopoverHiddenTitle(
  props: Unstyled<typeof UnstyledPopoverTitle>,
) {
  return <UnstyledPopoverTitle {...props} className="sr-only" />;
}

export function PopoverHeading({ children }: { children: React.ReactNode }) {
  return <h3 className={surfaceHeadingClassName}>{children}</h3>;
}

export function PopoverClose({
  variant,
  shape,
  ...props
}: Unstyled<typeof UnstyledPopoverClose> & ButtonLook) {
  return (
    <UnstyledPopoverClose
      {...props}
      className={buttonClassName({ variant, shape })}
    />
  );
}

import {
  DialogBackdrop,
  DialogClose as UnstyledDialogClose,
  DialogContent as UnstyledDialogContent,
  DialogTitle as UnstyledDialogTitle,
  DialogTrigger as UnstyledDialogTrigger,
} from "@ui-sdk/react/dialog";
import type { ComponentProps } from "react";
import { type ButtonLook, buttonClassName } from "./button-look";
import { SheetGrip } from "./sheet-grip";
import { surfaceClassName } from "./surface";

export { createDialogController, Dialog } from "@ui-sdk/react/dialog";

type Unstyled<Part extends React.ElementType> = Omit<
  ComponentProps<Part>,
  "className"
>;

export function DialogTrigger({
  variant,
  shape,
  ...props
}: Unstyled<typeof UnstyledDialogTrigger> & ButtonLook) {
  return (
    <UnstyledDialogTrigger
      {...props}
      className={buttonClassName({ variant, shape })}
    />
  );
}

export function DialogContent<Payload>({
  children,
  ...props
}: Unstyled<typeof UnstyledDialogContent<Payload>>) {
  return (
    <>
      <DialogBackdrop className="bg-scrim transition-opacity duration-200 data-[presentation=dialog]:data-ending-style:opacity-0 data-[presentation=dialog]:data-starting-style:opacity-0" />
      <UnstyledDialogContent<Payload>
        {...props}
        className={`${surfaceClassName} h-[85dvh] flex-col open:flex data-open:flex data-[presentation=dialog]:inset-0 data-[presentation=dialog]:m-auto data-[presentation=dialog]:h-[min(44rem,85dvh)] data-[presentation=dialog]:w-full data-[presentation=dialog]:max-w-lg data-[presentation=dialog]:rounded-card data-[presentation=dialog]:shadow-lg data-[presentation=dialog]:transition-[opacity,scale] data-[presentation=dialog]:duration-200 data-[presentation=dialog]:data-ending-style:scale-95 data-[presentation=dialog]:data-ending-style:opacity-0 data-[presentation=dialog]:data-starting-style:scale-95 data-[presentation=dialog]:data-starting-style:opacity-0`}
      >
        {(state) => (
          <>
            <SheetGrip />
            {typeof children === "function" ? children(state) : children}
          </>
        )}
      </UnstyledDialogContent>
    </>
  );
}

export function DialogTitle(props: Unstyled<typeof UnstyledDialogTitle>) {
  return <UnstyledDialogTitle {...props} className="text-base font-semibold" />;
}

export function DialogClose({
  variant,
  shape,
  ...props
}: Unstyled<typeof UnstyledDialogClose> & ButtonLook) {
  return (
    <UnstyledDialogClose
      {...props}
      className={buttonClassName({ variant, shape })}
    />
  );
}

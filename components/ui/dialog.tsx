import {
  DialogBackdrop,
  DialogClose,
  DialogContent as BaseDialogContent,
  DialogDescription as BaseDialogDescription,
  DialogTitle as BaseDialogTitle,
} from "@ui-sdk/react/dialog";
import type { ComponentProps } from "react";
import { buttonStyles } from "./button";
import { XIcon } from "./icons";
import {
  backdropStyles,
  dialogDescriptionStyles,
  dialogStyles,
  dialogTitleStyles,
} from "./dialog-styles";

export { createDialogController, Dialog } from "@ui-sdk/react/dialog";

export function DialogContent<Payload>(
  props: ComponentProps<typeof BaseDialogContent<Payload>>,
) {
  return (
    <>
      <DialogBackdrop className={backdropStyles} />
      <BaseDialogContent<Payload> {...props} className={dialogStyles} />
    </>
  );
}

export function DialogTitle(props: ComponentProps<typeof BaseDialogTitle>) {
  return <BaseDialogTitle {...props} className={dialogTitleStyles} />;
}

export function DialogDescription(
  props: ComponentProps<typeof BaseDialogDescription>,
) {
  return (
    <BaseDialogDescription {...props} className={dialogDescriptionStyles} />
  );
}

export function DialogCancel() {
  return (
    <DialogClose className={buttonStyles("secondary")}>Cancel</DialogClose>
  );
}

export function DialogCloseIcon() {
  return (
    <DialogClose
      aria-label="Close"
      className={`${buttonStyles("ghost", "icon")} absolute top-3 right-3`}
    >
      <XIcon />
    </DialogClose>
  );
}

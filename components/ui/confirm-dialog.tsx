import {
  AlertDialog,
  AlertDialogBackdrop,
  AlertDialogClose,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
  type createConfirm,
} from "@ui-sdk/react/alert-dialog";
import { buttonStyles } from "./button";
import {
  backdropStyles,
  dialogDescriptionStyles,
  dialogStyles,
  dialogTitleStyles,
} from "./dialog-styles";

export { createConfirm } from "@ui-sdk/react/alert-dialog";

export interface ConfirmQuestion {
  title: string;
  description: string;
  confirmLabel: string;
}

type Confirm = ReturnType<typeof createConfirm<ConfirmQuestion>>;

export function ConfirmDialog({ confirm }: { confirm: Confirm }) {
  return (
    <AlertDialog controller={confirm.controller}>
      <AlertDialogBackdrop className={backdropStyles} />
      <AlertDialogContent<ConfirmQuestion> className={dialogStyles}>
        {({ payload }) => (
          <>
            <AlertDialogTitle className={dialogTitleStyles}>
              {payload?.title}
            </AlertDialogTitle>
            <AlertDialogDescription className={dialogDescriptionStyles}>
              {payload?.description}
            </AlertDialogDescription>
            <div className="mt-6 flex justify-end gap-2">
              <AlertDialogClose className={buttonStyles("secondary")}>
                Cancel
              </AlertDialogClose>
              <AlertDialogClose
                value="confirm"
                className={buttonStyles("destructive")}
                data-agent-confirm={payload?.description}
              >
                {payload?.confirmLabel}
              </AlertDialogClose>
            </div>
          </>
        )}
      </AlertDialogContent>
    </AlertDialog>
  );
}

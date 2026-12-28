"use client";

import {
  AlertDialog,
  AlertDialogBackdrop,
  AlertDialogClose,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
  confirm,
  type ConfirmOptions,
} from "@ui-sdk/react/alert-dialog";

export function ConfirmDialog() {
  return (
    <AlertDialog controller={confirm.controller}>
      <AlertDialogBackdrop />
      <AlertDialogContent<ConfirmOptions>>
        {({ payload }) => (
          <>
            <AlertDialogTitle className="font-display text-3xl leading-none">
              {payload?.title}
            </AlertDialogTitle>
            <AlertDialogDescription>
              {payload?.description}
            </AlertDialogDescription>
            <div className="flex justify-end gap-2">
              <AlertDialogClose>{payload?.cancelLabel}</AlertDialogClose>
              <AlertDialogClose value="confirm" data-variant="solid">
                {payload?.confirmLabel}
              </AlertDialogClose>
            </div>
          </>
        )}
      </AlertDialogContent>
    </AlertDialog>
  );
}

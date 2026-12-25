"use client";

import {
  Toast,
  ToastAction,
  ToastClose,
  ToastDescription,
  ToastRegion,
  ToastTitle,
} from "@ui-sdk/react/toast";
import { buttonStyles } from "./button";
import { XIcon } from "./icons";
import { focusRing } from "./styles";

export { toast } from "@ui-sdk/react/toast";

export function Toaster() {
  return (
    <ToastRegion
      expanded
      className="fixed inset-x-4 top-auto bottom-4 *:data-[slot=toast-list]:flex *:data-[slot=toast-list]:flex-col-reverse *:data-[slot=toast-list]:gap-2 sm:left-auto sm:w-96"
    >
      {(item) => (
        <Toast
          className={`flex items-center gap-2 rounded-panel border border-border bg-surface p-3 pl-4 text-foreground shadow-lg transition duration-200 data-ending-style:opacity-0 data-starting-style:translate-y-4 data-starting-style:opacity-0 motion-reduce:transition-none ${focusRing}`}
        >
          <div className="min-w-0 flex-1 text-sm">
            <ToastTitle className="font-medium" />
            <ToastDescription className="text-muted-foreground" />
          </div>
          {item.action && <ToastAction className={buttonStyles("secondary")} />}
          <ToastClose
            aria-label="Dismiss"
            className={buttonStyles("ghost", "icon")}
          >
            <XIcon />
          </ToastClose>
        </Toast>
      )}
    </ToastRegion>
  );
}

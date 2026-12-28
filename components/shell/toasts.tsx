"use client";

import {
  Toast,
  ToastAction,
  ToastDescription,
  ToastRegion,
  ToastTitle,
} from "@ui-sdk/react/toast";
import { toast } from "@/components/shell/toaster";

export function Toasts() {
  return (
    <ToastRegion
      toaster={toast}
      align="center"
      className="max-md:mb-[calc(5rem+env(safe-area-inset-bottom))]"
    >
      {() => (
        <Toast className="flex flex-nowrap items-center justify-between gap-4 rounded-xl border-0 bg-primary p-4 text-primary-foreground">
          <div className="min-w-0">
            <ToastTitle className="text-sm font-semibold" />
            <ToastDescription className="truncate text-sm text-primary-foreground/75" />
          </div>
          <ToastAction className="h-9 shrink-0 border-primary-foreground/40 bg-transparent text-primary-foreground hover:bg-primary-foreground/15" />
        </Toast>
      )}
    </ToastRegion>
  );
}

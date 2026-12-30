"use client";

import {
  Toast,
  ToastAction,
  ToastDescription,
  ToastRegion,
  ToastTitle,
} from "@ui-sdk/react/toast";
import { buttonClassName } from "./button-look";

export function Toaster() {
  return (
    <ToastRegion
      align="center"
      maxVisible={1}
      className="mx-auto mb-[calc(5rem+env(safe-area-inset-bottom))] h-(--toast-front-height) w-[calc(100vw-1.5rem)] max-w-md [view-transition-name:toasts] xl:mb-6"
    >
      {() => (
        <Toast className="absolute inset-x-0 bottom-0 flex translate-x-(--toast-swipe-x) translate-y-(--toast-swipe-y) items-center gap-1 rounded-card bg-popover p-2 pl-4 shadow-lg transition-[opacity,translate] duration-300 select-none data-ending-style:opacity-0 data-starting-style:translate-y-4 data-starting-style:opacity-0 data-swiping:transition-none">
          <div className="min-w-0 flex-1 py-1">
            <ToastTitle className="text-sm font-medium" />
            <ToastDescription className="truncate text-sm text-muted-foreground" />
          </div>
          <ToastAction className={buttonClassName({ variant: "primary" })} />
        </Toast>
      )}
    </ToastRegion>
  );
}

"use client";

import {
  Drawer,
  DrawerBackdrop,
  DrawerClose,
  DrawerContent,
  type createDrawerController,
} from "@ui-sdk/react/drawer";
import { X } from "lucide-react";
import type { ReactNode } from "react";
import { clearToastsOnPhone } from "@/components/shell/toaster";
import { useMediaQuery } from "@/components/shell/use-media-query";

export function Sheet<Request>({
  controller,
  children,
}: {
  controller: ReturnType<typeof createDrawerController<Request>>;
  children: (request: Request) => ReactNode;
}) {
  const isWide = useMediaQuery("(min-width: 48rem)");
  return (
    <Drawer
      controller={controller}
      onOpenChange={clearToastsOnPhone}
      side={isWide ? "right" : "bottom"}
    >
      <DrawerBackdrop />
      <DrawerContent<Request> className="gap-4 border-0 p-0 data-[side=bottom]:h-[calc(100dvh-3rem)] data-[side=bottom]:max-h-none data-[side=bottom]:rounded-t-3xl data-[side=right]:w-md">
        {({ payload }) => (
          <>
            <div
              aria-hidden="true"
              className="absolute top-2 left-1/2 h-1 w-10 -translate-x-1/2 rounded-full bg-border md:hidden"
            />
            <DrawerClose
              aria-label="Close"
              className="absolute top-4 right-4 z-10 rounded-full border-0 bg-muted"
            >
              <X aria-hidden="true" />
            </DrawerClose>
            {payload === undefined ? null : children(payload)}
          </>
        )}
      </DrawerContent>
    </Drawer>
  );
}

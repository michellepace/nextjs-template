"use client";

import { OverlayHost } from "@ui-sdk/react/overlays";
import {
  createContext,
  use,
  useReducer,
  type Dispatch,
  type ReactNode,
} from "react";
import { ConfirmDialog } from "@/components/confirm-dialog";
import {
  openingShift,
  shiftReducer,
  type Shift,
  type ShiftAction,
} from "@/lib/hospital/shift";

const ShiftContext = createContext<
  { shift: Shift; dispatch: Dispatch<ShiftAction> } | undefined
>(undefined);

export function ShiftProvider({ children }: { children: ReactNode }) {
  const [shift, dispatch] = useReducer(shiftReducer, openingShift);
  return (
    <ShiftContext value={{ shift, dispatch }}>
      {children}
      <ConfirmDialog />
      <OverlayHost
        toast={{
          side: "bottom",
          align: "end",
          className: "mb-24 md:mb-4 **:data-[type=warning]:bg-watch-soft",
        }}
      />
    </ShiftContext>
  );
}

export function useShift() {
  const context = use(ShiftContext);
  if (!context) throw new Error("useShift needs a ShiftProvider above it");
  return context;
}

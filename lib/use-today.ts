import { todayDate } from "@ui-sdk/core/date";
import { useSyncExternalStore } from "react";
import type { Day } from "./week";

export function useToday(): Day | null {
  return useSyncExternalStore(subscribeToPageReturn, todayDate, () => null);
}

export function subscribeToPageReturn(onReturn: () => void): () => void {
  document.addEventListener("visibilitychange", onReturn);
  return () => {
    document.removeEventListener("visibilitychange", onReturn);
  };
}

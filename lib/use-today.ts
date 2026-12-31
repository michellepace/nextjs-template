import { todayDate } from "@ui-sdk/core/date";
import { useSyncExternalStore } from "react";
import type { Day } from "./week";

const MILLISECONDS_BETWEEN_CHECKS = 60_000;

export function useToday(): Day | null {
  return useSyncExternalStore(subscribeToDayChange, todayDate, () => null);
}

function subscribeToDayChange(onChange: () => void): () => void {
  const stopWatchingReturns = subscribeToPageReturn(onChange);
  const regularCheck = setInterval(onChange, MILLISECONDS_BETWEEN_CHECKS);
  return () => {
    clearInterval(regularCheck);
    stopWatchingReturns();
  };
}

export function subscribeToPageReturn(onReturn: () => void): () => void {
  document.addEventListener("visibilitychange", onReturn);
  return () => {
    document.removeEventListener("visibilitychange", onReturn);
  };
}

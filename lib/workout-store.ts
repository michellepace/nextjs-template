"use client";

import { useSyncExternalStore } from "react";
import { isoDateOf } from "@/lib/dates";
import { mockWorkoutData } from "@/lib/mock-data";
import { isWorkoutData, type WorkoutData } from "@/lib/workouts";

export interface WorkoutStore {
  today: string;
  data: WorkoutData;
}

const storageKey = "pressplay";
const listeners = new Set<() => void>();
let store: WorkoutStore | null = null;

function savedData(): WorkoutData | null {
  try {
    const saved: unknown = JSON.parse(
      localStorage.getItem(storageKey) ?? "null",
    );
    return isWorkoutData(saved) ? saved : null;
  } catch {
    return null;
  }
}

function currentStore(): WorkoutStore {
  if (!store) {
    const today = isoDateOf(new Date());
    store = { today, data: savedData() ?? mockWorkoutData(today) };
  }
  return store;
}

function publish(next: WorkoutStore) {
  store = next;
  for (const listener of listeners) listener();
}

function refreshToday() {
  const today = isoDateOf(new Date());
  if (document.visibilityState === "visible" && today !== currentStore().today)
    publish({ ...currentStore(), today });
}

function followOtherTabs({ key }: StorageEvent) {
  if (key !== storageKey && key !== null) return;
  const { today } = currentStore();
  publish({ today, data: savedData() ?? mockWorkoutData(today) });
}

function subscribe(listener: () => void) {
  if (listeners.size === 0) {
    document.addEventListener("visibilitychange", refreshToday);
    addEventListener("storage", followOtherTabs);
  }
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) {
      document.removeEventListener("visibilitychange", refreshToday);
      removeEventListener("storage", followOtherTabs);
    }
  };
}

export function useWorkoutStore(): WorkoutStore | null {
  return useSyncExternalStore(subscribe, currentStore, () => null);
}

export function readWorkoutData(): WorkoutData {
  return currentStore().data;
}

export function updateWorkoutData(
  change: (data: WorkoutData) => WorkoutData,
): void {
  const data = change(savedData() ?? currentStore().data);
  localStorage.setItem(storageKey, JSON.stringify(data));
  publish({ ...currentStore(), data });
}

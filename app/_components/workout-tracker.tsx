"use client";

import { useRef, useState } from "react";
import { createDialogController } from "@/components/ui/dialog";
import { Tabs, TabsList, TabsPanel, TabsTab } from "@/components/ui/tabs";
import { toast, Toaster } from "@/components/ui/toaster";
import { formatDay } from "@/lib/dates";
import type { ScheduleDetails, ScheduledWorkout } from "@/lib/workouts";
import { Library } from "./library";
import { MyWeek } from "./my-week";
import { ScheduleDialog, type ScheduleTarget } from "./schedule-dialog";

export function WorkoutTracker() {
  const libraryTab = useRef<HTMLButtonElement>(null);
  const [tab, setTab] = useState<string | null>("library");
  const [scheduled, setScheduled] = useState<ScheduledWorkout[]>([]);
  const [scheduleDialog] = useState(() =>
    createDialogController<ScheduleTarget>(),
  );

  function save(
    { workout, existing }: ScheduleTarget,
    details: ScheduleDetails,
  ) {
    if (existing) {
      setScheduled((items) =>
        items.map((item) =>
          item.id === existing.id ? { ...item, ...details } : item,
        ),
      );
    } else {
      const id = crypto.randomUUID();
      setScheduled((items) => [
        ...items,
        { ...details, id, workout, done: false },
      ]);
    }
    toast(existing ? "Workout rescheduled" : "Workout scheduled", {
      description: `${workout.title}. ${formatDay(details.date, new Date())}, ${details.time}.`,
    });
  }

  function setDone(id: string, done: boolean) {
    setScheduled((items) =>
      items.map((item) => (item.id === id ? { ...item, done } : item)),
    );
  }

  function remove(removed: ScheduledWorkout) {
    setScheduled((items) => items.filter((item) => item.id !== removed.id));
    toast("Workout removed", {
      description: removed.workout.title,
      duration: 10_000,
      action: {
        label: "Undo",
        onAction: () => setScheduled((items) => [...items, removed]),
      },
    });
  }

  return (
    <>
      <Tabs value={tab} onValueChange={(next) => setTab(next)}>
        <TabsList aria-label="Views">
          <TabsTab ref={libraryTab} value="library">
            Library
          </TabsTab>
          <TabsTab value="week">
            My week{scheduled.length > 0 && ` (${String(scheduled.length)})`}
          </TabsTab>
        </TabsList>
        <TabsPanel value="library" keepMounted>
          <Library scheduleDialog={scheduleDialog} />
        </TabsPanel>
        <TabsPanel value="week">
          <MyWeek
            scheduled={scheduled}
            onDoneChange={setDone}
            onReschedule={(item) => {
              void scheduleDialog.open({
                payload: { workout: item.workout, existing: item },
              });
            }}
            onRemove={remove}
            onBrowse={() => {
              setTab("library");
              libraryTab.current?.focus();
            }}
          />
        </TabsPanel>
      </Tabs>
      <ScheduleDialog controller={scheduleDialog} onSave={save} />
      <Toaster />
    </>
  );
}

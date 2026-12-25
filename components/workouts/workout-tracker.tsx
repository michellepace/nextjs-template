"use client";

import { startOfToday } from "date-fns";
import { useState } from "react";
import { flushSync } from "react-dom";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "@/components/ui/toast";
import { LibraryTab } from "@/components/workouts/library-tab";
import { ScheduleForm } from "@/components/workouts/schedule-form";
import { menuButtonId } from "@/components/workouts/scheduled-row";
import { WeekTab } from "@/components/workouts/week-tab";
import {
  formatDay,
  type ScheduleDetails,
  type ScheduledWorkout,
} from "@/lib/schedule";
import type { Workout } from "@/lib/workouts";

interface Scheduling {
  workout: Workout;
  /** Set when rescheduling an existing entry */
  entry?: ScheduledWorkout;
  today: Date;
}

export function WorkoutTracker() {
  const [tab, setTab] = useState("library");
  const [entries, setEntries] = useState<ScheduledWorkout[]>([]);
  const [scheduling, setScheduling] = useState<Scheduling | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  function openSchedule(workout: Workout, entry?: ScheduledWorkout) {
    setScheduling({ workout, entry, today: startOfToday() });
    setDialogOpen(true);
  }

  function saveSchedule(details: ScheduleDetails) {
    if (!scheduling) return;
    const { workout, entry } = scheduling;
    if (entry) {
      updateEntry(entry.id, details);
    } else {
      const id = crypto.randomUUID();
      setEntries((current) => [
        ...current,
        { ...details, id, workout, done: false },
      ]);
    }
    setDialogOpen(false);
    toast.add({
      type: "success",
      title: entry ? "Workout moved" : "Workout scheduled",
      description: `${workout.title}, ${formatDay(details.date)}`,
    });
  }

  function updateEntry(id: string, changes: Partial<ScheduledWorkout>) {
    setEntries((current) =>
      current.map((entry) =>
        entry.id === id ? { ...entry, ...changes } : entry,
      ),
    );
  }

  function removeEntry(removed: ScheduledWorkout) {
    setEntries((current) => current.filter((entry) => entry.id !== removed.id));
    const toastId = toast.add({
      title: "Workout removed",
      description: removed.workout.title,
      timeout: 10_000,
      actionProps: {
        children: "Undo",
        onClick: () => {
          // Render the row now, so focus can go to it before the toast closes
          flushSync(() => setEntries((current) => [...current, removed]));
          document.getElementById(menuButtonId(removed.id))?.focus();
          toast.close(toastId);
        },
      },
    });
  }

  const rescheduledId = scheduling?.entry?.id;

  return (
    <>
      <Tabs value={tab} onValueChange={setTab} className="gap-6">
        <TabsList>
          <TabsTrigger value="library">Library</TabsTrigger>
          <TabsTrigger value="week">
            My week {entries.length > 0 && <Badge>{entries.length}</Badge>}
          </TabsTrigger>
        </TabsList>
        <TabsContent value="library" keepMounted>
          <LibraryTab onSchedule={(workout) => openSchedule(workout)} />
        </TabsContent>
        <TabsContent value="week">
          <WeekTab
            entries={entries}
            onDoneChange={(id, done) => updateEntry(id, { done })}
            onReschedule={(entry) => openSchedule(entry.workout, entry)}
            onRemove={removeEntry}
            onBrowse={() => setTab("library")}
          />
        </TabsContent>
      </Tabs>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent
          finalFocus={() =>
            // A rescheduled row can move to another day, which replaces its button
            rescheduledId
              ? document.getElementById(menuButtonId(rescheduledId))
              : true
          }
        >
          {scheduling && (
            <>
              <DialogHeader>
                <DialogTitle>
                  {scheduling.entry ? "Reschedule workout" : "Schedule workout"}
                </DialogTitle>
                <DialogDescription>
                  {scheduling.workout.title}
                </DialogDescription>
              </DialogHeader>
              <ScheduleForm
                today={scheduling.today}
                initial={scheduling.entry}
                submitLabel={scheduling.entry ? "Save changes" : "Schedule"}
                onSubmit={saveSchedule}
              />
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}

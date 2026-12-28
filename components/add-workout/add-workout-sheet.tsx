"use client";

import { DrawerTitle } from "@ui-sdk/react/drawer";
import { Tabs, TabsList, TabsPanel, TabsTab } from "@ui-sdk/react/tabs";
import { useState } from "react";
import { addWorkoutDrawer } from "@/components/add-workout/add-workout-controller";
import { LibraryTab } from "@/components/add-workout/library-tab";
import { LinkTab } from "@/components/add-workout/link-tab";
import { Sheet } from "@/components/shell/sheet";
import { useWorkoutStore } from "@/lib/workout-store";
import { libraryWorkouts } from "@/lib/workouts";

const panelClass =
  "flex min-h-0 flex-1 flex-col [&:not([hidden])]:pt-4 [&[hidden]]:hidden";

export function AddWorkoutSheet() {
  return (
    <Sheet controller={addWorkoutDrawer}>
      {({ date }) => <AddWorkoutPanel initialDate={date} />}
    </Sheet>
  );
}

function AddWorkoutPanel({ initialDate }: { initialDate: string | null }) {
  const store = useWorkoutStore();
  const [date, setDate] = useState(initialDate);
  if (!store) return null;
  const library = libraryWorkouts(store.data);
  const close = () => {
    addWorkoutDrawer.close();
  };
  return (
    <>
      <DrawerTitle className="px-5 pt-6 text-xl font-extrabold font-stretch-125%">
        Add a workout
      </DrawerTitle>
      <Tabs
        defaultValue={initialDate ? "library" : "link"}
        className="min-h-0 flex-1"
      >
        <TabsList aria-label="Where to add from" className="px-5">
          <TabsTab value="library">Your library</TabsTab>
          <TabsTab value="link">YouTube link</TabsTab>
        </TabsList>
        <TabsPanel value="library" className={panelClass}>
          <LibraryTab
            workouts={library}
            date={date ?? store.today}
            onDateChange={setDate}
            today={store.today}
            onAdded={close}
          />
        </TabsPanel>
        <TabsPanel value="link" className={panelClass}>
          <LinkTab
            workouts={store.data.workouts}
            date={date}
            onDateChange={setDate}
            today={store.today}
            onAdded={close}
          />
        </TabsPanel>
      </Tabs>
    </>
  );
}

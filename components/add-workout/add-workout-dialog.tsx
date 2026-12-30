import { useState } from "react";
import {
  createDialogController,
  Dialog,
  DialogContent,
} from "@/components/ui/dialog";
import type { Library } from "@/lib/library-store";
import type { Plan } from "@/lib/plan";
import type { Day } from "@/lib/week";
import { AddWorkoutPanel } from "./add-workout-panel";

export const addWorkoutDialog = createDialogController<Day>();

interface AddWorkoutDialogProps {
  plan: Plan;
  library: Library;
  today: Day;
}

export function AddWorkoutDialog(props: AddWorkoutDialogProps) {
  const [visit, setVisit] = useState(0);

  return (
    <Dialog
      controller={addWorkoutDialog}
      presentation="auto"
      onOpenChange={(open) => {
        if (open) setVisit((previous) => previous + 1);
      }}
    >
      <DialogContent<Day> initialFocus="content">
        {({ payload: requestedDay }) => (
          <AddWorkoutPanel
            key={visit}
            initialDay={requestedDay ?? props.today}
            {...props}
          />
        )}
      </DialogContent>
    </Dialog>
  );
}

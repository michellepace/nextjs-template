"use client";

import {
  AlertDialog,
  AlertDialogBackdrop,
  AlertDialogClose,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
  createConfirm,
} from "@ui-sdk/react/alert-dialog";
import {
  Menu,
  MenuContent,
  MenuGroupLabel,
  MenuItem,
  MenuItemIcon,
  MenuItemIndicator,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
  MenuTrigger,
} from "@ui-sdk/react/menu";
import { Ellipsis, Trash2 } from "lucide-react";
import {
  removeWorkout,
  setWorkoutType,
} from "@/components/workout/library-actions";
import { clearToastsOnPhone } from "@/components/shell/toaster";
import { TypeLabel } from "@/components/workout/type-label";
import { isWorkoutType, workoutTypes } from "@/lib/workout-types";
import type { Workout } from "@/lib/workouts";

const confirmRemoval = createConfirm<Workout>();

export function RemovalDialog() {
  return (
    <AlertDialog controller={confirmRemoval.controller}>
      <AlertDialogBackdrop />
      <AlertDialogContent<Workout> className="w-[calc(100vw-2rem)] max-w-sm gap-4 rounded-2xl border-0">
        {({ payload }) => (
          <>
            <AlertDialogTitle className="text-lg font-bold">
              Remove from your library?
            </AlertDialogTitle>
            <AlertDialogDescription>
              “{payload?.title}” leaves your library and any day it’s still
              planned for. Days you finished it stay in your progress.
            </AlertDialogDescription>
            <div className="flex justify-end gap-2">
              <AlertDialogClose>Keep it</AlertDialogClose>
              <AlertDialogClose value="confirm" data-variant="destructive">
                Remove
              </AlertDialogClose>
            </div>
          </>
        )}
      </AlertDialogContent>
    </AlertDialog>
  );
}

export function WorkoutMenu({
  workout,
  className = "",
}: {
  workout: Workout;
  className?: string;
}) {
  async function askToRemove() {
    if (await confirmRemoval(workout)) removeWorkout(workout);
  }

  return (
    <Menu
      presentation="auto"
      onOpenChange={clearToastsOnPhone}
      onAction={(action) => {
        if (action === "remove") void askToRemove();
      }}
    >
      <MenuTrigger
        aria-label={`Options for ${workout.title}`}
        className={`border-0 text-muted-foreground hover:text-foreground ${className}`}
      >
        <Ellipsis aria-hidden="true" />
      </MenuTrigger>
      <MenuContent align="end" className="min-w-56">
        <MenuRadioGroup
          value={workout.type}
          onValueChange={(value) => {
            if (isWorkoutType(value)) setWorkoutType(workout, value);
          }}
        >
          <MenuGroupLabel>Workout type</MenuGroupLabel>
          {workoutTypes.map(({ id }) => (
            <MenuRadioItem key={id} value={id} closeOnSelect>
              <span className="flex-1">
                <TypeLabel type={id} />
              </span>
              <MenuItemIndicator />
            </MenuRadioItem>
          ))}
        </MenuRadioGroup>
        <MenuSeparator />
        <MenuItem value="remove" data-destructive="">
          <MenuItemIcon>
            <Trash2 aria-hidden="true" />
          </MenuItemIcon>
          Remove from library…
        </MenuItem>
      </MenuContent>
    </Menu>
  );
}

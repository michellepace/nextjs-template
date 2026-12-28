import { createDrawerController } from "@ui-sdk/react/drawer";

export type ScheduleRequest =
  | { kind: "schedule"; workoutId: string }
  | { kind: "move"; workoutId: string; sessionId: string };

export const scheduleDrawer = createDrawerController<ScheduleRequest>();

import { createDrawerController } from "@ui-sdk/react/drawer";

export interface AddWorkoutRequest {
  date: string | null;
}

export const addWorkoutDrawer = createDrawerController<AddWorkoutRequest>();

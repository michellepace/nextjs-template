"use client";

import { createParts } from "@ui-sdk/react/primitive";
import { planBoard } from "./plan-board-primitive";

export const {
  Root: PlanBoard,
  Day: PlanBoardDay,
  ChartDay: PlanBoardChartDay,
  Workout: PlanBoardWorkout,
  Handle: PlanBoardHandle,
} = createParts(planBoard, {
  root: "div",
  day: "ul",
  "chart-day": "li",
  workout: "li",
  handle: "button",
});

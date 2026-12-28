"use client";

import { createParts } from "@ui-sdk/react/primitive";
import { weekBoard } from "@/components/week-board/week-board";

export const {
  Root: WeekBoard,
  Day: WeekBoardDay,
  Item: WeekBoardItem,
  Handle: WeekBoardHandle,
} = createParts(weekBoard, {
  root: "div",
  day: "ul",
  item: "li",
  handle: "button",
});

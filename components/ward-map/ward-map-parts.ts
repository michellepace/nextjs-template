"use client";

import { createParts } from "@ui-sdk/react/primitive";
import { wardMap } from "@/components/ward-map/ward-map";

export const {
  Root: WardMapRoot,
  Row: WardMapRow,
  Rowheader: WardMapWing,
  Bed: WardMapBed,
  Patient: WardMapPatient,
} = createParts(wardMap, {
  root: "div",
  row: "div",
  rowheader: "div",
  bed: "div",
  patient: "div",
});

"use client";

import { Move } from "lucide-react";
import { Button } from "@ui-sdk/react/button";
import {
  Drawer,
  DrawerBackdrop,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerTitle,
} from "@ui-sdk/react/drawer";
import Link from "next/link";
import { ConditionBadge } from "@/components/condition-badge";
import { MonsterFace } from "@/components/monster-face";
import { VitalMeters } from "@/components/vital-meters";
import type { Patient } from "@/lib/hospital/patients";
import { findBed, speciesNames } from "@/lib/hospital/ward";

export function PatientDrawer({
  patient,
  open,
  side,
  onClose,
  onMove,
}: {
  patient: Patient | undefined;
  open: boolean;
  side: "bottom" | "right";
  onClose: () => void;
  onMove: () => void;
}) {
  return (
    <Drawer
      side={side}
      open={open && patient !== undefined}
      onOpenChange={(next) => {
        if (!next) onClose();
      }}
    >
      <DrawerBackdrop />
      <DrawerContent className="data-[side=right]:w-96">
        {patient && (
          <>
            <div className="flex items-start gap-4">
              <MonsterFace
                species={patient.species}
                className="size-20 shrink-0"
              />
              <div>
                <DrawerTitle className="font-display text-3xl leading-tight">
                  {patient.name}
                </DrawerTitle>
                <p className="mb-2 text-muted-foreground">
                  {speciesNames[patient.species]}, {patient.age} years,{" "}
                  {findBed(patient.bedId)?.name ?? "no bed"}
                </p>
                <ConditionBadge condition={patient.condition} />
              </div>
            </div>
            <DrawerDescription className="text-lg text-foreground">
              {patient.complaint}
            </DrawerDescription>
            <VitalMeters vitals={patient.vitals} />
            <div className="grid grid-cols-2 gap-2">
              <Button
                data-variant="solid"
                className="no-underline"
                render={<Link href={`/patients/${patient.id}`} />}
              >
                Open chart
              </Button>
              <Button onClick={onMove}>
                <Move aria-hidden="true" className="size-4" />
                Move bed
              </Button>
              <DrawerClose className="col-span-2">Close</DrawerClose>
            </div>
          </>
        )}
      </DrawerContent>
    </Drawer>
  );
}

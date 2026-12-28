"use client";

import { matchesSheet } from "@ui-sdk/core";
import { Button } from "@ui-sdk/react/button";
import { useLayoutEffect, useState } from "react";
import { PageHeading } from "@/components/page-heading";
import { useShift } from "@/components/shift-provider";
import { PatientDrawer } from "@/components/ward/patient-drawer";
import { WardBeds } from "@/components/ward/ward-beds";
import { findPatient } from "@/lib/hospital/shift";
import { beds } from "@/lib/hospital/ward";

export function WardScreen() {
  const { shift } = useShift();
  const [lifted, setLifted] = useState<string | null>(null);
  const [refused, setRefused] = useState("");
  const [selected, setSelected] = useState("");
  const [drawer, setDrawer] = useState<"bottom" | "right" | null>(null);
  const liftedPatient = findPatient(shift, lifted);
  const critical = shift.patients.filter(
    ({ condition }) => condition === "critical",
  ).length;

  useLayoutEffect(
    () => () => {
      setDrawer(null);
      setLifted(null);
      setRefused("");
    },
    [],
  );

  function changeLifted(patientId: string | null) {
    setLifted(patientId);
    if (patientId !== null) setRefused("");
  }

  return (
    <>
      <PageHeading title="The ward">
        {shift.patients.length} of {beds.length} beds taken, {critical}{" "}
        critical.
      </PageHeading>
      <div className="sticky top-0 z-10 mb-3 flex min-h-14 items-center justify-between gap-3 bg-background py-1.5">
        <p>
          {liftedPatient && <strong>Moving {liftedPatient.name}. </strong>}
          {refused ? (
            <span className="font-semibold text-critical">{refused}</span>
          ) : liftedPatient ? (
            "Pick a bed. Crossed beds won't suit."
          ) : (
            <span className="text-muted-foreground">
              Press a patient for details. Drag them, or press Space, to move
              beds.
            </span>
          )}
        </p>
        {liftedPatient && (
          <Button
            onClick={() => {
              setLifted(null);
              setRefused("");
            }}
          >
            Cancel
          </Button>
        )}
      </div>
      <WardBeds
        lifted={lifted}
        onLiftedChange={changeLifted}
        onRefused={setRefused}
        onOpenPatient={(patientId) => {
          setSelected(patientId);
          setDrawer(matchesSheet() ? "bottom" : "right");
        }}
      />
      <PatientDrawer
        patient={findPatient(shift, selected)}
        open={drawer !== null}
        side={drawer ?? "right"}
        onClose={() => setDrawer(null)}
        onMove={() => {
          setDrawer(null);
          changeLifted(selected);
        }}
      />
    </>
  );
}

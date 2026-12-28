"use client";

import { X } from "lucide-react";
import type { CSSProperties } from "react";
import { MonsterFace } from "@/components/monster-face";
import { useShift } from "@/components/shift-provider";
import {
  WardMapBed,
  WardMapPatient,
  WardMapRoot,
  WardMapRow,
  WardMapWing,
} from "@/components/ward-map/ward-map-parts";
import {
  conditionNames,
  type Condition,
  type Patient,
} from "@/lib/hospital/patients";
import { findPatient, placementOf } from "@/lib/hospital/shift";
import {
  bedRefusal,
  beds,
  bedsPerWing,
  findBed,
  speciesNames,
  wings,
  type WingId,
} from "@/lib/hospital/ward";

const wingTones: Record<WingId, string> = {
  belfry: "bg-wing-belfry",
  gallery: "bg-wing-gallery",
  crypt: "bg-wing-crypt",
  lagoon: "bg-wing-lagoon",
  sunroom: "bg-wing-sunroom",
};

const conditionDots: Record<Condition, string> = {
  stable: "bg-stable",
  watch: "bg-moon",
  critical: "bg-critical",
};

function bedLabel(bedName: string, patient: Patient | undefined): string {
  return patient
    ? `${bedName}: ${patient.name}, ${speciesNames[patient.species]}, ${conditionNames[patient.condition]}`
    : `${bedName}: empty`;
}

function shortName(name: string): string {
  return name.replace(/^(Count|Old) /, "").split(" ")[0] ?? name;
}

function auraStyle(patient: Patient): CSSProperties {
  return { backgroundColor: patient.aura };
}

export function WardBeds({
  lifted,
  onLiftedChange,
  onOpenPatient,
  onRefused,
}: {
  lifted: string | null;
  onLiftedChange: (patientId: string | null) => void;
  onOpenPatient: (patientId: string) => void;
  onRefused: (message: string) => void;
}) {
  const { shift, dispatch } = useShift();
  const placement = placementOf(shift.patients);

  return (
    <WardMapRoot
      aria-label="Beds"
      rows={wings.length}
      cols={bedsPerWing}
      value={placement}
      onValueChange={(next) => {
        dispatch({ type: "placementChanged", placement: next });
        onRefused("");
      }}
      lifted={lifted}
      onLiftedChange={onLiftedChange}
      onOpenPatient={onOpenPatient}
      onRefused={onRefused}
      refusal={(patientId, bedId) => {
        const patient = findPatient(shift, patientId);
        return patient && bedRefusal(patient.species, bedId);
      }}
      patientLabel={(patientId) =>
        findPatient(shift, patientId)?.name ?? patientId
      }
      bedLabel={(bedId) => findBed(bedId)?.name ?? bedId}
      className="group/map grid gap-2"
    >
      {wings.map((wing) => (
        <WardMapRow
          key={wing.id}
          id={wing.id}
          className={`grid grid-cols-4 gap-2 rounded-2xl p-2 md:grid-cols-[8.5rem_repeat(4,1fr)] md:p-2.5 ${wingTones[wing.id]}`}
        >
          <WardMapWing
            id={wing.id}
            className="col-span-4 flex items-baseline justify-between gap-2 px-1 md:col-span-1 md:flex-col md:justify-center md:gap-0"
          >
            <span className="font-display text-2xl leading-none font-semibold">
              {wing.name}
            </span>
            <span className="text-sm">{wing.climate}</span>
          </WardMapWing>
          {beds
            .filter((bed) => bed.wing.id === wing.id)
            .map((bed) => {
              const patient = findPatient(shift, placement[bed.id] ?? "");
              return (
                <WardMapBed
                  key={bed.id}
                  id={bed.id}
                  row={bed.row}
                  col={bed.col}
                  aria-label={bedLabel(bed.name, patient)}
                  className="group/bed relative flex h-26 cursor-pointer flex-col overflow-hidden rounded-t-2xl rounded-b-md border-2 border-foreground/25 bg-surface/60 shadow-bed outline-offset-2 transition-[background-color,opacity] focus-visible:outline-4 focus-visible:outline-ring data-lifted:opacity-50 data-occupied:border-foreground/60 data-occupied:bg-surface data-over:border-foreground data-over:bg-moon data-refused:cursor-not-allowed data-refused:border-critical/60 data-refused:bg-critical-soft md:h-25"
                >
                  {patient && (
                    <>
                      <WardMapPatient
                        id={patient.id}
                        className="mx-auto mt-1 grid cursor-grab place-items-center data-drag-preview:scale-125"
                      >
                        <MonsterFace
                          species={patient.species}
                          className="size-13"
                        />
                      </WardMapPatient>
                      <span
                        aria-hidden="true"
                        className={`absolute end-1.5 top-1.5 size-3 rounded-full border border-foreground ${conditionDots[patient.condition]}`}
                      />
                      <span
                        aria-hidden="true"
                        style={auraStyle(patient)}
                        className="mt-auto h-3 border-y border-foreground/40"
                      />
                      <span className="truncate bg-surface px-1 py-1 text-center text-sm leading-tight font-semibold">
                        <span className="md:hidden">
                          {shortName(patient.name)}
                        </span>
                        <span className="max-md:hidden">{patient.name}</span>
                      </span>
                    </>
                  )}
                  <X
                    aria-hidden="true"
                    className="absolute start-1 top-1 hidden size-4 stroke-critical stroke-3 group-data-refused/bed:block"
                  />
                </WardMapBed>
              );
            })}
        </WardMapRow>
      ))}
    </WardMapRoot>
  );
}

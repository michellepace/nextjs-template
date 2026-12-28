"use client";

import { Field, FieldLabel } from "@ui-sdk/react/field";
import { Input } from "@ui-sdk/react/input";
import {
  SegmentedControl,
  SegmentedControlIndicator,
  SegmentedControlItem,
} from "@ui-sdk/react/segmented-control";
import {
  Select,
  SelectContent,
  SelectTrigger,
  SelectValue,
} from "@ui-sdk/react/select";
import Link from "next/link";
import { useState } from "react";
import { ConditionBadge } from "@/components/condition-badge";
import { MonsterFace } from "@/components/monster-face";
import { PageHeading } from "@/components/page-heading";
import { useShift } from "@/components/shift-provider";
import type { Patient } from "@/lib/hospital/patients";
import { findBed, speciesNames } from "@/lib/hospital/ward";

const conditionFilters = [
  { value: "all", label: "All" },
  { value: "critical", label: "Critical" },
  { value: "watch", label: "Watch" },
  { value: "stable", label: "Stable" },
];

const severity = { critical: 0, watch: 1, stable: 2 };

const sortOptions = [
  {
    value: "severity",
    label: "Most urgent",
    compare: (a: Patient, b: Patient) =>
      severity[a.condition] - severity[b.condition],
  },
  {
    value: "name",
    label: "Name",
    compare: (a: Patient, b: Patient) => a.name.localeCompare(b.name),
  },
  {
    value: "menace",
    label: "Most menacing",
    compare: (a: Patient, b: Patient) => b.vitals.menace - a.vitals.menace,
  },
  {
    value: "age",
    label: "Oldest",
    compare: (a: Patient, b: Patient) => b.age - a.age,
  },
];

function matches(patient: Patient, query: string): boolean {
  return [patient.name, speciesNames[patient.species], patient.complaint]
    .join(" ")
    .toLowerCase()
    .includes(query.trim().toLowerCase());
}

export function PatientsScreen() {
  const { shift } = useShift();
  const [query, setQuery] = useState("");
  const [condition, setCondition] = useState<string | null>("all");
  const [sort, setSort] = useState<string | null>("severity");

  const shown = shift.patients
    .filter(
      (patient) =>
        (condition === "all" || patient.condition === condition) &&
        matches(patient, query),
    )
    .sort(sortOptions.find(({ value }) => value === sort)?.compare);

  return (
    <>
      <PageHeading title="Patients">
        Everyone currently in a bed, on a slab or in a jar.
      </PageHeading>
      <div className="mb-5 grid gap-4 md:grid-cols-[1fr_14rem]">
        <Field>
          <FieldLabel>Search</FieldLabel>
          <Input
            type="search"
            value={query}
            onValueChange={setQuery}
            placeholder="Name, species or complaint"
          />
        </Field>
        <Field>
          <FieldLabel>Sort by</FieldLabel>
          <Select items={sortOptions} value={sort} onValueChange={setSort}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent />
          </Select>
        </Field>
        <SegmentedControl
          aria-label="Condition"
          value={condition}
          onValueChange={setCondition}
          className="w-full md:col-span-2 md:w-fit"
        >
          <SegmentedControlIndicator />
          {conditionFilters.map(({ value, label }) => (
            <SegmentedControlItem
              key={value}
              value={value}
              className="flex-1 justify-center px-3"
            >
              {label}
            </SegmentedControlItem>
          ))}
        </SegmentedControl>
      </div>
      <p role="status" className="mb-2 text-sm text-muted-foreground">
        {shown.length === 0
          ? "Nobody matches. Try a different fright."
          : `${String(shown.length)} of ${String(shift.patients.length)} patients`}
      </p>
      <ul className="grid gap-3 lg:grid-cols-2">
        {shown.map((patient) => (
          <li key={patient.id}>
            <Link
              href={`/patients/${patient.id}`}
              className="flex h-full items-start gap-4 rounded-2xl bg-surface p-4 no-underline shadow-card hover:bg-muted"
            >
              <MonsterFace
                species={patient.species}
                className="size-14 shrink-0"
              />
              <span className="min-w-0 flex-1">
                <span className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                  <strong className="text-lg">{patient.name}</strong>
                  <ConditionBadge condition={patient.condition} />
                </span>
                <span className="block text-sm text-muted-foreground">
                  {speciesNames[patient.species]},{" "}
                  {findBed(patient.bedId)?.name}
                </span>
                <span className="mt-1 block">{patient.complaint}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}

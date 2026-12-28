"use client";

import { confirm } from "@ui-sdk/react/alert-dialog";
import { Button } from "@ui-sdk/react/button";
import { Tabs, TabsList, TabsPanel, TabsTab } from "@ui-sdk/react/tabs";
import { toast } from "@ui-sdk/react/toast";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CareTab } from "@/components/chart/care-tab";
import { NotesTab } from "@/components/chart/notes-tab";
import { PrescribeDialog } from "@/components/chart/prescribe-dialog";
import { TreatmentTab } from "@/components/chart/treatment-tab";
import { ConditionBadge } from "@/components/condition-badge";
import { MonsterFace } from "@/components/monster-face";
import { PageHeading } from "@/components/page-heading";
import { useShift } from "@/components/shift-provider";
import { findPatient } from "@/lib/hospital/shift";
import { findBed, speciesNames } from "@/lib/hospital/ward";

export function ChartScreen({ patientId }: { patientId: string }) {
  const { shift, dispatch } = useShift();
  const router = useRouter();
  const patient = findPatient(shift, patientId);

  if (!patient) {
    return (
      <>
        <PageHeading title="No such patient">
          They may have been discharged, or walked through a wall.
        </PageHeading>
        <Link href="/patients">Back to all patients</Link>
      </>
    );
  }

  const { name } = patient;

  async function discharge() {
    const agreed = await confirm({
      title: `Discharge ${name}?`,
      description: "Their chart is burned and their bed is free by dawn.",
      confirmLabel: "Discharge",
      cancelLabel: "Keep them in",
    });
    if (!agreed) return;
    router.push("/patients");
    dispatch({ type: "patientDischarged", patientId });
    toast.success(`${name} is free to roam`);
  }

  return (
    <>
      <Link
        href="/patients"
        className="mb-3 inline-flex min-h-11 items-center gap-2"
      >
        <ArrowLeft aria-hidden="true" className="size-4" />
        All patients
      </Link>
      <div className="mb-6 flex flex-wrap items-center gap-x-5 gap-y-4">
        <MonsterFace species={patient.species} className="size-20 shrink-0" />
        <div className="min-w-0 flex-1">
          <h1 className="font-display text-4xl leading-none font-semibold">
            {name}
          </h1>
          <p className="mt-1 mb-2 text-muted-foreground">
            {speciesNames[patient.species]}, {patient.age} years,{" "}
            {findBed(patient.bedId)?.name ?? "no bed"}
          </p>
          <ConditionBadge condition={patient.condition} />
        </div>
        <div className="flex w-full gap-2 md:w-auto">
          <PrescribeDialog patient={patient} />
          <Button
            data-variant="destructive"
            className="flex-1"
            onClick={discharge}
          >
            Discharge
          </Button>
        </div>
      </div>
      <Tabs defaultValue="care">
        <TabsList aria-label="Chart sections">
          <TabsTab value="care">Care</TabsTab>
          <TabsTab value="treatment">Treatment</TabsTab>
          <TabsTab value="notes">Notes</TabsTab>
        </TabsList>
        <TabsPanel value="care" className="pt-5">
          <CareTab patient={patient} />
        </TabsPanel>
        <TabsPanel value="treatment" className="pt-5">
          <TreatmentTab patient={patient} />
        </TabsPanel>
        <TabsPanel value="notes" className="pt-5">
          <NotesTab patient={patient} />
        </TabsPanel>
      </Tabs>
    </>
  );
}

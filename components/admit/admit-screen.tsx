"use client";

import { Button } from "@ui-sdk/react/button";
import {
  Stepper,
  StepperIndicator,
  StepperItem,
  StepperList,
  StepperPanel,
  StepperPrevious,
  StepperSeparator,
  StepperTitle,
  StepperTrigger,
} from "@ui-sdk/react/stepper";
import { toast } from "@ui-sdk/react/toast";
import { Check } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, useTransition } from "react";
import { BedStep } from "@/components/admit/bed-step";
import { emptyDraft, toAdmission, type Draft } from "@/components/admit/draft";
import { SignStep } from "@/components/admit/sign-step";
import { SymptomsStep } from "@/components/admit/symptoms-step";
import { WhoStep } from "@/components/admit/who-step";
import { PageHeading } from "@/components/page-heading";
import { useShift } from "@/components/shift-provider";

const steps = [
  { value: "who", title: "Who", Panel: WhoStep, next: "On to symptoms" },
  {
    value: "symptoms",
    title: "Symptoms",
    Panel: SymptomsStep,
    next: "Find a bed",
  },
  { value: "bed", title: "Bed", Panel: BedStep, next: "Check and sign" },
  { value: "sign", title: "Sign", Panel: SignStep, next: "Admit patient" },
];

function stepIndex(value: string | null): number {
  return Math.max(
    0,
    steps.findIndex((step) => step.value === value),
  );
}

export function AdmitScreen() {
  const { shift, dispatch } = useShift();
  const router = useRouter();
  const [draft, setDraft] = useState<Draft>(emptyDraft);
  const [current, setCurrent] = useState("who");
  const [leaving, startLeaving] = useTransition();
  const form = useRef<HTMLFormElement>(null);
  const shownStep = useRef(current);

  useEffect(() => {
    if (shownStep.current === current) return;
    shownStep.current = current;
    form.current?.focus();
  }, [current]);

  function admit() {
    const admission = toAdmission(draft);
    if (!admission || leaving) return;
    const next = dispatch({ type: "patientAdmitted", admission });
    if (next === shift) {
      setDraft({ ...draft, bedId: null });
      setCurrent("bed");
      toast.error("That bed has just been taken");
      return;
    }
    toast.success(`${admission.name} is tucked in`);
    startLeaving(() => {
      setDraft(emptyDraft);
      setCurrent("who");
      router.push(`/patients/${next.patients.at(-1)?.id ?? ""}`);
    });
  }

  function advance() {
    const next = steps[stepIndex(current) + 1];
    if (next) setCurrent(next.value);
    else admit();
  }

  return (
    <>
      <PageHeading title="Admit a patient">
        Four quick questions. Biting the clipboard counts as an answer.
      </PageHeading>
      <Stepper
        aria-label="Admission"
        value={current}
        onValueChange={(value, details) => {
          if (value === null) return;
          if (stepIndex(value) > stepIndex(current)) {
            details.cancel();
            form.current?.requestSubmit();
          } else {
            setCurrent(value);
          }
        }}
        className="max-w-2xl"
      >
        <StepperList className="mb-6 flex">
          {steps.map((step, index) => (
            <StepperItem
              key={step.value}
              value={step.value}
              className="relative flex flex-1 flex-col items-center gap-1.5"
            >
              <StepperTrigger className="relative z-1 grid size-11 place-items-center rounded-full border-2 border-input bg-surface p-0 font-mono text-lg data-complete:border-primary data-complete:bg-primary data-complete:text-primary-foreground data-current:border-night data-current:bg-moon data-current:text-night">
                <StepperIndicator className="group">
                  <Check
                    aria-hidden="true"
                    className="hidden size-5 group-data-complete:block"
                  />
                  <span className="group-data-complete:hidden">
                    {index + 1}
                  </span>
                </StepperIndicator>
              </StepperTrigger>
              <StepperTitle className="text-sm data-current:font-bold data-upcoming:text-muted-foreground">
                {step.title}
              </StepperTitle>
              {index < steps.length - 1 && (
                <StepperSeparator className="absolute start-1/2 top-5 h-0.5 w-full bg-border data-complete:bg-primary" />
              )}
            </StepperItem>
          ))}
        </StepperList>
        {steps.map(({ value, title, next, Panel }) => (
          <StepperPanel key={value} value={value}>
            <form
              ref={form}
              tabIndex={-1}
              aria-label={title}
              className="grid gap-6 rounded-2xl bg-surface p-5 shadow-card outline-none md:p-7"
              onSubmit={(event) => {
                event.preventDefault();
                advance();
              }}
            >
              <Panel
                draft={draft}
                onChange={(change) =>
                  setDraft((previous) => ({ ...previous, ...change }))
                }
              />
              <div className="flex gap-2">
                {value !== "who" && (
                  <StepperPrevious render={<Button />}>Back</StepperPrevious>
                )}
                <Button type="submit" data-variant="solid" className="flex-1">
                  {next}
                </Button>
              </div>
            </form>
          </StepperPanel>
        ))}
      </Stepper>
    </>
  );
}

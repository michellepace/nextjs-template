"use client";

import { Search } from "lucide-react";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandGroupLabel,
  CommandInput,
  CommandItem,
  CommandItemIcon,
  CommandList,
} from "@ui-sdk/react/command";
import {
  Dialog,
  DialogBackdrop,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@ui-sdk/react/dialog";
import {
  Tooltip,
  TooltipContent,
  TooltipShortcut,
  TooltipTrigger,
} from "@ui-sdk/react/tooltip";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { MonsterFace } from "@/components/monster-face";
import { headerButtonClass } from "@/components/shell/header-button";
import { usePassTime } from "@/components/shell/use-pass-time";
import { useShift } from "@/components/shift-provider";
import { speciesNames } from "@/lib/hospital/ward";

const places = [
  { value: "/", label: "Ward map" },
  { value: "/patients", label: "All patients" },
  { value: "/admit", label: "Admit a patient" },
  { value: "/dispensary", label: "Dispensary" },
  { value: "/on-call", label: "On-call rota" },
] as const;

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const { shift } = useShift();
  const router = useRouter();
  const passTime = usePassTime();

  function run(value: string) {
    setOpen(false);
    const place = places.find((candidate) => candidate.value === value);
    if (place) router.push(place.value);
    else if (value === "skip") passTime(30);
    else router.push(`/patients/${value}`);
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <Tooltip shortcut="mod+k">
        <TooltipTrigger
          render={<DialogTrigger shortcut="mod+k" />}
          aria-label="Search patients and actions"
          className={`size-11 p-0 ${headerButtonClass}`}
        >
          <Search aria-hidden="true" className="size-5" />
        </TooltipTrigger>
        <TooltipContent sideOffset={8}>
          Find anyone <TooltipShortcut />
        </TooltipContent>
      </Tooltip>
      <DialogBackdrop />
      <DialogContent className="mt-[12dvh] mb-auto gap-3 p-4">
        <DialogTitle className="font-display text-2xl">
          What do you need?
        </DialogTitle>
        <Command onAction={run} className="w-full max-w-none">
          <CommandInput
            aria-label="Search patients and actions"
            placeholder="A patient, a place, a way out"
          />
          <CommandEmpty>
            Nothing by that name, living or otherwise.
          </CommandEmpty>
          <CommandList className="max-h-[50dvh] overflow-y-auto">
            <CommandGroup>
              <CommandGroupLabel>Patients</CommandGroupLabel>
              {shift.patients.map((patient) => (
                <CommandItem
                  key={patient.id}
                  value={patient.id}
                  keywords={[speciesNames[patient.species]]}
                >
                  <CommandItemIcon>
                    <MonsterFace species={patient.species} className="size-6" />
                  </CommandItemIcon>
                  {patient.name}
                </CommandItem>
              ))}
            </CommandGroup>
            <CommandGroup>
              <CommandGroupLabel>Go to</CommandGroupLabel>
              {places.map(({ value, label }) => (
                <CommandItem key={value} value={value}>
                  {label}
                </CommandItem>
              ))}
              <CommandItem value="skip">Skip 30 minutes</CommandItem>
            </CommandGroup>
          </CommandList>
        </Command>
      </DialogContent>
    </Dialog>
  );
}

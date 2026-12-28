"use client";

import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@ui-sdk/react/field";
import { OTPInput, OTPInputGroup, OTPInputSlot } from "@ui-sdk/react/otp-input";
import { toast } from "@ui-sdk/react/toast";
import { useState } from "react";
import { Card } from "@/components/card";
import { useShift } from "@/components/shift-provider";
import { relicSafeCode } from "@/lib/hospital/medicines";

const slots = Array.from({ length: relicSafeCode.length }, (_, index) => index);

export function SafeCard({ onUnlock }: { onUnlock: () => void }) {
  const { dispatch } = useShift();
  const [wrong, setWrong] = useState(false);

  return (
    <Card title="Relic safe">
      <Field invalid={wrong ? true : undefined}>
        <FieldLabel>Safe code</FieldLabel>
        <OTPInput
          maxLength={relicSafeCode.length}
          autoComplete="off"
          onValueChange={() => setWrong(false)}
          onValueCommit={(code) => {
            if (code === relicSafeCode) {
              dispatch({ type: "safeUnlocked" });
              onUnlock();
              toast.success("The relic safe swings open");
            } else {
              setWrong(true);
            }
          }}
        >
          <OTPInputGroup>
            {slots.map((slot) => (
              <OTPInputSlot key={slot} index={slot} />
            ))}
          </OTPInputGroup>
        </OTPInput>
        <FieldDescription>
          Sister Quill wrote it on the door: thirteen, twice.
        </FieldDescription>
        {wrong && (
          <FieldError match>Wrong code. Something inside laughed.</FieldError>
        )}
      </Field>
    </Card>
  );
}

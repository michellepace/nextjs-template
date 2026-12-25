import {
  Field as BaseField,
  FieldError as BaseFieldError,
  FieldLabel as BaseFieldLabel,
} from "@ui-sdk/react/field";
import { Input as BaseInput } from "@ui-sdk/react/input";
import { Textarea as BaseTextarea } from "@ui-sdk/react/textarea";
import type { ComponentProps } from "react";
import { inputStyles } from "./styles";

export function Field(props: ComponentProps<typeof BaseField>) {
  return <BaseField {...props} className="flex flex-col gap-1.5" />;
}

export const labelStyles = "text-sm font-medium";

export function FieldLabel(props: ComponentProps<typeof BaseFieldLabel>) {
  return <BaseFieldLabel {...props} className={labelStyles} />;
}

export function FieldError(props: ComponentProps<typeof BaseFieldError>) {
  return (
    <BaseFieldError
      {...props}
      className="text-sm font-medium text-destructive"
    />
  );
}

export function Input(props: ComponentProps<typeof BaseInput>) {
  return <BaseInput {...props} className={inputStyles} />;
}

export function Textarea(props: ComponentProps<typeof BaseTextarea>) {
  return (
    <BaseTextarea
      {...props}
      className={`${inputStyles} h-auto min-h-20 py-2`}
    />
  );
}

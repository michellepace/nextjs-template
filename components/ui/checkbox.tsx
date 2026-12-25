import {
  Checkbox as BaseCheckbox,
  CheckboxIndicator,
} from "@ui-sdk/react/checkbox";
import type { ComponentProps } from "react";
import { CheckIcon } from "./icons";
import { focusRing } from "./styles";

export function Checkbox(props: ComponentProps<typeof BaseCheckbox>) {
  return (
    <BaseCheckbox
      {...props}
      className={`flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-control border border-input bg-surface data-checked:border-primary data-checked:bg-primary data-checked:text-primary-foreground ${focusRing}`}
    >
      <CheckboxIndicator>
        <CheckIcon />
      </CheckboxIndicator>
    </BaseCheckbox>
  );
}

import { Button as UnstyledButton } from "@ui-sdk/react/button";
import { type ButtonLook, buttonClassName } from "./button-look";
import type { Unstyled } from "./unstyled";

export function Button({
  variant,
  shape,
  ...props
}: Unstyled<typeof UnstyledButton> & ButtonLook) {
  return (
    <UnstyledButton
      {...props}
      className={buttonClassName({ variant, shape })}
    />
  );
}

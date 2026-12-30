import { Button as UnstyledButton } from "@ui-sdk/react/button";
import type { ComponentProps } from "react";
import { type ButtonLook, buttonClassName } from "./button-look";

type ButtonProps = Omit<ComponentProps<typeof UnstyledButton>, "className"> &
  ButtonLook;

export function Button({ variant, shape, ...props }: ButtonProps) {
  return (
    <UnstyledButton
      {...props}
      className={buttonClassName({ variant, shape })}
    />
  );
}

import { Button as BaseButton, type ButtonProps } from "@ui-sdk/react/button";
import { focusRing } from "./styles";

const variants = {
  primary: "bg-primary text-primary-foreground hover:bg-primary/90",
  secondary: "border border-input bg-surface hover:bg-muted",
  ghost: "hover:bg-muted",
  destructive:
    "border border-destructive bg-surface text-destructive hover:bg-destructive/10",
};

const sizes = {
  default: "h-10 px-4",
  icon: "size-10",
};

type Variant = keyof typeof variants;
type Size = keyof typeof sizes;

export function buttonStyles(
  variant: Variant = "primary",
  size: Size = "default",
) {
  return `inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-control text-sm font-medium transition-colors ${focusRing} ${variants[variant]} ${sizes[size]}`;
}

export function Button({
  variant,
  size,
  ...props
}: Omit<ButtonProps, "className"> & { variant?: Variant; size?: Size }) {
  return <BaseButton {...props} className={buttonStyles(variant, size)} />;
}

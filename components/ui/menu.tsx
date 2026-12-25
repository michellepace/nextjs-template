import {
  MenuContent as BaseMenuContent,
  MenuItem as BaseMenuItem,
  MenuTrigger as BaseMenuTrigger,
} from "@ui-sdk/react/menu";
import type { ComponentProps } from "react";
import { buttonStyles } from "./button";
import { popupStyles } from "./styles";

export { Menu } from "@ui-sdk/react/menu";

export function MenuTrigger(props: ComponentProps<typeof BaseMenuTrigger>) {
  return (
    <BaseMenuTrigger {...props} className={buttonStyles("ghost", "icon")} />
  );
}

export function MenuContent(props: ComponentProps<typeof BaseMenuContent>) {
  return (
    <BaseMenuContent
      align="end"
      sideOffset={4}
      {...props}
      className={`${popupStyles} min-w-40 p-1 outline-none`}
    />
  );
}

export function MenuItem(props: ComponentProps<typeof BaseMenuItem>) {
  return (
    <BaseMenuItem
      {...props}
      className="cursor-pointer rounded-control px-3 py-2 text-sm outline-none data-destructive:text-destructive data-highlighted:bg-primary data-highlighted:text-primary-foreground data-destructive:data-highlighted:bg-destructive data-destructive:data-highlighted:text-surface"
    />
  );
}

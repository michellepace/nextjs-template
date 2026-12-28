"use client";

import { Clock, EllipsisVertical, FastForward, UserPlus } from "lucide-react";
import {
  Menu,
  MenuContent,
  MenuItem,
  MenuItemIcon,
  MenuSeparator,
  MenuTrigger,
} from "@ui-sdk/react/menu";
import { useRouter } from "next/navigation";
import { headerButtonClass } from "@/components/shell/header-button";
import { usePassTime } from "@/components/shell/use-pass-time";

export function ShiftMenu() {
  const router = useRouter();
  const passTime = usePassTime();
  return (
    <Menu
      onAction={(value) => {
        if (value === "admit") router.push("/admit");
        else passTime(Number(value));
      }}
    >
      <MenuTrigger
        aria-label="Shift actions"
        className={`size-11 p-0 ${headerButtonClass}`}
      >
        <EllipsisVertical aria-hidden="true" className="size-5" />
      </MenuTrigger>
      <MenuContent align="end" sideOffset={8}>
        <MenuItem value="30">
          <MenuItemIcon>
            <Clock />
          </MenuItemIcon>
          Skip 30 minutes
        </MenuItem>
        <MenuItem value="120">
          <MenuItemIcon>
            <FastForward />
          </MenuItemIcon>
          Skip 2 hours
        </MenuItem>
        <MenuSeparator />
        <MenuItem value="admit">
          <MenuItemIcon>
            <UserPlus />
          </MenuItemIcon>
          Admit a patient
        </MenuItem>
      </MenuContent>
    </Menu>
  );
}
